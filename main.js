import './style.css'
import { getJSON } from './api.js'

/* ---------- 5. Random quote widget ---------- */
const btn = document.querySelector('#btn')
const out = document.querySelector('#out')

btn.addEventListener('click', async () => {
  btn.disabled = true
  out.classList.remove('text-red-600')
  out.textContent = 'Loading…'
  try {
    const { quote, author } = await getJSON('https://dummyjson.com/quotes/random')
    out.innerHTML = `“${quote}”<br><strong>— ${author}</strong>`
  } catch (err) {
    out.textContent = `Something went wrong: ${err.message}`
    out.classList.add('text-red-600')
  } finally {
    btn.disabled = false
  }
})

/* ---------- 6. Product grid with skeleton ---------- */
const grid = document.querySelector('#grid')

const skeleton = () => `
  <div class="animate-pulse rounded border p-3">
    <div class="h-32 rounded bg-gray-200"></div>
    <div class="mt-3 h-4 w-3/4 rounded bg-gray-200"></div>
    <div class="mt-2 h-4 w-1/2 rounded bg-gray-200"></div>
  </div>`

const card = ({ title, price, thumbnail, rating }) => `
  <div class="rounded border bg-white p-3 shadow-sm">
    <img src="${thumbnail}" alt="${title}" class="h-32 w-full object-contain" />
    <h3 class="mt-2 font-semibold">${title}</h3>
    <p class="text-gray-600">$${price} · ⭐ ${rating}</p>
  </div>`

async function loadProducts() {
  grid.innerHTML = Array(12).fill(skeleton()).join('')
  try {
    const { products } = await getJSON('https://dummyjson.com/products?limit=12')
    grid.innerHTML = products.map(card).join('')
  } catch (err) {
    grid.innerHTML = `<p class="text-red-600">Failed to load: ${err.message}</p>`
  }
}

/* ---------- 7. Kigali weather (Open-Meteo) ---------- */
async function loadWeather() {
  const el = document.querySelector('#weather')
  el.textContent = 'Loading weather…'
  try {
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m'
    const { current, current_units } = await getJSON(url)
    el.textContent = `Kigali: ${current.temperature_2m}${current_units.temperature_2m}`
  } catch (err) {
    el.textContent = `Weather unavailable: ${err.message}`
  }
}

/* ---------- 8. Promise.all ---------- */
async function usersWithPostCounts() {
  const [users, posts] = await Promise.all([
    getJSON('https://jsonplaceholder.typicode.com/users'),
    getJSON('https://jsonplaceholder.typicode.com/posts'),
  ])
  users.forEach(({ id, name }) => {
    const count = posts.filter((p) => p.userId === id).length
    console.log(`${name}: ${count} posts`)
  })
}

/* ---------- 9. Promise.allSettled with a deliberately broken URL ---------- */
async function usersWithPostCountsSafe() {
  const [usersRes, postsRes] = await Promise.allSettled([
    getJSON('https://jsonplaceholder.typicode.com/users'),
    getJSON('https://jsonplaceholder.typicode.com/postz'), // broken on purpose
  ])

  if (usersRes.status !== 'fulfilled') {
    console.error('Users failed:', usersRes.reason.message)
    return
  }
  const postsOk = postsRes.status === 'fulfilled'
  if (!postsOk) console.warn('Posts failed:', postsRes.reason.message)

  usersRes.value.forEach(({ id, name }) => {
    const label = postsOk
      ? `${postsRes.value.filter((p) => p.userId === id).length} posts`
      : 'posts unavailable'
    console.log(`${name}: ${label}`)
  })
}

/* ---------- Run everything ---------- */
loadProducts()
loadWeather()
usersWithPostCounts()
usersWithPostCountsSafe()