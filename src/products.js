import { getJSON } from "./api.js"

const skeletonCard = `
  <div class="animate-pulse rounded-lg bg-white p-4 shadow">
    <div class="h-32 rounded bg-gray-200"></div>
    <div class="mt-3 h-4 w-3/4 rounded bg-gray-200"></div>
    <div class="mt-2 h-4 w-1/2 rounded bg-gray-200"></div>
  </div>
`

const productCard = ({ title, price, thumbnail, rating }) => `
  <div class="rounded-lg bg-white p-4 shadow">
    <img src="${thumbnail}" alt="${title}" class="h-32 w-full object-contain" />
    <h3 class="mt-3 font-semibold">${title}</h3>
    <p class="text-sm text-gray-600">$${price} · ⭐ ${rating}</p>
  </div>
`

// 6. Product grid
export async function loadProducts() {
  const grid = document.querySelector("#product-grid")
  grid.innerHTML = skeletonCard.repeat(12)

  try {
    const { products } = await getJSON("https://dummyjson.com/products?limit=12")
    grid.innerHTML = products.map(productCard).join("")
  } catch (error) {
    grid.innerHTML = `<p class="text-red-600">Could not load products. ${error.message}</p>`
  }
}
