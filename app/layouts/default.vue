<template>
  <v-app>
    <v-app-bar color="primary" elevation="2">
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-app-bar-title class="d-flex align-center">
        <v-icon class="mr-2">mdi-weather-partly-cloudy</v-icon>
        Weatherly
      </v-app-bar-title>
      <v-spacer />
      <v-btn icon="mdi-logout" variant="text" @click="handleLogout" />
    </v-app-bar>

    <v-navigation-drawer v-model="drawer">
      <v-list nav density="comfortable">
        <v-list-item
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          rounded="lg"
        />
      </v-list>

      <template #append>
        <v-divider class="mb-2" />
        <v-list-item
          prepend-icon="mdi-logout"
          title="Logout"
          rounded="lg"
          @click="handleLogout"
        />
      </template>
    </v-navigation-drawer>

    <v-main style="background: #f4f6f8; min-height: 100vh;">
      <slot />
    </v-main>

    <v-footer color="primary" class="text-center d-flex flex-column py-3" app>
      <div class="text-caption text-white">
        Weatherly &copy; {{ year }} — Weather data provided by
        <a href="https://open-meteo.com" target="_blank" class="text-white">Open-Meteo</a>
      </div>
    </v-footer>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'

const drawer = ref(true)
const year = new Date().getFullYear()

const navItems = [
  { title: 'Dashboard', to: '/dashboard', icon: 'mdi-view-dashboard' },
  { title: 'Weather List', to: '/weather', icon: 'mdi-format-list-bulleted' },
  { title: 'Favorites', to: '/favorites', icon: 'mdi-star' },
  { title: 'About', to: '/about', icon: 'mdi-information' },
]

const { logout } = useAuth()
function handleLogout() {
  logout()
}
</script>
