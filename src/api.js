// 4. Reusable fetch helper
export async function getJSON(url) {
  const response = await fetch(url)
  // fetch only rejects on network errors, so a 404 or 500 has to be checked by hand
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
  return response.json()
}
