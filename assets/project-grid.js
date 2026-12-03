const statuses = [
  { value: "blank", label: "Blank", mark: "·" },
  { value: "in-progress", label: "Work in progress", mark: "›" },
  { value: "complete", label: "Complete", mark: "✓" },
  { value: "not-needed", label: "No work needed", mark: "●" },
];

const demoGrid = document.querySelector("#demo-grid");
const announcement = document.querySelector("#grid-announcement");

for (const button of demoGrid.querySelectorAll("button[data-status]")) {
  const cell = button.closest("td");
  const project = cell.parentElement.cells[0].textContent;
  const day = demoGrid.tHead.rows[0].cells[cell.cellIndex].abbr;

  button.addEventListener("click", () => {
    const index = statuses.findIndex(status => status.value === button.dataset.status);
    const next = statuses[(index + 1) % statuses.length];
    const label = `${project}, ${day}, ${next.label}`;
    button.dataset.status = next.value;
    button.firstElementChild.textContent = next.mark;
    button.setAttribute("aria-label", label);
    announcement.textContent = label;
  });
  button.disabled = false;
}
