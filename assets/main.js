// Shows one view at a time (Home, University or Extracurricular) from the address hash.
const views = document.querySelectorAll(".route-view");
const names = [...views].map((view) => view.id.replace("-view", ""));
const menuButton = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

function setMenu(open) {
  mobileNav.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

function showRoute() {
  const hash = location.hash.slice(1);
  const route = names.includes(hash) ? hash : "home";
  views.forEach((view) => view.classList.toggle("is-active", view.id === `${route}-view`));
  setMenu(false);
}

menuButton.addEventListener("click", () => setMenu(!mobileNav.classList.contains("is-open")));

// Contact sits under every view, so scroll to it without changing the view.
document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setMenu(false);
    document.getElementById("contact").scrollIntoView();
  });
});

addEventListener("hashchange", () => {
  showRoute();
  scrollTo({ top: 0, behavior: "instant" });
});

showRoute();
