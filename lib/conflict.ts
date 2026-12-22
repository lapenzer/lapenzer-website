export const states = ["Stable", "Pressured", "Contested", "Control changed"];
export const stateColors = ["#95b5a7", "#d7c58f", "#c99b85", "#a9a3ca"];
export const regionPositions = [[115, 120], [330, 70], [570, 145], [150, 330], [390, 325], [610, 355]];
export const regionEdges = [[0, 1], [0, 3], [1, 2], [1, 4], [2, 4], [2, 5], [3, 4], [4, 5]];
export const baseMatrix = [[.82, .13, .04, .01], [.14, .61, .2, .05], [.06, .2, .57, .17], [.08, .16, .16, .6]];
export function conditionalProbability(a: number, givenA: number, withoutA: number) { return a * givenA + (1 - a) * withoutA; }
export function evolveStrength(a: number, b: number, alpha: number, beta: number, duration = 1) {
  let A = Math.max(0, a), B = Math.max(0, b);
  for (let t = 0; t < duration && A > 0 && B > 0;) {
    const dt = Math.min(.05, duration - t, beta * B > 0 ? A / (beta * B) : Infinity, alpha * A > 0 ? B / (alpha * A) : Infinity);
    if (dt <= 1e-12) break;
    const nextA = Math.max(0, A - dt * beta * B), nextB = Math.max(0, B - dt * alpha * A);
    A = nextA < 1e-10 ? 0 : nextA; B = nextB < 1e-10 ? 0 : nextB; t += dt;
  }
  return [A, B];
}
function seeded(seed: number) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function scenario(pressure = .35, hybrid = false, runs = 512, horizon = 12) {
  const random = seeded(1049);
  const counts = Array.from({ length: horizon + 1 }, () => Array.from({ length: 6 }, () => [0, 0, 0, 0]));
  const strengths = Array.from({ length: horizon + 1 }, () => [0, 0]);
  for (let run = 0; run < runs; run++) {
    let current = [0, 1, 0, 0, 2, 1]; let A = 100, B = 90;
    for (let time = 0; time <= horizon; time++) {
      current.forEach((state, region) => counts[time][region][state]++);
      strengths[time][0] += A / runs; strengths[time][1] += B / runs;
      if (time === horizon) break;
      if (hybrid) [A, B] = evolveStrength(A, B, .018 * (.7 + random() * .6) * (1 + current[1] * .2), .022 * (.7 + random() * .6) * (1 + current[1] * .2));
      current = current.map((state, region) => {
        const neighbors = regionEdges.filter(e => e.includes(region)).map(e => e[0] === region ? e[1] : e[0]);
        const exposure = neighbors.reduce((n, j) => n + current[j] / 3, 0) / neighbors.length;
        const weights = transitionWeights(state, pressure, exposure, hybrid ? relativeStrength(A, B) : 0);
        const total = weights.reduce((a, b) => a + b, 0);
        let draw = random() * total;
        for (let k = 0; k < weights.length; k++) { draw -= weights[k]; if (draw <= 0) return k; }
        return 3;
      });
    }
  }
  return { distributions: counts.map(t => t.map(c => c.map(n => n / runs))), strengths, runs };
}

// Normalised transition weights for a city in state "from". Both the
// single-step example and the six-region simulation use this update.
export function transitionWeights(from: number, pressure: number, exposure: number, strength: number) {
  const shift = pressure + .45 * exposure + strength - .35;
  const scores = baseMatrix[from].map((p, k) => Math.log(p) + shift * k);
  const max = Math.max(...scores);
  return scores.map(score => Math.exp(score - max));
}

export function relativeStrength(f: number, g: number) {
  return (g - f) / Math.max(1, f + g);
}

// A separate, fixed-coefficient illustration for a contested city.
// No random draws or fitted parameters enter this calculation.
export function contestedStep() {
  const [f, g] = evolveStrength(100, 90, .018, .022);
  const balance = relativeStrength(f, g);
  const weights = transitionWeights(2, .35, 0, balance);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return { f, g, balance, row: weights.map(w => w / total) };
}

// Rows are independent sets of illustrative aggregate counts [falls, holds].
// Each row estimates a different conditional probability.
export const cityGroups = [
  ["a", "A at the first checkpoint", 160, 840],
  ["b1", "B if A fell", 80, 80],
  ["b0", "B if A held", 168, 672],
  ["c1", "C if A fell", 48, 112],
  ["c0", "C if A held", 84, 756],
  ["d2", "D if both B and C fell", 24, 16],
  ["d1", "D if one of B or C fell", 75, 225],
  ["d0", "D if both B and C held", 33, 627],
] as const;
type Group = typeof cityGroups[number][0];
export type CityRates = Record<Group, number>;

export function estimateRate(falls: number, holds: number, smooth = false) {
  if (![falls, holds, falls + holds].every(n => Number.isSafeInteger(n) && n >= 0) || falls + holds === 0) {
    throw new RangeError("Enter whole counts with at least one observation per row.");
  }
  const prior = smooth ? 1 : 0;
  return (falls + prior) / (falls + holds + 2 * prior);
}

export const exampleRates = Object.fromEntries(
  cityGroups.map(([key, , falls, holds]) => [key, estimateRate(falls, holds)])
) as CityRates;

// B and C are independent given A in this example. Marginalising A first
// would discard their shared dependence. D depends on the count at step 2.
export function cityNetwork(rates: CityRates) {
  const { a, b1, b0, c1, c0, d2, d1, d0 } = rates;
  if (Object.values(rates).some(p => !(p >= 0 && p <= 1))) {
    throw new RangeError("Probabilities must lie between zero and one.");
  }
  function branch(b: number, c: number) {
    const both = b * c;
    const one = b * (1 - c) + (1 - b) * c;
    const neither = (1 - b) * (1 - c);
    return {
      b, c,
      d: both * d2 + one * d1 + neither * d0,
      // Two or more of B, C and D change control, excluding A itself.
      cascade: both + one * d1,
    };
  }
  const falls = branch(b1, c1);
  const holds = branch(b0, c0);
  const mix = (key: keyof typeof falls) => conditionalProbability(a, falls[key], holds[key]);
  const prior = { b: mix("b"), c: mix("c"), d: mix("d"), cascade: mix("cascade") };
  return { prior, falls, holds };
}
