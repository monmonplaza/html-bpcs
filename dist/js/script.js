const toggle__menu = document.querySelector(".toggle__menu");
const header__nav = document.querySelector(".header__nav");

toggle__menu.addEventListener("click", () => {
  header__nav.classList.toggle("show");
  toggle__menu.classList.toggle("show");
});
