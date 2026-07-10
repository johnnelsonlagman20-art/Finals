<template>
  <v-card rounded="xl" elevation="4" class="pa-6 current-card" :class="gradientClass">
    <div class="d-flex justify-space-between align-start flex-wrap">
      <div>
        <div class="text-h5 font-weight-bold text-white">
          {{ location.name }}<span v-if="location.admin1">, {{ location.admin1 }}</span>
        </div>
        <div class="text-subtitle-2 text-white text-opacity-80">
          {{ location.country }}
        </div>
        <div class="text-body-2 text-white mt-1">{{ formattedDate }}</div>
      </div>

      <v-btn
        v-if="showSaveButton"
        :icon="saved ? 'mdi-star' : 'mdi-star-outline'"
        variant="text"
        color="white"
        @click="$emit('toggle-save')"
      />
    </div>

    <div class="d-flex align-center justify-space-between mt-4 flex-wrap">
      <div class="d-flex align-center">
        <v-icon color="white" size="72">{{ info.icon }}</v-icon>
        <div class="ml-3">
          <div class="text-h2 font-weight-bold text-white">
            {{ Math.round(current.temperature_2m) }}°
          </div>
          <div class="text-subtitle-1 text-white">{{ info.desc }}</div>
        </div>
      </div>

      <div class="text-white text-right mt-4 mt-sm-0">
        <div>Feels like {{ Math.round(current.apparent_temperature) }}°</div>
        <div><v-icon size="16" color="white">mdi-water-percent</v-icon> {{ current.relative_humidity_2m }}%</div>
        <div><v-icon size="16" color="white">mdi-weather-windy</v-icon> {{ Math.round(current.wind_speed_10m) }} km/h</div>
      </div>
    </div>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  location: { type: Object, required: true },
  current: { type: Object, required: true },
  saved: { type: Boolean, default: false },
  showSaveButton: { type: Boolean, default: true },
})
defineEmits(['toggle-save'])

const info = computed(() => weatherCodeInfo(props.current.weather_code, props.current.is_day))

const formattedDate = computed(() =>
  new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
)

const gradientClass = computed(() => {
  if (!props.current.is_day) return 'bg-night'
  const code = props.current.weather_code
  if (code === 0 || code === 1) return 'bg-clear'
  if ([2, 3].includes(code)) return 'bg-cloudy'
  if ([61, 63, 65, 80, 81, 82, 51, 53, 55].includes(code)) return 'bg-rain'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'bg-snow'
  if ([95, 96, 99].includes(code)) return 'bg-storm'
  return 'bg-cloudy'
})
</script>

<style scoped>
.current-card { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
.bg-clear { background: linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%); }
.bg-cloudy { background: linear-gradient(135deg, #757f9a 0%, #d7dde8 100%); }
.bg-rain { background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%); }
.bg-snow { background: linear-gradient(135deg, #83a4d4 0%, #b6fbff 100%); }
.bg-storm { background: linear-gradient(135deg, #232526 0%, #414345 100%); }
.bg-night { background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%); }
</style>
