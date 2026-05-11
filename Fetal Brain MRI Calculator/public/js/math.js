import { DIFFERENTIAL_LIBRARY, PARAMETERS } from "./reference-data.js";

const Z_5 = -1.6448536269514722;
const Z_95 = 1.6448536269514722;

export function erf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalCdf(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export function percentileFromZ(z) {
  return clamp(normalCdf(z) * 100, 0.1, 99.9);
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function round(value, digits = 1) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function polynomial(coefficients, ga) {
  return coefficients.reduce((total, coefficient) => total * ga + coefficient, 0);
}

function linear(coefficients, ga) {
  return coefficients[0] * ga + coefficients[1];
}

function pchipEndpointSlope(h0, h1, delta0, delta1) {
  let slope = ((2 * h0 + h1) * delta0 - h0 * delta1) / (h0 + h1);
  if (Math.sign(slope) !== Math.sign(delta0)) {
    slope = 0;
  } else if (Math.sign(delta0) !== Math.sign(delta1) && Math.abs(slope) > Math.abs(3 * delta0)) {
    slope = 3 * delta0;
  }
  return slope;
}

function pchipSlopes(xs, ys) {
  const n = xs.length;
  const h = [];
  const delta = [];
  for (let i = 0; i < n - 1; i += 1) {
    h.push(xs[i + 1] - xs[i]);
    delta.push((ys[i + 1] - ys[i]) / h[i]);
  }

  if (n === 2) {
    return [delta[0], delta[0]];
  }

  const d = new Array(n).fill(0);
  d[0] = pchipEndpointSlope(h[0], h[1], delta[0], delta[1]);
  d[n - 1] = pchipEndpointSlope(h[n - 2], h[n - 3], delta[n - 2], delta[n - 3]);

  for (let i = 1; i < n - 1; i += 1) {
    if (delta[i - 1] === 0 || delta[i] === 0 || Math.sign(delta[i - 1]) !== Math.sign(delta[i])) {
      d[i] = 0;
    } else {
      const w1 = 2 * h[i] + h[i - 1];
      const w2 = h[i] + 2 * h[i - 1];
      d[i] = (w1 + w2) / (w1 / delta[i - 1] + w2 / delta[i]);
    }
  }
  return d;
}

export function pchipInterpolate(points, key, ga) {
  if (!points.length) {
    throw new Error("Cannot interpolate an empty point set.");
  }
  const xs = points.map((point) => point.ga);
  const ys = points.map((point) => point[key]);
  const x = clamp(ga, xs[0], xs[xs.length - 1]);
  const slopes = pchipSlopes(xs, ys);

  let i = 0;
  while (i < xs.length - 2 && x > xs[i + 1]) {
    i += 1;
  }

  const h = xs[i + 1] - xs[i];
  const t = (x - xs[i]) / h;
  const h00 = (1 + 2 * t) * (1 - t) ** 2;
  const h10 = t * (1 - t) ** 2;
  const h01 = t ** 2 * (3 - 2 * t);
  const h11 = t ** 2 * (t - 1);

  return h00 * ys[i] + h10 * h * slopes[i] + h01 * ys[i + 1] + h11 * h * slopes[i + 1];
}

export function expectedForParameter(parameter, ga) {
  const model = parameter.model;
  if (model.type === "constant") {
    return { mean: model.mean, sd: model.sd, method: "constant" };
  }
  if (model.type === "linear") {
    return { mean: linear(model.mean, ga), sd: Math.max(linear(model.sd, ga), 0.1), method: "linear" };
  }
  if (model.type === "polynomial") {
    return {
      mean: polynomial(model.mean, ga),
      sd: Math.max(linear(model.sd, ga), 0.1),
      method: "polynomial"
    };
  }
  if (model.type === "centileTable") {
    const mean = pchipInterpolate(model.data, "p50", ga);
    const p5 = pchipInterpolate(model.data, "p5", ga);
    const p95 = pchipInterpolate(model.data, "p95", ga);
    const lowerSd = (mean - p5) / Math.abs(Z_5);
    const upperSd = (p95 - mean) / Z_95;
    return {
      mean,
      sd: Math.max((lowerSd + upperSd) / 2, 0.1),
      method: "pchip-centile-table"
    };
  }
  throw new Error(`Unknown model type: ${model.type}`);
}

export function classifyResult(parameter, value, z, percentile) {
  if (parameter.thresholds?.criticalHigh !== undefined && value >= parameter.thresholds.criticalHigh) {
    return "critical";
  }
  if (parameter.thresholds?.high !== undefined && value >= parameter.thresholds.high) {
    return "high";
  }
  if (parameter.thresholds?.low !== undefined && value < parameter.thresholds.low) {
    return "low";
  }
  if (percentile < 3 || percentile > 97 || Math.abs(z) >= 2) {
    return "critical";
  }
  if (percentile < 5 || percentile > 95 || Math.abs(z) >= 1.645) {
    return percentile < 5 || z < 0 ? "low" : "high";
  }
  if (percentile < 10 || percentile > 90 || Math.abs(z) >= 1.28) {
    return "watch";
  }
  return "normal";
}

export function statusText(status) {
  return {
    normal: "within expected range",
    watch: "borderline",
    low: "below expected range",
    high: "above expected range",
    critical: "markedly abnormal"
  }[status];
}

export function calculateMeasurement(parameter, ga, rawValue) {
  const value = Number(rawValue);
  if (!Number.isFinite(value)) {
    return null;
  }
  const expected = expectedForParameter(parameter, ga);
  const z = (value - expected.mean) / expected.sd;
  const percentile = percentileFromZ(z);
  const outOfRange = ga < parameter.validGa[0] || ga > parameter.validGa[1];
  const status = classifyResult(parameter, value, z, percentile);
  return {
    id: parameter.id,
    value,
    unit: parameter.unit,
    expected,
    z,
    percentile,
    outOfRange,
    status
  };
}

function getResult(results, id) {
  return results.find((result) => result.id === id);
}

function addCard(cards, id, evidence = {}) {
  if (!cards.find((card) => card.id === id)) {
    cards.push({ id, ...DIFFERENTIAL_LIBRARY[id], evidence });
  }
}

function mahalanobisD2(point, group) {
  const [x, y] = point;
  const [mx, my] = group.mean;
  const [sx, sy] = group.sd;
  const rho = group.rho ?? 0;
  const dx = x - mx;
  const dy = y - my;
  const denom = 1 - rho * rho;
  return (
    (dx * dx) / (sx * sx * denom) -
    (2 * rho * dx * dy) / (sx * sy * denom) +
    (dy * dy) / (sy * sy * denom)
  );
}

export function chiariPosterior(tdpfZ, csaZ) {
  const groups = [
    { id: "control", mean: [0, 0], sd: [1, 1], rho: 0 },
    { id: "ontd", mean: [-3.6, -2.6], sd: [0.9, 1.1], rho: 0.54 },
    { id: "cntd", mean: [-1.4, -0.6], sd: [1, 1], rho: 0.2 }
  ];
  const weighted = groups.map((group) => {
    const d2 = mahalanobisD2([tdpfZ, csaZ], group);
    return { id: group.id, d2, weight: Math.exp(-0.5 * d2) };
  });
  const total = weighted.reduce((sum, item) => sum + item.weight, 0);
  return Object.fromEntries(weighted.map((item) => [item.id, item.weight / total]));
}

export function deriveMetrics(results) {
  const value = (id) => getResult(results, id)?.value;
  const skullBpd = value("skull_bpd");
  const skullOfd = value("skull_ofd");
  const brainBpd = value("brain_bpd");
  const brainOfd = value("brain_ofd");
  const derived = [];

  if (skullBpd && skullOfd) {
    derived.push({
      id: "skull_ci",
      label: "Skull cephalic index",
      value: (skullBpd / skullOfd) * 100,
      unit: "%",
      text: `${round((skullBpd / skullOfd) * 100, 1)}%`
    });
  }
  if (brainBpd && brainOfd) {
    derived.push({
      id: "brain_ci",
      label: "Brain cephalic index",
      value: (brainBpd / brainOfd) * 100,
      unit: "%",
      text: `${round((brainBpd / brainOfd) * 100, 1)}%`
    });
  }

  return derived;
}

export function evaluateDifferentials(results) {
  const cards = [];
  const result = (id) => getResult(results, id);
  const leftAtrium = result("left_atrium");
  const rightAtrium = result("right_atrium");
  const maxAtrium = Math.max(leftAtrium?.value ?? -Infinity, rightAtrium?.value ?? -Infinity);

  if (maxAtrium >= 15) {
    addCard(cards, "severe_vm", { maxAtrium });
  } else if (maxAtrium >= 10) {
    addCard(cards, "mild_vm", { maxAtrium });
  }

  if (leftAtrium && rightAtrium && Math.abs(leftAtrium.value - rightAtrium.value) > 2) {
    addCard(cards, "ventricular_asymmetry", { difference: Math.abs(leftAtrium.value - rightAtrium.value) });
  }

  if (result("tcd")?.percentile < 5) {
    addCard(cards, "low_tcd", { percentile: result("tcd").percentile });
  }

  if (result("vermian_height")?.percentile < 5 || result("vermian_ap")?.percentile < 5) {
    addCard(cards, "vermis_hypoplasia");
  }

  if (result("skull_bpd")?.percentile < 3) {
    addCard(cards, "small_skull", { percentile: result("skull_bpd").percentile });
  }

  if (result("skull_bpd")?.percentile > 97) {
    addCard(cards, "large_skull", { percentile: result("skull_bpd").percentile });
  }

  const smallBrain =
    (result("brain_bpd")?.percentile ?? 100) < 5 || (result("brain_ofd")?.percentile ?? 100) < 5;
  const skullNormal =
    (!result("skull_bpd") || (result("skull_bpd").percentile >= 10 && result("skull_bpd").percentile <= 90)) &&
    (!result("skull_ofd") || (result("skull_ofd").percentile >= 10 && result("skull_ofd").percentile <= 90));
  if (smallBrain && skullNormal) {
    addCard(cards, "brain_skull_discordance");
  }

  const csp = result("csp_width");
  if (csp?.value < 1) {
    addCard(cards, "absent_csp", { value: csp.value });
  }
  if (csp?.value > 10) {
    addCard(cards, "enlarged_csp", { value: csp.value });
  }

  if (result("corpus_callosum")?.percentile < 5) {
    addCard(cards, "short_corpus_callosum", { percentile: result("corpus_callosum").percentile });
  }

  if (result("pons_ap")?.percentile < 5) {
    addCard(cards, "small_pons", { percentile: result("pons_ap").percentile });
  }

  if (result("third_ventricle")?.value > 3.5) {
    addCard(cards, "third_ventricle_dilatation", { value: result("third_ventricle").value });
  }

  if (result("cisterna_magna")?.value > 10) {
    addCard(cards, "mega_cisterna", { value: result("cisterna_magna").value });
  }

  if (result("tva")?.value > 23) {
    addCard(cards, "high_tva", { value: result("tva").value });
  }

  const tdpf = result("tdpf");
  const csa = result("csa");
  if (tdpf && csa) {
    const posterior = chiariPosterior(tdpf.z, csa.z);
    if (tdpf.z < -2 && csa.z < -2 && posterior.ontd > 0.5) {
      addCard(cards, "chiari_ii", { posterior });
    }
  }

  return cards;
}

export function calculateAll({ weeks, days, measurements }) {
  const ga = Number(weeks) + Number(days || 0) / 7;
  const results = PARAMETERS.map((parameter) =>
    calculateMeasurement(parameter, ga, measurements?.[parameter.id])
  ).filter(Boolean);
  return {
    ga,
    results,
    derived: deriveMetrics(results),
    differentials: evaluateDifferentials(results)
  };
}
