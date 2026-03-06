const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  setTimeout(() => {
    mobileMenu.classList.toggle("opacity-0");
    mobileMenu.classList.toggle("scale-95");
  }, 10);
});
