(() => {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  const prefersDark = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const updateLabel = () => {
    const mode = root.dataset.colorMode || "auto";
    const effectiveDark = mode === "dark" || (mode === "auto" && prefersDark());
    const label = effectiveDark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("aria-pressed", String(mode !== "auto"));
  };

  button.addEventListener("click", () => {
    const mode = root.dataset.colorMode || "auto";
    const effectiveDark = mode === "dark" || (mode === "auto" && prefersDark());
    const nextMode = effectiveDark ? "light" : "dark";
    root.dataset.colorMode = nextMode;
    try {
      localStorage.setItem("zizka-color-mode", nextMode);
    } catch (error) {
      // The control still works for this page when storage is unavailable.
    }
    updateLabel();
  });

  updateLabel();
})();
