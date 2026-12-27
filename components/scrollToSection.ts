const DURATION_MS = 500;

/**
 * Glides to a section. Done here rather than with CSS smooth scrolling, which
 * browsers may skip when the system's animation effects are turned off.
 */
export function scrollToSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return;

  const from = window.scrollY;
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
  const start = performance.now();
  let frame = 0;

  // Scrolling by hand takes over
  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
  };
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });

  const step = (now: number) => {
    const t = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
    const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
    // Measured each frame, in case the page changes height on the way
    const target = Math.min(
      section.getBoundingClientRect().top + window.scrollY - margin,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo(0, from + (target - from) * eased);

    if (t < 1) {
      frame = requestAnimationFrame(step);
    } else {
      stop();
      // Keyboard navigation continues from here
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  };
  frame = requestAnimationFrame(step);
}

/**
 * Drops "#Projects" and the like from the address. Left there, a refresh jumps
 * to that section before the browser returns to where the visitor was.
 */
export function clearHash() {
  if (window.location.hash) {
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, "", pathname + search);
  }
}
