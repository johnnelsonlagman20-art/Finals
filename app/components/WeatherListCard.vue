<template>
  <v-card rounded="lg" elevation="3" class="pa-4 h-100 d-flex flex-column justify-space-between">
    <div>
      <div class="d-flex justify-space-between align-start">
        <div>
          <div class="text-subtitle-1 font-weight-bold">{{ item.location.name }}</div>
          <div class="text-caption text-grey">
            {{ [item.location.admin1, item.location.country].filter(Boolean).join(', ') }}
          </div>
        </div>
        <v-icon size="36" :color="item.error ? 'grey' : 'primary'">
          {{ item.error ? 'mdi-alert-circle-outline' : item.icon }}
        </v-icon>
      </div>

      <div v-if="item.error" class="text-caption text-error mt-3">
        Couldn't load weather.
      </div>
      <div v-else class="mt-3">
        <span class="text-h4 font-weight-bold">{{ Math.round(item.temp) }}°</span>
        <span class="text-caption text-grey ml-2">{{ item.desc }}</span>
      </div>
    </div>

    <div class="d-flex justify-space-between align-center mt-4">
      <v-btn
        size="small"
        variant="tonal"
        color="primary"
        prepend-icon="mdi-information-outline"
        @click="$emit('view-details')"
      >
        Details
      </v-btn>
      <v-btn
        :icon="item.favorited ? 'mdi-star' : 'mdi-star-outline'"
        :color="item.favorited ? 'amber' : 'grey'"
        variant="text"
        size="small"
        @click="$emit('toggle-favorite')"
      />
    </div>
  </v-card>
</template>

<script setup>
defineProps({
  item: { type: Object, required: true },
})
defineEmits(['view-details', 'toggle-favorite'])
</script>
