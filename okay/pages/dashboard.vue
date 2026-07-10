<template>
  <v-container fluid class="pa-4 pa-md-6">
    <v-row class="mb-2">
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold">Dashboard</h1>
        <p class="text-grey">Welcome back! Here's your weather overview.</p>
      </v-col>
    </v-row>

    <!-- Summary cards -->
    <v-row>
      <v-col cols="12" sm="6" md="3">
        <v-card elevation="3" rounded="lg" class="pa-4">
          <div class="d-flex justify-space-between align-center">
            <div>
              <div class="text-grey text-caption">Favorites Saved</div>
              <div class="text-h4 font-weight-bold mt-1">{{ favorites.length }}</div>
            </div>
            <v-icon color="amber" size="40">mdi-star</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card elevation="3" rounded="lg" class="pa-4">
          <div class="d-flex justify-space-between align-center">
            <div>
              <div class="text-grey text-caption">Current Temp</div>
              <div class="text-h4 font-weight-bold mt-1">
                <template v-if="featured">{{ Math.round(featured.current.temperature_2m) }}°</template>
                <template v-else>—</template>
              </div>
            </div>
            <v-icon color="primary" size="40">mdi-thermometer</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card elevation="3" rounded="lg" class="pa-4">
          <div class="d-flex justify-space-between align-center">
            <div>
              <div class="text-grey text-caption">Humidity</div>
              <div class="text-h4 font-weight-bold mt-1">
                <template v-if="featured">{{ featured.current.relative_humidity_2m }}%</template>
                <template v-else>—</template>
              </div>
            </div>
            <v-icon color="blue" size="40">mdi-water-percent</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card elevation="3" rounded="lg" class="pa-4">
          <div class="d-flex justify-space-between align-center">
            <div>
              <div class="text-grey text-caption">Wind Speed</div>
              <div class="text-h4 font-weight-bold mt-1">
                <template v-if="featured">{{ Math.round(featured.current.wind_speed_10m) }}</template>
                <template v-else>—</template>
                <span class="text-caption"> km/h</span>
              </div>
            </div>
            <v-icon color="green" size="40">mdi-weather-windy</v-icon>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Main content -->
    <v-row class="mt-2">
      <v-col cols="12" md="7">
        <v-card rounded="lg" elevation="3" class="pa-4" style="min-height: 260px;">
          <div class="text-subtitle-1 font-weight-bold mb-3">
            <v-icon size="20" class="mr-1">mdi-map-marker</v-icon>
            Featured Location — {{ featuredLocation.name }}
          </div>

          <div v-if="loading" class="text-center py-8">
            <v-progress-circular indeterminate color="primary" />
          </div>
          <v-alert v-else-if="error" type="error" variant="tonal">{{ error }}</v-alert>
          <CurrentWeather
            v-else-if="featured"
            :location="featuredLocation"
            :current="featured.current"
            :show-save-button="false"
          />
        </v-card>
      </v-col>

      <v-col cols="12" md="5">
        <v-card rounded="lg" elevation="3" class="pa-4 h-100">
          <div class="text-subtitle-1 font-weight-bold mb-3">
            <v-icon size="20" class="mr-1">mdi-lightning-bolt</v-icon>
            Quick Actions
          </div>

          <div class="d-flex flex-column ga-3">
            <v-btn color="primary" prepend-icon="mdi-format-list-bulleted" block to="/weather" rounded="pill">
              Browse Weather List
            </v-btn>
            <v-btn color="amber-darken-2" prepend-icon="mdi-star" block to="/favorites" rounded="pill">
              Manage Favorites
            </v-btn>
            <v-btn color="secondary" prepend-icon="mdi-information" block to="/about" rounded="pill">
              About This Project
            </v-btn>
          </div>

          <v-divider class="my-4" />

          <div class="text-caption text-grey">
            {{ favorites.length }} favorite location{{ favorites.length === 1 ? '' : 's' }} saved.
            Data refreshes each time you open a page.
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

definePageMeta({ layout: 'default' })

const favorites = ref([])
const featured = ref(null)
const loading = ref(true)
const error = ref('')

// Feature the first favorite if any exist, otherwise a default city.
const featuredLocation = computed(() => {
  if (favorites.value.length > 0) return favorites.value[0]
  return DEFAULT_CITIES[0]
})

async function loadFeatured() {
  loading.value = true
  error.value = ''
  try {
    featured.value = await fetchWeather(featuredLocation.value.latitude, featuredLocation.value.longitude)
  } catch {
    error.value = 'Could not load weather data right now.'
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  favorites.value = getFavorites()
  await loadFeatured()
})
</script>
