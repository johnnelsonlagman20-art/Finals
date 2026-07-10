<template>
  <v-container fluid class="pa-4 pa-md-6">
    <v-row class="mb-2">
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold">Weather List</h1>
        <p class="text-grey">Browse current conditions for popular cities, or search to add your own.</p>
      </v-col>
    </v-row>

    <v-row class="mb-2">
      <v-col cols="12" md="6">
        <CitySearch @select="addCity" />
      </v-col>
      <v-col cols="6" md="3">
        <v-text-field
          v-model="filterText"
          label="Filter by name"
          prepend-inner-icon="mdi-filter-variant"
          variant="outlined"
          density="comfortable"
          hide-details
          clearable
        />
      </v-col>
      <v-col cols="6" md="3">
        <v-select
          v-model="sortBy"
          :items="sortOptions"
          label="Sort by"
          variant="outlined"
          density="comfortable"
          hide-details
        />
      </v-col>
    </v-row>

    <v-row v-if="loading">
      <v-col cols="12" class="text-center py-12">
        <v-progress-circular indeterminate color="primary" size="48" />
        <div class="mt-3 text-grey">Loading weather data...</div>
      </v-col>
    </v-row>

    <v-row v-else-if="filteredCards.length === 0">
      <v-col cols="12" class="text-center py-12">
        <v-icon size="64" color="grey-lighten-1">mdi-magnify</v-icon>
        <div class="text-h6 text-grey mt-3">No cities match your filter</div>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col
        v-for="item in filteredCards"
        :key="item.location.latitude + ',' + item.location.longitude"
        cols="12"
        sm="6"
        md="4"
      >
        <WeatherListCard
          :item="item"
          @view-details="goToDetails(item.location)"
          @toggle-favorite="toggleFavorite(item)"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

definePageMeta({ layout: 'default' })

const loading = ref(true)
const cards = ref([])
const filterText = ref('')
const sortBy = ref('name-asc')

const sortOptions = [
  { title: 'Name (A–Z)', value: 'name-asc' },
  { title: 'Temperature (High–Low)', value: 'temp-desc' },
  { title: 'Temperature (Low–High)', value: 'temp-asc' },
]

function gradientOrIcon(code, isDay) {
  return weatherCodeInfo(code, isDay).icon
}

async function loadCity(location) {
  try {
    const data = await fetchWeather(location.latitude, location.longitude)
    const info = weatherCodeInfo(data.current.weather_code, data.current.is_day)
    return {
      location,
      temp: data.current.temperature_2m,
      icon: info.icon,
      desc: info.desc,
      favorited: isFavorite(location.latitude, location.longitude),
      error: false,
    }
  } catch {
    return { location, error: true, favorited: isFavorite(location.latitude, location.longitude) }
  }
}

async function loadAll() {
  loading.value = true
  const results = await Promise.all(DEFAULT_CITIES.map(loadCity))
  cards.value = results
  loading.value = false
}

async function addCity(location) {
  // avoid duplicates
  if (cards.value.some((c) => c.location.latitude === location.latitude && c.location.longitude === location.longitude)) {
    return
  }
  loading.value = true
  const card = await loadCity(location)
  cards.value.unshift(card)
  loading.value = false
}

function toggleFavorite(item) {
  if (item.favorited) {
    removeFavorite(`${item.location.latitude.toFixed(2)}_${item.location.longitude.toFixed(2)}`)
  } else {
    addFavorite(item.location)
  }
  item.favorited = !item.favorited
}

function goToDetails(location) {
  navigateTo({
    path: '/weather/details',
    query: {
      name: location.name,
      admin1: location.admin1 || '',
      country: location.country || '',
      lat: location.latitude,
      lon: location.longitude,
    },
  })
}

const filteredCards = computed(() => {
  let list = cards.value.filter((c) =>
    c.location.name.toLowerCase().includes(filterText.value?.toLowerCase() || '')
  )
  if (sortBy.value === 'name-asc') {
    list = [...list].sort((a, b) => a.location.name.localeCompare(b.location.name))
  } else if (sortBy.value === 'temp-desc') {
    list = [...list].sort((a, b) => (b.temp ?? -Infinity) - (a.temp ?? -Infinity))
  } else if (sortBy.value === 'temp-asc') {
    list = [...list].sort((a, b) => (a.temp ?? Infinity) - (b.temp ?? Infinity))
  }
  return list
})

onMounted(loadAll)
</script>
