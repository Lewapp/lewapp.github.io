const cubeAreas = document.querySelectorAll(".background > .cubeArea");
const cubeStartLabel = cubeAreas[0].querySelector(".cube-start");

cubeAreas[0].querySelector(".cube").addEventListener("click", () => {
  for (let i = 1; i < cubeAreas.length; i++)
  {
    cubeAreas[i].style.setProperty("--show-delay", `${i - 1}s`);
    cubeAreas[i].classList.add("is-visible");
  }
  cubeStartLabel.style.opacity = "0";
});