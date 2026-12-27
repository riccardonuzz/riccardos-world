import { stationProgress } from "./Lab"

// Keep the server-rendered list available until the WebGL journey is mounted.
export function bindProjectTour(section: HTMLElement, exit: HTMLElement) {
  const entries = section.querySelectorAll<HTMLElement>(".project-entry")
  const buttons = section.querySelectorAll<HTMLButtonElement>(".project-stops button")
  const count = section.querySelector<HTMLElement>("[data-current]")!
  const listeners = new AbortController()
  const stops = Array.from(entries, entry => stationProgress[Number(entry.dataset.station)])
  let active = -1

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      window.scrollTo({
        top: section.offsetTop + exit.offsetTop * stops[index],
        behavior: "smooth",
      })
    }, { signal: listeners.signal })
  })

  return {
    showReadingList() {
      if (active < 0) return
      active = -1
      section.removeAttribute("data-tour")
    },
    update(progress: number) {
      if (!buttons.length) return
      const next = stops.reduce((best, stop, index) =>
        Math.abs(stop - progress) < Math.abs(stops[best] - progress) ? index : best, 0)
      if (next === active) return
      if (entries[active]?.contains(document.activeElement)) {
        buttons[next].focus({ preventScroll: true })
      }
      active = next
      entries.forEach((entry, index) => entry.toggleAttribute("data-active", index === active))
      buttons.forEach((button, index) => button.setAttribute("aria-current", String(index === active)))
      count.textContent = String(active + 1).padStart(2, "0")
      section.setAttribute("data-tour", "")
    },
    dispose() {
      listeners.abort()
      section.removeAttribute("data-tour")
    },
  }
}
