const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

function setMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}

menuToggle.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!menu.hidden && !event.target.closest("#menu, .menu-toggle")) setMenu(false);
});

const gallery = document.querySelector("[data-gallery]");
const photoList = gallery.querySelector(".gallery-photos");
const photos = Array.from(photoList.children);
const dots = Array.from(gallery.querySelectorAll("[data-slide]"));
let current = 0;
let touchStart = null;

function showSlide(target) {
  current = (target + photos.length) % photos.length;
  const rotated = [...photos.slice(current), ...photos.slice(0, current)];
  photoList.append(...rotated);
  dots.forEach((dot, index) => {
    if (index === current) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

gallery.addEventListener("click", (event) => {
  const control = event.target.closest("button");
  if (!control) return;

  if (control.dataset.step) showSlide(current + Number(control.dataset.step));
  if (control.dataset.slide !== undefined) showSlide(Number(control.dataset.slide));
});

gallery.addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;

  event.preventDefault();
  showSlide(current + (event.key === "ArrowRight" ? 1 : -1));
});

gallery.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" && !event.target.closest("button")) {
    touchStart = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    gallery.setPointerCapture(event.pointerId);
  }
});

gallery.addEventListener("pointerup", (event) => {
  if (touchStart?.pointerId !== event.pointerId) return;

  const dx = event.clientX - touchStart.x;
  const dy = event.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
    showSlide(current + (dx < 0 ? 1 : -1));
  }
});

gallery.addEventListener("pointercancel", () => { touchStart = null; });
