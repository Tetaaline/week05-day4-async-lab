import { getJSON } from "./api.js"

// 5. Random quote widget
export function setupQuote() {
  const button = document.querySelector("#quote-button")
  const output = document.querySelector("#quote-output")

  button.addEventListener("click", async () => {
    output.textContent = "Loading..."
    output.className = "mt-4 text-gray-500"
    button.disabled = true

    try {
      const { quote, author } = await getJSON("https://dummyjson.com/quotes/random")
      output.textContent = `"${quote}" — ${author}`
      output.className = "mt-4 italic"
    } catch (error) {
      output.textContent = `Could not load a quote. ${error.message}`
      output.className = "mt-4 text-red-600"
    } finally {
      button.disabled = false
    }
  })
}
