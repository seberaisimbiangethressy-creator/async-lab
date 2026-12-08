// 4. Reusable fetch helper.
// fetch() only rejects on network failure, so we check response.ok
// to turn 404 / 500 responses into real errors.
export async function getJSON(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}