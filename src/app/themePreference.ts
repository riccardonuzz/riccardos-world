export const themeStorageKey = "riccardos-world-theme"

export const initializeTheme = `try {
  const saved = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  if (saved === "day" || saved === "night") document.documentElement.dataset.theme = saved;
} catch {}`
