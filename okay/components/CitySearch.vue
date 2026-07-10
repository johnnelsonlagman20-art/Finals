<template>
  <v-autocomplete
    v-model="selected"
    v-model:search="query"
    :items="results"
    :loading="loading"
    item-title="label"
    item-value="key"
    return-object
    variant="solo"
    rounded="pill"
    density="comfortable"
    prepend-inner-icon="mdi-magnify"
    placeholder="Search for a city..."
    no-filter
    hide-details
    clearable
    @update:model-value="onSelect"
  >
    <template #item="{ props, item }">
      <v-list-item
        v-bind="props"
        :title="item.raw.name"
        :subtitle="item.raw.subtitle"
      />
    </template>
  </v-autocomplete>
</template>

<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['select'])

const query = ref('')
const results = ref([])
const selected = ref(null)
const loading = ref(false)
let debounceTimer = null

watch(query, (val) => {
  clearTimeout(debounceTimer)
  if (!val || val.length < 2) {
    results.value = []
    return
  }
  debounceTimer = setTimeout(async () => {
    loading.value = true
    try {
      const cities = await searchCities(val)
      results.value = cities.map((c) => ({
        key: `${c.latitude},${c.longitude}`,
        name: c.name,
        subtitle: [c.admin1, c.country].filter(Boolean).join(', '),
        label: `${c.name}${c.admin1 ? ', ' + c.admin1 : ''}, ${c.country || ''}`,
        latitude: c.latitude,
        longitude: c.longitude,
        country: c.country,
        admin1: c.admin1,
      }))
    } catch {
      results.value = []
    } finally {
      loading.value = false
    }
  }, 350)
})

function onSelect(item) {
  if (!item) return
  emit('select', {
    name: item.name,
    admin1: item.admin1,
    country: item.country,
    latitude: item.latitude,
    longitude: item.longitude,
  })
  selected.value = null
  query.value = ''
  results.value = []
}
</script>
