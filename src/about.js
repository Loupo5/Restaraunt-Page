export function renderAboutPage() {
    const content = document.querySelector(".content-area")
    content.replaceChildren()
    const aboutTitle = document.createElement("p")
    aboutTitle.classList.add("about-title")
    aboutTitle.textContent = "About"
    content.appendChild(aboutTitle)

    const aboutContainer = document.createElement("div")
    aboutContainer.classList.add("menu-container")
    aboutContainer.classList.add("about")
    content.appendChild(aboutContainer)

    const aboutContainerTitle = document.createElement("p")
    aboutContainerTitle.classList.add("sub-menu-title")
    aboutContainerTitle.textContent = "Contact"
    aboutContainer.appendChild(aboutContainerTitle)

    const contactText = document.createElement("p")
    contactText.classList.add("contact-text")
    contactText.textContent = "Linni Rusticani: 099 - 777 - 777"
    aboutContainer.appendChild(contactText)
}