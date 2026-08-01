export const hello = "HEllo nikkla"

export function renderPage() {
    const content = document.querySelector(".content-area")
    const introText = document.createElement("p")
    introText.classList.add("introText")

    introText.textContent = "This will be the intro of the home page??!"
    content.appendChild(introText)
}