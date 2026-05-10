/**
 * Thin fetch wrapper — points at local JSON files.
 * Swap the base URL to hit a real API later.
 */

const BASE = '/api'

export async function getUsers() {
  const res = await fetch(`${BASE}/users.json`)
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`)
  return res.json()
}

export async function getUserById(id) {
  const users = await getUsers()
  return users.find(u => u.id === Number(id))
}
