// Part 1 — Predict the order
// My prediction: 1, 4, 6, 3, 5, 2
// Normal code runs first (1, 4, 6), then promise callbacks (3, then 5 after await), then timers (2).

console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))
;(async () => {
  console.log(4)
  await null
  console.log(5)
})()
console.log(6)

// Part 2 — Promises by hand

// 1. wait(ms)
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// 2. countdown(n)
async function countdown(n) {
  for (let i = n; i >= 1; i--) {
    console.log(i)
    await wait(1000)
  }
  console.log("Go!")
}

// 3. coinFlip()
function coinFlip() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) {
        resolve("heads")
      } else {
        reject("tails")
      }
    }, 300)
  })
}

// Let Part 1 finish printing before Part 2 starts
await wait(100)
console.log("2. Countdown:")
await countdown(3)

await coinFlip()
  .then((result) => console.log("3. then/catch: won with", result))
  .catch((result) => console.log("3. then/catch: lost with", result))

try {
  const result = await coinFlip()
  console.log("3. try/catch: won with", result)
} catch (result) {
  console.log("3. try/catch: lost with", result)
}
