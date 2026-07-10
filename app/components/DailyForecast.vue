<template>
  <v-card rounded="lg" elevation="3" class="pa-4">
    <div class="text-subtitle-1 font-weight-bold mb-2">
      <v-icon size="20" class="mr-1">mdi-calendar-week</v-icon>
      7-Day Forecast
    </div>

    <v-list lines="one">
      <v-list-item v-for="(day, i) in days" :key="day.date">
        <template #prepend>
          <div class="day-label">{{ i === 0 ? 'Today' : formatDay(day.date) }}</div>
        </template>
        <template #append>
          <div class="d-flex align-center" style="min-width: 160px; justify-content: flex-end;">
            <span class="text-caption text-blue mr-3">
              <v-icon size="14">mdi-water</v-icon>{{ day.precipitation_probability_max }}%
            </span>
            <v-icon class="mr-3">{{ weatherCodeInfo(day.weather_code).icon }}</v-icon>
            <span class="text-grey mr-2">{{ Math.round(day.temperature_2m_min) }}°</span>
            <span class="font-weight-bold">{{ Math.round(day.temperature_2m_max) }}°</span>
          </div>
        </template>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  daily: { type: Object, required: true },
})

const days = computed(() => {
  const times = props.daily.time || []
  return times.map((t, i) => ({
    date: t,
    weather_code: props.daily.weather_code[i],
    temperature_2m_max: props.daily.temperature_2m_max[i],
    temperature_2m_min: props.daily.temperature_2m_min[i],
    precipitation_probability_max: props.daily.precipitation_probability_max[i],
  }))
})

function formatDay(iso) {
  return new Date(iso).toLocaleDateString(undefined, { weekday: 'short' })
}
</script>

<style scoped>
.day-label { width: 90px; font-weight: 500; }
</style>
