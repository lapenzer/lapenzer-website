import assert from "node:assert/strict";
import { depot, plans, results, stopIds, stops, truckIds, trucks } from "../lib/fleet-demo.ts";

assert.equal(stopIds.length, 8);
assert.equal(truckIds.length, 2);

for (const [name, plan] of Object.entries(plans)) {
  const assigned = truckIds.flatMap((id) => plan[id]);
  assert.deepEqual([...assigned].sort(), [...stopIds].sort(), name);
  const result = results[name];
  assert.equal(result.unassigned.length, 0);

  for (const route of result.routes) {
    assert.ok(route.load <= trucks[route.id].capacity, "Capacity limit");
    assert.ok(route.returnTime <= trucks[route.id].shiftEnd, "Reference shift limit");

    let previous = depot;
    let elapsed = 0;
    let expectedDriving = 0;
    for (const row of route.rows) {
      const stop = stops[row.id];
      const travel = Math.round(4 + (Math.abs(previous.x - stop.location.x) + Math.abs(previous.y - stop.location.y)) / 13);
      expectedDriving += travel;
      elapsed = Math.max(elapsed + travel, stop.window[0]);
      assert.equal(row.planned, elapsed);
      assert.ok(row.eta[0] <= row.eta[1]);
      assert.ok(row.lateRisk >= 0 && row.lateRisk <= 1);
      elapsed += stop.serviceMinutes;
      previous = stop.location;
    }
    expectedDriving += Math.round(4 + (Math.abs(previous.x - depot.x) + Math.abs(previous.y - depot.y)) / 13);
    assert.equal(route.driving, expectedDriving, "Driving includes return to depot");
  }

  assert.equal(result.driving, result.routes.reduce((sum, route) => sum + route.driving, 0));
  assert.equal(result.expectedLate, result.rows.reduce((sum, row) => sum + row.lateRisk, 0));
}

assert.ok(results.alternative.expectedLate < results.initial.expectedLate, "Candidate plan protects more delivery windows in this fixture");
const riskAt = (plan, id) => results[plan].rows.find((row) => row.id === id).lateRisk;
assert.ok(riskAt("alternative", "B") < riskAt("initial", "B"), "The featured ETA example uses the same route fixture");
console.log("Passed fleet demo checks for 8 stops, 2 trucks, both plans, ETA risk, capacity, shifts, and return driving.");
