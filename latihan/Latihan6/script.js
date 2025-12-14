//Toggel class active
const navbarnav = document.querySelector(".navbar-nav");
// Ketika hijab menu di klik
document.querySelector("#hijab-menu").onclick = () => {
  navbarnav.classList.toggle("active");
};
