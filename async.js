// ===== Part 1: Predict the order =====
// Prediction: 1, 4, 6, 3, 5, 2
console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))
;(async () => {
  console.log(4)
  await null
  console.log(5)
})()
console.log(6)

// ===== Part 2: Promises by hand =====

// 1. wait
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// 2. countdown
async function countdown(n) {
  for (let i = n; i >= 1; i--) {
    console.log(i)
    await wait(1000)
  }
  console.log('Go!')
}

// 3. coinFlip
function coinFlip() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() < 0.5 ? resolve('heads') : reject('tails')
    }, 300)
  })
}

// .then / .catch
coinFlip()
  .then((r) => console.log('Won:', r))
  .catch((e) => console.log('Lost:', e))

// try / catch
async function play() {
  try {
    console.log('Won:', await coinFlip())
  } catch (e) {
    console.log('Lost:', e)
  }
}
play()

