// composables/useWeather.js
// External API integration lives here (Open-Meteo — free, no API key).
// Reference: https://open-meteo.com/en/docs

export function weatherCodeInfo(code, isDay = 1) {
  const sun = isDay ? 'mdi-weather-sunny' : 'mdi-weather-night'
  const cloud = isDay ? 'mdi-weather-partly-cloudy' : 'mdi-weather-night-partly-cloudy'

  const map = {
    0: { desc: 'Clear sky', icon: sun },
    1: { desc: 'Mainly clear', icon: sun },
    2: { desc: 'Partly cloudy', icon: cloud },
    3: { desc: 'Overcast', icon: 'mdi-weather-cloudy' },
    45: { desc: 'Fog', icon: 'mdi-weather-fog' },
    48: { desc: 'Depositing rime fog', icon: 'mdi-weather-fog' },
    51: { desc: 'Light drizzle', icon: 'mdi-weather-partly-rainy' },
    53: { desc: 'Moderate drizzle', icon: 'mdi-weather-rainy' },
    55: { desc: 'Dense drizzle', icon: 'mdi-weather-rainy' },
    56: { desc: 'Light freezing drizzle', icon: 'mdi-weather-hail' },
    57: { desc: 'Dense freezing drizzle', icon: 'mdi-weather-hail' },
    61: { desc: 'Slight rain', icon: 'mdi-weather-rainy' },
    63: { desc: 'Moderate rain', icon: 'mdi-weather-pouring' },
    65: { desc: 'Heavy rain', icon: 'mdi-weather-pouring' },
    66: { desc: 'Light freezing rain', icon: 'mdi-weather-hail' },
    67: { desc: 'Heavy freezing rain', icon: 'mdi-weather-hail' },
    71: { desc: 'Slight snow fall', icon: 'mdi-weather-snowy' },
    73: { desc: 'Moderate snow fall', icon: 'mdi-weather-snowy' },
    75: { desc: 'Heavy snow fall', icon: 'mdi-weather-snowy-heavy' },
    77: { desc: 'Snow grains', icon: 'mdi-weather-snowy' },
    80: { desc: 'Slight rain showers', icon: 'mdi-weather-partly-rainy' },
    81: { desc: 'Moderate rain showers', icon: 'mdi-weather-rainy' },
    82: { desc: 'Violent rain showers', icon: 'mdi-weather-pouring' },
    85: { desc: 'Slight snow showers', icon: 'mdi-weather-snowy' },
    86: { desc: 'Heavy snow showers', icon: 'mdi-weather-snowy-heavy' },
    95: { desc: 'Thunderstorm', icon: 'mdi-weather-lightning' },
    96: { desc: 'Thunderstorm, slight hail', icon: 'mdi-weather-lightning-rainy' },
    99: { desc: 'Thunderstorm, heavy hail', icon: 'mdi-weather-lightning-rainy' },
  }
  return map[code] || { desc: 'Unknown', icon: 'mdi-help-circle-outline' }
}

/** Search cities by name (geocoding API). */
export async function searchCities(query) {
  if (!query || query.trim().length < 2) return []
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query.trim()
  )}&count=8&language=en&format=json`
  const res = await fetch(url)
  if (!res.ok) throw new Error('City search failed')
  const data = await res.json()
  return data.results || []
}

/** Full current + hourly + daily forecast for a coordinate pair. */
export async function fetchWeather(lat, lon) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m` +
    `&hourly=temperature_2m,weather_code,precipitation_probability` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset` +
    `&timezone=auto&forecast_days=7`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch weather data')
  return await res.json()
}

/** A curated default set of cities so the Data List page has content
 *  immediately, without requiring the user to search first. */
export const DEFAULT_CITIES = [
  { name: 'Manila', admin1: 'Metro Manila', country: 'Philippines', latitude: 14.5995, longitude: 120.9842 },
  { name: 'Tokyo', admin1: '', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
  { name: 'London', admin1: '', country: 'United Kingdom', latitude: 51.5072, longitude: -0.1276 },
  { name: 'New York', admin1: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006 },
  { name: 'Sydney', admin1: 'New South Wales', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
  { name: 'Cairo', admin1: '', country: 'Egypt', latitude: 30.0444, longitude: 31.2357 },
]
