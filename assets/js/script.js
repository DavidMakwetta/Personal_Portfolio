document.addEventListener("click", function (event) {
  if (event.target.hasAttribute("data-theme")) {
    const themeFile = event.target.getAttribute("data-theme");
    const themeButtons = document.querySelectorAll("[data-theme]");
    themeButtons.forEach((btn) => btn.classList.remove("active-theme"));
    event.target.classList.add("active-theme");
    document.getElementById("themeStylesheet").setAttribute("href", themeFile);
  }
});

gsap.to(".rotate", {
  rotation: 360,
  duration: 5,
  repeat: -1,
  ease: "linear",
  transformOrigin: "50% 50%"
});


gsap.to(".rotate1", {
  rotation: 360,
  duration: 40,
  repeat: -1,
  ease: "linear",
  transformOrigin: "50% 50%"
});