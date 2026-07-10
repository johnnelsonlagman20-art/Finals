<template>
  <v-container fluid class="pa-4 pa-md-6" style="max-width: 900px;">
    <v-btn variant="text" prepend-icon="mdi-arrow-left" class="mb-3" @click="$router.back()">
      Back
    </v-btn>

    <v-row v-if="loading">
      <v-col cols="12" class="text-center py-12">
        <v-progress-circular indeterminate color="primary" size="48" />
        <div class="mt-3 text-grey">Loading forecast...</div>
      </v-col>
    </v-row>

    <v-row v-else-if="error">
      <v-col cols="12">
        <v-alert type="error" variant="tonal" rounded="lg">{{ error }}</v-alert>
      </v-col>
    </v-row>

    <template v-else-if="weather">
      <v-row>
        <v-col cols="12">
          <CurrentWeather
            :location="location"
            :current="weather.current"
            :saved="saved"
            @toggle-save="toggleSave"
          />
        </v-col>
      </v-row>

      <v-row class="mt-1">
        <v-col cols="12">
          <HourlyForecast :hourly="weather.hourly" />
        </v-col>
      </v-row>

      <v-row class="mt-1 mb-6">
        <v-col cols="12">
          <DailyForecast :daily="weather.daily" />
        </v-col>
      </v-row>
    </template>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

definePageMeta({ layout: 'default' })

const route = useRoute()

const location = computed(() => ({
  name: route.query.name || 'Unknown',
  admin1: route.query.admin1 || '',
  country: route.query.country || '',
  latitude: Number(route.query.lat),
  longitude: Number(route.query.lon),
}))

const weather = ref(null)
const loading = ref(true)
const error = ref('')
const saved = ref(false)

async function load() {
  loading.value = true
  error.value = ''
  try {
    weather.value = await fetchWeather(location.value.latitude, location.value.longitude)
    saved.value = isFavorite(location.value.latitude, location.value.longitude)
  } catch {
    error.value = 'Could not load weather for this location.'
  } finally {
    loading.value = false
  }
}

function toggleSave() {
  if (saved.value) {
    removeFavorite(`${location.value.latitude.toFixed(2)}_${location.value.longitude.toFixed(2)}`)
  } else {
    addFavorite(location.value)
  }
  saved.value = !saved.value
}

onMounted(load)
</script>
