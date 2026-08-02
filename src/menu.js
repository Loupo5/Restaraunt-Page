export function renderMenuPage() {
    const content = document.querySelector(".content-area")
    content.replaceChildren()
    const menuTitle = document.createElement("p")
    menuTitle.classList.add("menu-title")
    menuTitle.textContent = "Menu"
    content.appendChild(menuTitle)
}