// composables/useFavorites.js
// Open-Meteo is read-only, so CRUD is simulated here using localStorage,
// as explicitly allowed by the assignment brief.
// A "favorite" = a saved location + an editable personal note.

const STORAGE_KEY = 'weatherly-favorites'

function readAll() {
  if (import.meta.server) return []
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function writeAll(list) {
  if (import.meta.client) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  }
  return list
}

function makeId(lat, lon) {
  return `${lat.toFixed(2)}_${lon.toFixed(2)}`
}

// READ
export function getFavorites() {
  return readAll()
}

export function isFavorite(lat, lon) {
  return readAll().some((f) => f.id === makeId(lat, lon))
}

// CREATE
export function addFavorite(location, note = '') {
  const list = readAll()
  const id = makeId(location.latitude, location.longitude)
  if (list.some((f) => f.id === id)) return list // already saved
  list.push({
    id,
    name: location.name,
    admin1: location.admin1 || '',
    country: location.country || '',
    latitude: location.latitude,
    longitude: location.longitude,
    note,
    createdAt: new Date().toISOString(),
  })
  return writeAll(list)
}

// UPDATE
export function updateFavoriteNote(id, note) {
  const list = readAll().map((f) => (f.id === id ? { ...f, note } : f))
  return writeAll(list)
}

// DELETE
export function removeFavorite(id) {
  const list = readAll().filter((f) => f.id !== id)
  return writeAll(list)
}
