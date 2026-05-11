import { APP_NOTICE, GROUPS, PARAMETERS, SOURCE_STATUS } from "./reference-data.js";
import { calculateAll, round, statusText } from "./math.js";

const state = {
  weeks: 24,
  days: 3,
  context: {
    fieldStrength: "1.5T",
    motion: "None",
    reference: "Curated prototype"
  },
  measurements: {}
};

const nodes = {};

function icon(name) {
  const icons = {
    copy:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"></path></svg>',
    clear:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 14H6L5 6"></path><path d="M10 11v5"></path><path d="M14 11v5"></path></svg>'
  };
  return icons[name] || "";
}

function statusClass(status) {
  return `status-${status}`;
}

function parameterById(id) {
  return PARAMETERS.find((parameter) => parameter.id === id);
}

function collectNodes() {
  nodes.weekSelect = document.querySelector("#ga-weeks");
  nodes.daySelect = document.querySelector("#ga-days");
  nodes.fieldStrength = document.querySelector("#field-strength");
  nodes.motion = document.querySelector("#motion");
  nodes.reference = document.querySelector("#reference-chart");
  nodes.measurements = document.querySelector("#measurements");
  nodes.report = document.querySelector("#report");
  nodes.differentials = document.querySelector("#differentials");
  nodes.summary = document.querySelector("#summary-strip");
  nodes.copy = document.querySelector("#copy-report");
  nodes.clear = document.querySelector("#clear-all");
  nodes.notice = document.querySelector("#notice");
}

function populateSelect(select, values, selected) {
  select.innerHTML = values
    .map((value) => `<option value="${value}"${value === selected ? " selected" : ""}>${value}</option>`)
    .join("");
}

function tooltipMarkup(parameter) {
  const tooltip = parameter.tooltip;
  return `
    <span class="info-wrap">
      <button class="info-dot" type="button" aria-label="${parameter.label} measurement note">i</button>
      <span class="tooltip" role="tooltip">
        <strong>${parameter.fullName}</strong>
        <span>${tooltip.definition}</span>
        <span>${tooltip.measure}</span>
        <span>${tooltip.significance}</span>
      </span>
    </span>
  `;
}

function parameterRow(parameter) {
  const sourceLabel = SOURCE_STATUS[parameter.sourceStatus] || parameter.sourceStatus;
  return `
    <div class="measure-row" data-param="${parameter.id}">
      <div class="measure-meta">
        ${tooltipMarkup(parameter)}
        <div class="measure-name">
          <label for="input-${parameter.id}">${parameter.label}</label>
          <span>${parameter.fullName}</span>
        </div>
      </div>
      <div class="input-shell">
        <input id="input-${parameter.id}" inputmode="decimal" min="0" step="0.1" type="number" data-input="${parameter.id}" aria-label="${parameter.fullName}" />
        <span>${parameter.unit}</span>
      </div>
      <output class="result-cell" id="result-${parameter.id}">-</output>
      <div class="distribution" aria-hidden="true">
        <span class="dist-track"><span class="dist-marker" id="marker-${parameter.id}"></span></span>
      </div>
      <div class="source-line">${sourceLabel}</div>
    </div>
  `;
}

function renderMeasurements() {
  nodes.measurements.innerHTML = GROUPS.map((group) => {
    const rows = PARAMETERS.filter((parameter) => parameter.group === group.id).map(parameterRow).join("");
    return `
      <section class="measure-group" aria-labelledby="group-${group.id}">
        <h2 id="group-${group.id}">${group.title}</h2>
        <div class="group-rows">${rows}</div>
      </section>
    `;
  }).join("");
}

function setupControls() {
  populateSelect(nodes.weekSelect, Array.from({ length: 23 }, (_, index) => index + 18), state.weeks);
  populateSelect(nodes.daySelect, Array.from({ length: 7 }, (_, index) => index), state.days);
  nodes.notice.textContent = APP_NOTICE;
  nodes.copy.innerHTML = `${icon("copy")}<span>Copy</span>`;
  nodes.clear.innerHTML = `${icon("clear")}<span>Clear</span>`;
}

function readStateFromInputs() {
  state.weeks = Number(nodes.weekSelect.value);
  state.days = Number(nodes.daySelect.value);
  state.context.fieldStrength = nodes.fieldStrength.value;
  state.context.motion = nodes.motion.value;
  state.context.reference = nodes.reference.value;
  document.querySelectorAll("[data-input]").forEach((input) => {
    const id = input.dataset.input;
    if (input.value === "") {
      delete state.measurements[id];
    } else {
      state.measurements[id] = input.value;
    }
  });
}

function resultById(calculation, id) {
  return calculation.results.find((result) => result.id === id);
}

function formatPercentile(value) {
  if (value < 1) return "<1st";
  if (value > 99) return ">99th";
  const rounded = Math.round(value);
  const suffix = rounded % 10 === 1 && rounded !== 11 ? "st" : rounded % 10 === 2 && rounded !== 12 ? "nd" : rounded % 10 === 3 && rounded !== 13 ? "rd" : "th";
  return `${rounded}${suffix}`;
}

function updateRows(calculation) {
  PARAMETERS.forEach((parameter) => {
    const result = resultById(calculation, parameter.id);
    const cell = document.querySelector(`#result-${parameter.id}`);
    const marker = document.querySelector(`#marker-${parameter.id}`);
    const row = document.querySelector(`[data-param="${parameter.id}"]`);
    row.classList.remove("status-normal", "status-watch", "status-low", "status-high", "status-critical");
    marker.style.left = "50%";

    if (!result) {
      cell.innerHTML = '<span class="muted">-</span>';
      return;
    }

    row.classList.add(statusClass(result.status));
    const rangeNote = result.outOfRange ? '<span class="range-note">Extrapolated GA</span>' : "";
    cell.innerHTML = `
      <span class="z-line">Z ${round(result.z, 1)} / ${formatPercentile(result.percentile)}</span>
      <span class="expected">Exp ${round(result.expected.mean, 1)} ${parameter.unit}</span>
      ${rangeNote}
    `;
    marker.style.left = `${((Math.max(-3, Math.min(3, result.z)) + 3) / 6) * 100}%`;
  });
}

function renderSummary(calculation) {
  const measured = calculation.results.length;
  const abnormal = calculation.results.filter((result) => result.status !== "normal").length;
  const extrapolated = calculation.results.filter((result) => result.outOfRange).length;
  nodes.summary.innerHTML = `
    <div><span>${measured}</span><small>entered</small></div>
    <div><span>${abnormal}</span><small>flagged</small></div>
    <div><span>${calculation.differentials.length}</span><small>differentials</small></div>
    <div><span>${extrapolated}</span><small>GA flags</small></div>
  `;
}

function reportLine(parameter, result) {
  const range = result.outOfRange ? "; extrapolated outside source GA range" : "";
  return `${parameter.fullName}: ${round(result.value, 1)} ${parameter.unit} (expected ${round(result.expected.mean, 1)} ${parameter.unit}; Z ${round(result.z, 1)}; ${formatPercentile(result.percentile)} percentile; ${statusText(result.status)}${range}).`;
}

function buildReport(calculation) {
  const lines = [
    "FETAL BRAIN MRI BIOMETRY",
    `Gestational age: ${state.weeks}w ${state.days}d`,
    `Context: ${state.context.fieldStrength}; motion ${state.context.motion}; reference ${state.context.reference}.`,
    ""
  ];

  if (!calculation.results.length) {
    lines.push("No biometric measurements entered.");
  } else {
    let currentSection = "";
    calculation.results.forEach((result) => {
      const parameter = parameterById(result.id);
      if (parameter.reportSection !== currentSection) {
        currentSection = parameter.reportSection;
        lines.push(currentSection.toUpperCase());
      }
      lines.push(`- ${reportLine(parameter, result)}`);
    });
  }

  if (calculation.derived.length) {
    lines.push("", "DERIVED METRICS");
    calculation.derived.forEach((metric) => {
      lines.push(`- ${metric.label}: ${metric.text}.`);
    });
  }

  if (calculation.differentials.length) {
    lines.push("", "DIFFERENTIAL PROMPTS");
    calculation.differentials.forEach((card) => {
      lines.push(`- ${card.title}: ${card.summary} Recommended next step: ${card.nextSteps}`);
    });
  }

  lines.push("", `Reference note: ${APP_NOTICE}`);
  return lines.join("\n");
}

function diagnosisRows(card) {
  return card.diagnoses
    .map(
      ([name, rationale]) => `
        <div class="diagnosis-row">
          <strong>${name}</strong>
          <span>${rationale}</span>
        </div>
      `
    )
    .join("");
}

function renderDifferentials(calculation) {
  if (!calculation.differentials.length) {
    nodes.differentials.innerHTML = '<p class="empty-state">No differential prompts triggered.</p>';
    return;
  }
  nodes.differentials.innerHTML = calculation.differentials
    .map((card) => {
      const posterior =
        card.evidence?.posterior?.ontd !== undefined
          ? `<span class="posterior">ONTD posterior ${round(card.evidence.posterior.ontd * 100, 1)}%</span>`
          : "";
      return `
        <article class="ddx-card">
          <div class="ddx-head">
            <div>
              <h3>${card.title}</h3>
              <p>${card.trigger}</p>
            </div>
            ${posterior}
          </div>
          <p>${card.summary}</p>
          <div class="diagnosis-list">${diagnosisRows(card)}</div>
          <p class="next-step">${card.nextSteps}</p>
          <p class="sources">${card.sources.join(" / ")}</p>
        </article>
      `;
    })
    .join("");
}

function update() {
  readStateFromInputs();
  const calculation = calculateAll(state);
  updateRows(calculation);
  renderSummary(calculation);
  renderDifferentials(calculation);
  nodes.report.value = buildReport(calculation);
}

async function copyReport() {
  await navigator.clipboard.writeText(nodes.report.value);
  nodes.copy.classList.add("is-copied");
  nodes.copy.querySelector("span").textContent = "Copied";
  window.setTimeout(() => {
    nodes.copy.classList.remove("is-copied");
    nodes.copy.querySelector("span").textContent = "Copy";
  }, 1200);
}

function clearAll() {
  state.measurements = {};
  document.querySelectorAll("[data-input]").forEach((input) => {
    input.value = "";
  });
  update();
}

function bindEvents() {
  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-input], #ga-weeks, #ga-days")) {
      update();
    }
  });
  document.addEventListener("change", (event) => {
    if (event.target.matches("#field-strength, #motion, #reference-chart, #ga-weeks, #ga-days")) {
      update();
    }
  });
  nodes.copy.addEventListener("click", copyReport);
  nodes.clear.addEventListener("click", clearAll);
}

function init() {
  collectNodes();
  setupControls();
  renderMeasurements();
  bindEvents();
  update();
}

init();
