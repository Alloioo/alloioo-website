// The phone menu works without this script. This adds the Escape key and stops the page
// behind the menu from scrolling.
const menu = document.querySelector<HTMLDetailsElement>(".menu");

if (menu) {
  menu.addEventListener("toggle", () => document.documentElement.classList.toggle("menu-open", menu.open));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
  // Turning a tablet sideways can switch to the full menu bar: close the phone menu then.
  matchMedia("(min-width: 900px)").addEventListener("change", () => (menu.open = false));
}
