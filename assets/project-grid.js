const zeroDay = { value: "blank", label: "Zero day", mark: "0" };
const progressDay = { value: "in-progress", label: "Made progress", mark: "1" };

const demoGrid = document.querySelector("#demo-grid");
const announcement = document.querySelector("#grid-announcement");
const tooltip = document.querySelector("#grid-tooltip");

function showStatusTooltip(button, status) {
  tooltip.dataset.status = status.value;
  tooltip.querySelector(".grid-tooltip-mark").textContent = status.mark;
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

for (const button of demoGrid.querySelectorAll("button[data-status]")) {
  const cell = button.parentElement;
  const project = cell.parentElement.cells[0].textContent;
  const day = demoGrid.tHead.rows[0].cells[cell.cellIndex].abbr;

  function setStatus(status) {
    button.dataset.status = status.value;
    button.firstElementChild.textContent = status.mark;
    button.setAttribute("aria-label", `${project}, ${day}, ${status.label}`);
  }

  // During deployment the previous markup can still contain completed days.
  const hadProgress = ["in-progress", "complete"].includes(button.dataset.status);
  setStatus(hadProgress ? progressDay : zeroDay);
  button.addEventListener("click", () => {
    const status = button.dataset.status === progressDay.value ? zeroDay : progressDay;
    setStatus(status);
    announcement.textContent = button.getAttribute("aria-label");
    if (tooltip) showStatusTooltip(button, status);
  });
  button.disabled = false;
}
