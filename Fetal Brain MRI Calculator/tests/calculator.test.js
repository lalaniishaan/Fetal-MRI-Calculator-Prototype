import test from "node:test";
import assert from "node:assert/strict";

import { calculateAll, chiariPosterior, normalCdf, pchipInterpolate } from "../public/js/math.js";

test("normal CDF anchors at zero", () => {
  assert.equal(Math.round(normalCdf(0) * 1000) / 1000, 0.5);
});

test("PCHIP interpolation returns interior values without overshooting monotone data", () => {
  const points = [
    { ga: 20, p50: 40 },
    { ga: 24, p50: 52 },
    { ga: 28, p50: 63 }
  ];
  const value = pchipInterpolate(points, "p50", 22);
  assert.ok(value > 40);
  assert.ok(value < 52);
});

test("atrial diameter triggers mild ventriculomegaly card", () => {
  const calculation = calculateAll({
    weeks: 24,
    days: 3,
    measurements: {
      left_atrium: 11
    }
  });
  assert.ok(calculation.differentials.some((card) => card.id === "mild_vm"));
  assert.ok(!calculation.differentials.some((card) => card.id === "severe_vm"));
});

test("severe atrial diameter triggers severe ventriculomegaly card", () => {
  const calculation = calculateAll({
    weeks: 24,
    days: 0,
    measurements: {
      right_atrium: 16
    }
  });
  assert.ok(calculation.differentials.some((card) => card.id === "severe_vm"));
});

test("Chiari II discriminator triggers from design-doc worked example pattern", () => {
  const calculation = calculateAll({
    weeks: 24,
    days: 0,
    measurements: {
      tdpf: 24,
      csa: 55
    }
  });
  assert.ok(calculation.differentials.some((card) => card.id === "chiari_ii"));
});

test("Chiari posterior favors ONTD for paired low z-scores", () => {
  const posterior = chiariPosterior(-3.8, -3.2);
  assert.ok(posterior.ontd > 0.5);
});
