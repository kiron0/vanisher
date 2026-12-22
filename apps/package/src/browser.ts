import { createVanisher, Vanisher } from "./index";

const script = document.currentScript;
const deadline = script?.getAttribute("data-deadline");
const startDate = script?.getAttribute("data-start-date");
const targetElement = script?.getAttribute("data-target");

const initVanisher = () => {
  if (!deadline) return;

  try {
    createVanisher({
      deadline,
      startDate: startDate || undefined,
      targetElement: targetElement || undefined,
    });
  } catch (error) {
    console.error("Vanisher initialization error:", error);
  }
};

// Expose to global scope for script tag usage
Object.assign(window, { Vanisher, createVanisher });

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initVanisher, { once: true });
} else {
  initVanisher();
}

export { createVanisher, Vanisher };
