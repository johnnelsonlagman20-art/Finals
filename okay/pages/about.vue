<template>
  <v-container fluid class="pa-4 pa-md-6" style="max-width: 800px;">
    <v-row>
      <v-col cols="12">
        <v-card rounded="xl" elevation="3" class="pa-6">
          <div class="text-center mb-4">
            <v-icon color="primary" size="56">mdi-weather-partly-cloudy</v-icon>
            <h1 class="text-h4 font-weight-bold mt-2">Weatherly</h1>
            <p class="text-grey">A weather forecast web application</p>
          </div>

          <v-divider class="mb-4" />

          <h2 class="text-h6 font-weight-bold mb-2">Project Info</h2>
          <p class="mb-4">
            Weatherly lets you search any city worldwide, view current conditions,
            hourly and 7-day forecasts, and save favorite locations with personal notes.
            Built with <strong>Nuxt 4</strong> and <strong>Vuetify</strong> for the
            Final Examination project.
          </p>

          <h2 class="text-h6 font-weight-bold mb-2">Group Members</h2>
          <v-list density="compact">
            <v-list-item prepend-icon="mdi-account">John Nelson Lagman</v-list-item>
            <v-list-item prepend-icon="mdi-account">Missy Madla</v-list-item>
            <v-list-item prepend-icon="mdi-account">Adonis Dizon</v-list-item>
          </v-list>

          <h2 class="text-h6 font-weight-bold mt-4 mb-2">API Used</h2>
          <p>
            Weather and geocoding data provided by
            <a href="https://open-meteo.com" target="_blank">Open-Meteo</a>,
            a free, open-source weather API that requires no API key.
          </p>

          
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
definePageMeta({ layout: 'default' })
</script>
