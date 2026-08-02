import { renderPage } from "./home.js"
import { renderMenuPage } from "./menu.js"
import { renderAboutPage} from "./about.js"
import "./styles/main.css"
import "./styles/home.css"
import "./styles/menu.css"
import "./styles/about.css"


const header = document.querySelector("header")
const nav = document.querySelector("nav")
const homeBtn = document.getElementById("home")
const menuBtn = document.getElementById("menu")
const aboutBtn = document.getElementById("about")



homeBtn.textContent = "Home"
menuBtn.textContent = "Menu"
aboutBtn.textContent = "About"

homeBtn.addEventListener("click", renderPage)

menuBtn.addEventListener("click", renderMenuPage)

aboutBtn.addEventListener("click", renderAboutPage)

renderPage()