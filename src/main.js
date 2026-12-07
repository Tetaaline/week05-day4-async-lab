import "./style.css"
import { setupQuote } from "./quote.js"
import { loadProducts } from "./products.js"
import { loadWeather } from "./weather.js"
import { loadUsersWithPosts, loadUsersSettled } from "./users.js"

setupQuote()
loadProducts()
loadWeather()
loadUsersWithPosts()
loadUsersSettled()
