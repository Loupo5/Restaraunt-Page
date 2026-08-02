export const hello = "HEllo nikkla"
    



export function renderPage() {
    const content = document.querySelector(".content-area")
    const title = document.createElement("p")
    title.classList.add("title")
    const introText = document.createElement("p")
    introText.classList.add("introText")

    title.textContent = "Golden Wheats"
    content.appendChild(title)
    introText.textContent = "At Golden Wheats you will get the experience of your life! Taste our fresh dough made with 100% love. Our ingredients only contain the finest works of art in the world. Come now and try our Golden standard for the Wheats! Everything organicaly doughy!!. "
    content.appendChild(introText)

    const container = document.createElement("div")
    container.classList.add("container")
    content.appendChild(container)

    const hoursTitle = document.createElement("p")
    hoursTitle.classList.add("hours-title")
    hoursTitle.textContent = "Hours"
    container.appendChild(hoursTitle)

    const weekContainer = document.createElement("div")
    weekContainer.classList.add("week-container")

    const weekdays = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]

    for (let day of weekdays) {
        const dayHours = document.createElement("p")
        dayHours.classList.add("day-hours")
        if (day === "saturday" || day === "sunday") {
            dayHours.textContent = `${day.toUpperCase()}--------- 9AM - 6PM`
        }
        else {dayHours.textContent = `${day.toUpperCase()}---------- 7AM - 4PM`}
        weekContainer.appendChild(dayHours)
    }
    container.appendChild(weekContainer)
}