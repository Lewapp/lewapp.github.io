const cubeAreas = document.querySelectorAll(".background > .cubeArea");
const firstCube = cubeAreas[0].querySelector(".cube");
const firstLabel = cubeAreas[0].querySelector(".cube-label");
const cubeStartLabel = cubeAreas[0].querySelector(".cube-start");
let initialStart = 1;

const projectSection = document.querySelector(".project-section");

firstCube.addEventListener("click", () => {
    firstCube.style.setProperty("--colour", "rgb(255, 0, 0)");
    firstLabel.style.opacity = "1";
    
    for (let i = 1; i < cubeAreas.length; i++) {
        cubeAreas[i].style.setProperty("--show-delay", `${(i - initialStart) * initialStart}s`);
        cubeAreas[i].classList.add("is-visible");
    }

    initialStart = 0;
    firstLabel.textContent = "Portfolio";
    cubeStartLabel.style.opacity = "0";
    cubeAreas[0].style.setProperty("--y", "50%");
    projectSection.style.display = "none";
});

for (let i = 1; i < cubeAreas.length; i++) {
    const clickedCube = cubeAreas[i].querySelector(".cube");

    clickedCube.addEventListener("click", () => {
        const colour = getComputedStyle(clickedCube).getPropertyValue("--colour")
        .trim();
        const labelText = cubeAreas[i].querySelector(".cube-label").textContent
        .trim();
        const loweredY = getComputedStyle(document.documentElement).getPropertyValue("--lowered-y")
        .trim();

        firstCube.style.setProperty("--colour", colour);

        for (let j = 1; j < cubeAreas.length; j++) {
            cubeAreas[j].style.setProperty("--show-delay", "0s");
            cubeAreas[j].classList.remove("is-visible");
        }

        firstLabel.textContent = labelText;
        cubeStartLabel.style.opacity = "1";
        cubeStartLabel.textContent = "Press cube to return";

        cubeAreas[0].style.setProperty("--y", loweredY);

        projectSection.style.display = i === 2 ? "block" : "none";
    });
}

const prjSection = document.querySelector(".project-section");

prjSection.addEventListener("wheel", (event) => {
    event.preventDefault();
    prjSection.scrollLeft += event.deltaY;
}, {passive: false});