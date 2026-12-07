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
