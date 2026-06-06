document.addEventListener("DOMContentLoaded", () => {
    const toggleFontBtn = document.getElementById("toggle-font");
    const increaseScaleBtn = document.getElementById("increase-scale");
    const headingElements = document.querySelectorAll(".heading-font");
    
    let isSerif = false;
    let currentMultiplier = 1;

    // Toggle Font Face Pairings Dynamic Rules
    toggleFontBtn.addEventListener("click", () => {
        isSerif = !isSerif;
        headingElements.forEach(el => {
            if (isSerif) {
                el.classList.add("serif-mode-active");
                toggleFontBtn.textContent = "Switch to Sans Header";
            } else {
                el.classList.remove("serif-mode-active");
                toggleFontBtn.textContent = "Switch to Serif Header";
            }
        });
    });

    // Step Increment Multipliers Calculator
    increaseScaleBtn.addEventListener("click", () => {
        if (currentMultiplier === 1) {
            currentMultiplier = 1.25;
            increaseScaleBtn.textContent = "Reset Scale Step";
        } else {
            currentMultiplier = 1;
            increaseScaleBtn.textContent = "Enlarge Scale Step";
        }
        document.documentElement.style.setProperty('--base-multiplier', currentMultiplier);
    });
});