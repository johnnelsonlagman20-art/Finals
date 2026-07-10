<template>
  <v-card rounded="lg" elevation="3" class="pa-4">
    <div class="text-subtitle-1 font-weight-bold mb-3">
      <v-icon size="20" class="mr-1">mdi-clock-outline</v-icon>
      Next 24 Hours
    </div>

    <div class="hourly-scroll">
      <div v-for="hour in next24" :key="hour.time" class="hour-item text-center">
        <div class="text-caption text-grey">{{ formatHour(hour.time) }}</div>
        <v-icon class="my-1">{{ weatherCodeInfo(hour.weather_code).icon }}</v-icon>
        <div class="font-weight-bold">{{ Math.round(hour.temperature_2m) }}°</div>
        <div class="text-caption text-blue">
          <v-icon size="12">mdi-water</v-icon>{{ hour.precipitation_probability }}%
        </div>
      </div>
    </div>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  hourly: { type: Object, required: true },
})

const next24 = computed(() => {
  const now = new Date()
  const times = props.hourly.time || []
  const startIdx = times.findIndex((t) => new Date(t) >= now)
  const from = startIdx === -1 ? 0 : startIdx
  const slice = []
  for (let i = from; i < Math.min(from + 24, times.length); i++) {
    slice.push({
      time: times[i],
      temperature_2m: props.hourly.temperature_2m[i],
      weather_code: props.hourly.weather_code[i],
      precipitation_probability: props.hourly.precipitation_probability[i],
    })
  }
  return slice
})

function formatHour(iso) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric' })
}
</script>

<style scoped>
.hourly-scroll { display: flex; gap: 20px; overflow-x: auto; padding-bottom: 8px; }
.hour-item { min-width: 56px; flex-shrink: 0; }
</style>
