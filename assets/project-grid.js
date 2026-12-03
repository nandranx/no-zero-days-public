const statuses = [
  { value: "blank", label: "Got zero done", mark: "", badge: "○" },
  { value: "in-progress", label: "Made progress", mark: "›" },
  { value: "complete", label: "completed", mark: "✓" },
  { value: "not-needed", label: "rest day", mark: "●" },
];
const waiting = { value: "waiting", label: "Waiting on ..", mark: "", badge: "◷" };

const demoGrid = document.querySelector("#demo-grid");
const announcement = document.querySelector("#grid-announcement");
const tooltip = document.querySelector("#grid-tooltip");

function showStatusTooltip(button, status) {
  tooltip.dataset.status = status.value;
  tooltip.querySelector(".grid-tooltip-mark").textContent = status.badge ?? status.mark;
  tooltip.querySelector("strong").textContent = status.label;
  tooltip.hidden = false;

  const panel = tooltip.parentElement;
  const panelBounds = panel.getBoundingClientRect();
  const cellBounds = button.getBoundingClientRect();
  const gap = 10;
  const edge = 8;
  const center = cellBounds.left + cellBounds.width / 2 - panelBounds.left - panel.clientLeft;
  const left = Math.max(edge, Math.min(center - tooltip.offsetWidth / 2, panel.clientWidth - tooltip.offsetWidth - edge));
  const above = cellBounds.top >= tooltip.offsetHeight + gap;

  tooltip.dataset.side = above ? "above" : "below";
  const top = above ? cellBounds.top - tooltip.offsetHeight - gap : cellBounds.bottom + gap;
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top - panelBounds.top - panel.clientTop}px`;
  tooltip.style.setProperty("--tooltip-tail", `${center - left}px`);
}

if (tooltip) {
  document.addEventListener("click", event => {
    if (!event.target.closest("#demo-grid button[data-status]")) tooltip.hidden = true;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") tooltip.hidden = true;
  });
  window.addEventListener("resize", () => {
    tooltip.hidden = true;
  });
}

for (const row of demoGrid.tBodies[0].rows) {
  const project = row.cells[0].textContent;
  const cells = Array.from(row.querySelectorAll("button[data-status]"), button => {
    const day = demoGrid.tHead.rows[0].cells[button.parentElement.cellIndex].abbr;
    const entry = statuses.find(status => status.value === button.dataset.status);
    return { button, day, entry };
  });

  function renderRow() {
    let earlierProgress = false;
    for (const cell of cells) {
      const { button, day, entry } = cell;
      cell.shown = entry.value === "blank" && earlierProgress ? waiting : entry;
      button.dataset.status = cell.shown.value;
      button.firstElementChild.textContent = cell.shown.mark;
      button.setAttribute("aria-label", `${project}, ${day}, ${cell.shown.label}`);
      earlierProgress ||= entry.value === "in-progress";
    }
  }

  renderRow();
  for (const cell of cells) {
    cell.button.addEventListener("click", () => {
      cell.entry = statuses[(statuses.indexOf(cell.entry) + 1) % statuses.length];
      renderRow();
      announcement.textContent = cell.button.getAttribute("aria-label");
      if (tooltip) showStatusTooltip(cell.button, cell.shown);
    });
    cell.button.disabled = false;
  }
}
