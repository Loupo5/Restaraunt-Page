export function renderMenuPage() {
    const content = document.querySelector(".content-area")
    content.replaceChildren()
    const menuTitle = document.createElement("p")
    menuTitle.classList.add("menu-title")
    menuTitle.textContent = "Menu"
    content.appendChild(menuTitle)

    const menuContainer = document.createElement("div")
    menuContainer.classList.add("menu-container")
    content.appendChild(menuContainer)

    const menuContainerTitle = document.createElement("p")
    menuContainerTitle.classList.add("sub-menu-title")
    menuContainerTitle.textContent = "Chefs recommendation"
    menuContainer.appendChild(menuContainerTitle)

    let chefRecs = [
        {name: "Le Eggo", a: "eggos", b: "wheateeny"},
        {name: "Tortellini", a: "love", b: "starch"},
        {name: "Golden Drizzlebread", a: "honeycomb", b: "lavender"},
        {name: "Grumbleloaf", a: "smoked maple", b: "hands"}
    ]
    const chefContainer = document.createElement("div")
    chefContainer.classList.add("sub-container")

    for (let [index, food] of chefRecs.entries()) {
        index++
        const item = document.createElement("p")
        item.textContent = `${index}. --- "${food.name}" made with ${food.a} and ${food.b}`
        chefContainer.appendChild(item)
    }
    menuContainer.appendChild(chefContainer)

    const menuCont = document.createElement("div")
    menuCont.classList.add("menu-container")
    menuCont.classList.add("sub")
    content.appendChild(menuCont)

    const menuTitleSub = document.createElement("p")
    menuTitleSub.classList.add("sub-menu-title")
    menuTitleSub.textContent = "Golden Items"
    menuCont.appendChild(menuTitleSub)

    const menuItemsCont = document.createElement("div")
    menuItemsCont.classList.add("sub-container")


    for (let i=1; i<=8; i++) {
        const menuItem = document.createElement("p")
        if (i % 2 == 0) {
            menuItem.textContent = `Menu item number ${i} --- samba`
        }
        else {menuItem.textContent = `Gold Menu item number ${i} --- spezial`}
        menuItemsCont.appendChild(menuItem)
    }
    menuCont.appendChild(menuItemsCont)
}