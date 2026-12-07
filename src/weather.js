import { getJSON } from "./api.js"

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m"

// 7. Kigali weather
export async function loadWeather() {
  const output = document.querySelector("#weather-output")
  output.textContent = "Loading..."

  try {
    const { current, current_units } = await getJSON(WEATHER_URL)
    output.textContent = `${current.temperature_2m} ${current_units.temperature_2m}`
  } catch (error) {
    output.textContent = `Could not load the weather. ${error.message}`
    output.className = "text-red-600"
  }
}
