// Shared by every page: theme switch, tabs and photo slides

const root = document.documentElement;

document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "ieee-light" ? "ieee" : "ieee-light";
        localStorage.setItem("theme", root.dataset.theme);
    });
});

// <button data-tab="id"> shows #id and hides the panels of the tabs next to it
function openTab(button) {
    for (const other of button.parentElement.children) {
        const active = other === button;
        other.setAttribute("aria-pressed", active);
        document.getElementById(other.dataset.tab).hidden = !active;
    }
}

document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => openTab(button));
    if (location.hash === "#" + button.dataset.tab) openTab(button);
});

// Dots under a set of photos
document.querySelectorAll("[data-slides]").forEach((slides) => {
    const images = slides.querySelectorAll("img");
    const dots = slides.querySelectorAll(".slide-nav button");
    dots.forEach((dot, n) => {
        dot.addEventListener("click", () => {
            images.forEach((image, i) => (image.hidden = i !== n));
            dots.forEach((other, i) => other.setAttribute("aria-pressed", i === n));
        });
    });
});
