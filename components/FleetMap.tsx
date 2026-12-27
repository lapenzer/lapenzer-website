"use client";

import { useEffect, useRef } from "react";
import { depot, mapHeight, mapWidth, percent, results, stops, trucks, type PlanId, type Point, type StopId } from "@/lib/fleet-demo";

const streets = [
  [[-40, 64], [210, 64], [400, 55], [700, 55]],
  [[-20, 112], [261, 112], [322, 81], [688, 81]],
  [[0, 163], [278, 163], [381, 169], [715, 169]],
  [[-5, 230], [174, 230], [315, 182], [688, 182]],
  [[-40, 269], [200, 269], [382, 278], [710, 278]],
  [[-25, 285], [270, 285], [361, 327], [713, 327]],
  [[-25, 359], [272, 359], [479, 368], [702, 368]],
  [[67, -20], [67, 177], [109, 230], [109, 452]],
  [[168, -25], [168, 168], [172, 269], [168, 458]],
  [[245, -20], [245, 56], [263, 112], [245, 285], [254, 450]],
  [[315, -10], [315, 207], [361, 327], [361, 451]],
  [[403, -10], [403, 82], [390, 224], [382, 277], [420, 454]],
  [[470, -20], [470, 219], [479, 368], [479, 446]],
  [[540, -15], [540, 89], [553, 169], [540, 278], [562, 454]],
  [[625, -10], [625, 269], [579, 368], [579, 453]],
];

function drawBackdrop(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#f0f3ed";
  ctx.fillRect(0, 0, mapWidth, mapHeight);

  ctx.fillStyle = "#e6ede1";
  for (const [x, y, width, height] of [[3, 4, 138, 53], [46, 291, 108, 58], [553, 194, 58, 71], [380, 375, 86, 54], [489, 0, 40, 50]]) {
    ctx.fillRect(x, y, width, height);
  }

  ctx.strokeStyle = "#e3e9e2";
  ctx.lineWidth = 1;
  for (let x = 10; x < mapWidth; x += 25) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, mapHeight);
    ctx.stroke();
  }
  for (let y = 10; y < mapHeight; y += 25) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(mapWidth, y);
    ctx.stroke();
  }

  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  for (const street of streets) {
    ctx.beginPath();
    street.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = "#dce3dc";
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.strokeStyle = "#fcfcf7";
    ctx.lineWidth = 7;
    ctx.stroke();
  }
}

function drawLeg(ctx: CanvasRenderingContext2D, from: Point, to: Point, fraction: number, color: string, returning: boolean) {
  const bend = from.x + (to.x - from.x) * fraction;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(bend, from.y);
  ctx.lineTo(bend, to.y);
  ctx.lineTo(to.x, to.y);
  ctx.setLineDash(returning ? [5, 7] : []);
  ctx.strokeStyle = "#fafbf7";
  ctx.lineWidth = returning ? 6 : 9;
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = returning ? 3 : 5;
  ctx.stroke();
  ctx.setLineDash([]);
}

type Props = {
  plan: PlanId;
  selected?: StopId;
  onSelect?: (id: StopId) => void;
};

export function FleetMap({ plan, selected, onSelect }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const result = results[plan];

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;

    function render() {
      if (!element) return;
      const ctx = element.getContext("2d");
      const rect = element.getBoundingClientRect();
      if (!ctx || !rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(rect.width * dpr);
      element.height = Math.round(rect.height * dpr);
      ctx.setTransform(element.width / mapWidth, 0, 0, element.height / mapHeight, 0, 0);

      drawBackdrop(ctx);

      result.routes.forEach((route, i) => {
        const points = [depot, ...route.sequence.map((id) => stops[id].location), depot];
        for (let j = 0; j < points.length - 1; j++) {
          const returning = j === points.length - 2;
          drawLeg(ctx, points[j], points[j + 1], returning ? 0.18 : i ? 0.65 : 0.39, trucks[route.id].color, returning);
        }
      });
    }

    render();
    const observer = new ResizeObserver(render);
    observer.observe(element);
    return () => observer.disconnect();
  }, [result]);

  return (
    <div className="fleet-map" aria-label="Synthetic route map">
      <canvas className="fleet-canvas" ref={canvas} aria-hidden="true" />
      <span className="fleet-depot" style={{ left: `${depot.x / mapWidth * 100}%`, top: `${depot.y / mapHeight * 100}%` }}>Depot</span>
      {result.routes.flatMap((route) => route.rows.map((row, i) => {
        const stop = stops[row.id];
        const style = { left: `${stop.location.x / mapWidth * 100}%`, top: `${stop.location.y / mapHeight * 100}%`, backgroundColor: trucks[row.truckId].color };
        const label = `${trucks[row.truckId].label}, stop ${i + 1}, ${stop.name}, ${percent(row.lateRisk)} missed-window risk`;

        return onSelect
          ? <button key={row.id} className="fleet-marker" style={style} type="button" aria-label={label} aria-pressed={selected === row.id} onClick={() => onSelect(row.id)}>{i + 1}</button>
          : <span key={row.id} className="fleet-marker" style={style} aria-hidden="true">{i + 1}</span>;
      }))}
    </div>
  );
}

export function FleetLegend() {
  return (
    <ul className="fleet-legend" aria-label="Map legend">
      {Object.entries(trucks).map(([id, truck]) => (
        <li key={id}><span className="legend-dot" style={{ backgroundColor: truck.color }} aria-hidden="true" />{truck.label}</li>
      ))}
      <li><span className="legend-return" aria-hidden="true" />Return to depot</li>
    </ul>
  );
}
