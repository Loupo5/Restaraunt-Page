export function renderAboutPage() {
    const content = document.querySelector(".content-area")
    content.replaceChildren()
    const aboutTitle = document.createElement("p")
    aboutTitle.classList.add("about-title")
    aboutTitle.textContent = "About"
    content.appendChild(aboutTitle)
}