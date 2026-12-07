import { getJSON } from "./api.js"

const USERS_URL = "https://jsonplaceholder.typicode.com/users"
const POSTS_URL = "https://jsonplaceholder.typicode.com/posts"

const userRow = (name, postCount) => `
  <li class="flex justify-between border-b py-2">
    <span>${name}</span>
    <span class="text-gray-500">${postCount} posts</span>
  </li>
`

// 8. Users and posts with Promise.all
export async function loadUsersWithPosts() {
  const list = document.querySelector("#users-all")
  list.innerHTML = "<li>Loading...</li>"

  try {
    const [users, posts] = await Promise.all([getJSON(USERS_URL), getJSON(POSTS_URL)])
    list.innerHTML = users
      .map(({ id, name }) => userRow(name, posts.filter((post) => post.userId === id).length))
      .join("")
  } catch (error) {
    list.innerHTML = `<li class="text-red-600">Could not load users. ${error.message}</li>`
  }
}
