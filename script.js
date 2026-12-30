const cubeAreas = document.querySelectorAll(".background > .cubeArea");
const firstCube = cubeAreas[0].querySelector(".cube");
const firstLabel = cubeAreas[0].querySelector(".cube-label");
const cubeStartLabel = cubeAreas[0].querySelector(".cube-start");
let initialStart = 1;

const topSide = document.querySelector(".top-side");
const bottomSide = document.querySelector(".bottom-side");
const skillsSection = document.querySelector(".skills-section");
const contactSection = document.querySelector(".contact-section");
const startPercent = 20; 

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
    topSide.classList.remove("set-opacity");
    bottomSide.classList.remove("set-opacity");
    skillsSection.classList.remove("set-opacity");
    contactSection.classList.remove("set-opacity");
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

        switch (i) {
            case 2:
                topSide.classList.toggle("set-opacity");
                bottomSide.classList.toggle("set-opacity");
                break;
            case 3:
                skillsSection.classList.toggle("set-opacity");
                break;
            case 4:
                contactSection.classList.toggle("set-opacity");
                break;
        }
        
    });
}

const prjWrapper = topSide.querySelector(".wrapper");
prjWrapper.addEventListener("wheel", (event) => {
  if (event.deltaY === 0) return;

  event.preventDefault();
  prjWrapper.scrollBy({ left: event.deltaY });
}, { passive: false });

const cards = [...prjWrapper.querySelectorAll(".prj")];

for (const card of cards) {
    const rotator = card.querySelector(".rotator");
    if (rotator == null)
        continue;

    rotator.addEventListener("click", () => {
        rotator.classList.toggle("is-selected");
    });

    const video = card.querySelector("video");
    if (!video) continue;

    video.addEventListener("loadedmetadata", () => {
        video.currentTime = video.duration * 0.2;
    }, { once: true });
}

function updateSnappedCard() {
    const wrapperCentre = prjWrapper.getBoundingClientRect().left + prjWrapper.clientWidth / 2;

    let closestCard = null;
    let closestDistance = Infinity;

    for (const card of cards) {
        const rotator = card.querySelector(".rotator");
        if (rotator != null) {
            rotator.classList.remove("is-selected");
        }
            
        
        const rect = card.getBoundingClientRect();
        const cardCentre = rect.left + rect.width / 2;
        const distance = Math.abs(wrapperCentre - cardCentre);

        card.addEventListener("click", () => {
            card.classList.toggle("is-selected");
        });

        if (distance < closestDistance) {
            closestDistance = distance;
            closestCard = card;
        }
    }

    cards.forEach(card => {
        const video = card.querySelector("video");

        if (card === closestCard) {
            video.play().catch(() => {
                // Playback may be blocked by the browser.
            });
        } else {
            video.pause();
        }

        card.classList.toggle("is-snapped", card === closestCard)
        });
}

prjWrapper.addEventListener("scroll", updateSnappedCard);
window.addEventListener("resize", updateSnappedCard);
updateSnappedCard();
