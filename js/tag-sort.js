(() => {
  const table = document.querySelector("[data-sortable-tags]");
  if (!table) return;

  const body = table.tBodies[0];
  const buttons = [...table.querySelectorAll("[data-sort-key]")];

  const sortBy = (key, direction) => {
    const activeButton = buttons.find((button) => button.dataset.sortKey === key);
    if (!activeButton) return;

    buttons.forEach((button) => {
      const heading = button.closest("th");
      const active = button === activeButton;
      heading.setAttribute("aria-sort", active ? direction : "none");
      button.querySelector(".tag-table__sort-indicator").textContent =
        active ? (direction === "ascending" ? "↑" : "↓") : "↕";
    });

    const multiplier = direction === "ascending" ? 1 : -1;
    const rows = [...body.rows].sort((a, b) => {
      let comparison;
      if (key === "count") {
        comparison = Number(a.cells[1].textContent) - Number(b.cells[1].textContent);
      } else {
        comparison = a.cells[0].textContent.trim().localeCompare(
          b.cells[0].textContent.trim(),
          undefined,
          { sensitivity: "base", numeric: true }
        );
      }
      return comparison * multiplier;
    });

    rows.forEach((row) => body.appendChild(row));
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const current = button.closest("th").getAttribute("aria-sort");
      sortBy(button.dataset.sortKey, current === "ascending" ? "descending" : "ascending");
    });
  });

  sortBy("name", "ascending");
})();