// The address picks what shows: #university opens that view, #rocket opens its view at that project.
const views = [...document.querySelectorAll(".view")];
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const lightbox = document.getElementById("lightbox");
const enlarged = lightbox.appendChild(new Image());

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

function showView(firstLoad) {
  const target = document.getElementById(location.hash.slice(1));
  const view = target?.closest(".view") ?? views[0];
  const changed = !view.classList.contains("is-active");
  views.forEach((item) => item.classList.toggle("is-active", item === view));
  menu.querySelectorAll("a").forEach((link) => {
    if (link.hash === `#${view.id}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  setMenu(false);
  if (target && target !== view) target.scrollIntoView({ behavior: changed ? "instant" : "auto" });
  else if (!firstLoad) scrollTo({ top: 0, behavior: "instant" });
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));

// Contact sits under every view, so scroll to it without changing the view.
document.querySelector('a[href="#contact"]').addEventListener("click", (event) => {
  event.preventDefault();
  setMenu(false);
  document.getElementById("contact").scrollIntoView();
});

// Click an image to enlarge it, click again to close.
document.querySelectorAll("figure img").forEach((image) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "zoom";
  button.setAttribute("aria-label", `Enlarge: ${image.alt}`);
  image.replaceWith(button);
  button.append(image);
  button.addEventListener("click", () => {
    enlarged.src = image.src;
    enlarged.alt = image.alt;
    lightbox.showModal();
  });
});
lightbox.addEventListener("click", () => lightbox.close());

addEventListener("hashchange", () => showView(false));
showView(true);
