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

// 9. Same idea with Promise.allSettled and a broken posts URL on purpose
export async function loadUsersSettled() {
  const list = document.querySelector("#users-settled")
  const message = document.querySelector("#settled-message")
  list.innerHTML = "<li>Loading...</li>"

  const [usersResult, postsResult] = await Promise.allSettled([
    getJSON(USERS_URL),
    getJSON("https://jsonplaceholder.typicode.com/postsss"),
  ])

  if (postsResult.status === "rejected") {
    message.textContent = `Posts could not be loaded (${postsResult.reason.message}), so post counts are missing.`
  }

  if (usersResult.status === "fulfilled") {
    // Show "?" instead of 0 so a failed request doesn't look like "no posts"
    const countPosts = (id) =>
      postsResult.status === "fulfilled"
        ? postsResult.value.filter((post) => post.userId === id).length
        : "?"
    list.innerHTML = usersResult.value.map(({ id, name }) => userRow(name, countPosts(id))).join("")
  } else {
    list.innerHTML = `<li class="text-red-600">Users could not be loaded.</li>`
  }
}
