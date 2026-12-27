export type Point = { x: number; y: number };
export type StopId = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";
export type TruckId = "truck-1" | "truck-2";
export type PlanId = "initial" | "alternative";

type Stop = {
  name: string;
  location: Point;
  window: readonly [number, number];
  serviceMinutes: number;
  units: number;
};

export const depot: Point = { x: 109, y: 230 };
export const mapWidth = 680;
export const mapHeight = 430;

export const stops = {
  A: { name: "Millstone Supply", location: { x: 263, y: 112 }, window: [15, 60], serviceMinutes: 12, units: 4 },
  B: { name: "Juniper Distribution", location: { x: 403, y: 81 }, window: [25, 83], serviceMinutes: 14, units: 3 },
  C: { name: "Copperfield Retail", location: { x: 470, y: 169 }, window: [60, 130], serviceMinutes: 11, units: 4 },
  D: { name: "Orchard Market", location: { x: 315, y: 182 }, window: [55, 95], serviceMinutes: 12, units: 3 },
  E: { name: "Willow Works", location: { x: 245, y: 285 }, window: [15, 64], serviceMinutes: 13, units: 4 },
  F: { name: "Birch Lane Goods", location: { x: 361, y: 327 }, window: [37, 88], serviceMinutes: 14, units: 3 },
  G: { name: "Harbour Supply", location: { x: 540, y: 278 }, window: [70, 140], serviceMinutes: 11, units: 4 },
  H: { name: "Wren Logistics", location: { x: 579, y: 368 }, window: [64, 115], serviceMinutes: 12, units: 4 },
} satisfies Record<StopId, Stop>;

export const trucks = {
  "truck-1": { label: "Truck 1", color: "#085c70", capacity: 16, shiftEnd: 210 },
  "truck-2": { label: "Truck 2", color: "#7650a3", capacity: 16, shiftEnd: 210 },
} satisfies Record<TruckId, { label: string; color: string; capacity: number; shiftEnd: number }>;

export const plans = {
  initial: {
    "truck-1": ["A", "C", "B", "D"],
    "truck-2": ["E", "G", "F", "H"],
  },
  alternative: {
    "truck-1": ["A", "B", "D", "C"],
    "truck-2": ["E", "F", "H", "G"],
  },
} satisfies Record<PlanId, Record<TruckId, StopId[]>>;

export const truckIds: TruckId[] = ["truck-1", "truck-2"];
export const stopIds = Object.keys(stops) as StopId[];

const trafficFactors = [
  0.80, 0.85, 0.89, 0.91, 0.93, 0.96, 0.98, 1, 1.02, 1.04,
  1.06, 1.09, 1.12, 1.15, 1.18, 1.22, 1.26, 1.31, 1.37, 1.45,
];
const serviceFactors = [0.8, 0.9, 1, 1.1, 1.2];

function blockDistance(a: Point, b: Point) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function simulateRoute(sequence: StopId[], traffic: number, scenario?: number) {
  let elapsed = 0;
  let driving = 0;
  let distance = 0;
  let previous = depot;
  const arrivals: number[] = [];

  function driveTo(point: Point) {
    const blocks = blockDistance(previous, point);
    const travel = Math.round((4 + blocks / 13) * traffic);
    elapsed += travel;
    driving += travel;
    distance += blocks / 55;
    previous = point;
  }

  for (const id of sequence) {
    const stop = stops[id];
    driveTo(stop.location);
    elapsed = Math.max(elapsed, stop.window[0]);
    arrivals.push(elapsed);
    const serviceFactor = scenario === undefined ? 1 : serviceFactors[(scenario + stopIds.indexOf(id)) % serviceFactors.length];
    elapsed += Math.round(stop.serviceMinutes * serviceFactor);
  }
  driveTo(depot);

  return { arrivals, driving, distance, returnTime: elapsed };
}

function percentile(sorted: number[], q: number) {
  return sorted[Math.max(0, Math.ceil(sorted.length * q) - 1)];
}

function calculatePlan(plan: Record<TruckId, StopId[]>) {
  const routes = truckIds.map((truckId) => {
    const sequence = plan[truckId];
    const reference = simulateRoute(sequence, 1);
    const scenarios = trafficFactors.map((traffic, i) => simulateRoute(sequence, traffic, i));
    const rows = sequence.map((id, i) => {
      const arrivalTimes = scenarios.map((run) => run.arrivals[i]).sort((a, b) => a - b);
      const late = arrivalTimes.filter((arrival) => arrival > stops[id].window[1]).length;
      return {
        id,
        truckId,
        planned: reference.arrivals[i],
        eta: [percentile(arrivalTimes, 0.1), percentile(arrivalTimes, 0.9)] as const,
        lateRisk: late / arrivalTimes.length,
      };
    });
    const lateReturns = scenarios.map((run) => run.returnTime > trucks[truckId].shiftEnd);
    return {
      id: truckId,
      sequence,
      rows,
      load: sequence.reduce((total, id) => total + stops[id].units, 0),
      lateReturns,
      ...reference,
    };
  });

  const rows = routes.flatMap((route) => route.rows);

  return {
    routes,
    rows,
    expectedLate: rows.reduce((total, row) => total + row.lateRisk, 0),
    driving: routes.reduce((total, route) => total + route.driving, 0),
    shiftRisk: trafficFactors.filter((_, i) => routes.some((route) => route.lateReturns[i])).length / trafficFactors.length,
    unassigned: stopIds.filter((id) => !rows.some((row) => row.id === id)),
  };
}

export const results = {
  initial: calculatePlan(plans.initial),
  alternative: calculatePlan(plans.alternative),
};

export function clock(minutes: number) {
  const minuteOfDay = 480 + minutes;
  const hours = Math.floor(minuteOfDay / 60);
  return `${hours % 12 || 12}:${String(minuteOfDay % 60).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

export function windowLabel(window: readonly [number, number]) {
  return `${clock(window[0])}–${clock(window[1])}`;
}

export function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}

export function percent(value: number) {
  return `${Math.round(value * 100)}%`;
}
