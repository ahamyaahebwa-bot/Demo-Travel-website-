// Shared navigation behaviour across all Aurelia Travel pages.
const btn = document.getElementById("menuBtn");
const panel = document.getElementById("menuPanel");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("menuClose");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  if (btn) btn.setAttribute("aria-expanded", String(open));
  if (open && closeBtn) closeBtn.focus();
  else if (btn) btn.focus();
}

if (btn && panel && overlay && closeBtn) {
  btn.addEventListener("click", () => setMenu(true));
  closeBtn.addEventListener("click", () => setMenu(false));
  overlay.addEventListener("click", () => setMenu(false));
  panel.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false);
  });
}

// Keep the navigation glass effect smooth as the visitor scrolls beyond the page hero.
const topBar = document.querySelector(".top");
const heroSection = document.querySelector(".hero, .page-hero");
function updateNavStyle() {
  if (!topBar) return;
  const limit = heroSection ? heroSection.offsetHeight - 68 : 80;
  topBar.classList.toggle("scrolled", window.scrollY > limit);
}
window.addEventListener("scroll", updateNavStyle, { passive: true });
window.addEventListener("resize", updateNavStyle);
updateNavStyle();

// On small screens, the bottom navigation changes to a lighter glass surface below the hero.
const bottomBar = document.querySelector(".bottom");
function updateBottomBar() {
  if (!bottomBar) return;
  const heroEnd = heroSection ? heroSection.getBoundingClientRect().bottom : 0;
  bottomBar.classList.toggle("light", heroEnd < window.innerHeight - 40);
}
window.addEventListener("scroll", updateBottomBar, { passive: true });
window.addEventListener("resize", updateBottomBar);
updateBottomBar();

// Footer year.
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
