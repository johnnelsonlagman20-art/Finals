<template>
  <v-container fluid class="pa-4 pa-md-6">
    <v-row class="mb-2">
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold">Favorites</h1>
        <p class="text-grey">
          Save locations and attach personal notes. Since the weather API is read-only,
          favorites (Create, Read, Update, Delete) are managed locally in your browser.
        </p>
      </v-col>
    </v-row>

    <!-- Create -->
    <v-row class="mb-2">
      <v-col cols="12" md="6">
        <CitySearch @select="handleCreate" />
      </v-col>
    </v-row>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="2500">
      {{ snackbar.text }}
    </v-snackbar>

    <!-- Read -->
    <v-row v-if="favorites.length === 0">
      <v-col cols="12" class="text-center py-12">
        <v-icon size="64" color="grey-lighten-1">mdi-star-off-outline</v-icon>
        <div class="text-h6 text-grey mt-3">No favorites yet</div>
        <p class="text-grey">Search a city above to add your first favorite.</p>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col v-for="fav in favorites" :key="fav.id" cols="12" sm="6" md="4">
        <v-card rounded="lg" elevation="3" class="pa-4 h-100 d-flex flex-column justify-space-between">
          <div>
            <div class="d-flex justify-space-between align-start">
              <div>
                <div class="text-subtitle-1 font-weight-bold">{{ fav.name }}</div>
                <div class="text-caption text-grey">
                  {{ [fav.admin1, fav.country].filter(Boolean).join(', ') }}
                </div>
              </div>
              <v-icon color="amber">mdi-star</v-icon>
            </div>

            <v-textarea
              :model-value="fav.note"
              label="Note"
              placeholder="e.g. Mom lives here, check before calling"
              variant="outlined"
              density="compact"
              rows="2"
              auto-grow
              class="mt-3"
              hide-details
              @update:model-value="(val) => (draftNotes[fav.id] = val)"
            />
          </div>

          <div class="d-flex justify-space-between align-center mt-3">
            <v-btn
              size="small"
              variant="tonal"
              color="primary"
              prepend-icon="mdi-information-outline"
              @click="viewDetails(fav)"
            >
              Details
            </v-btn>
            <div>
              <v-btn
                size="small"
                variant="tonal"
                color="success"
                icon="mdi-content-save"
                class="mr-2"
                :disabled="draftNotes[fav.id] === undefined || draftNotes[fav.id] === fav.note"
                @click="handleUpdate(fav)"
              />
              <v-btn
                size="small"
                variant="tonal"
                color="error"
                icon="mdi-delete"
                @click="confirmDelete(fav)"
              />
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Delete confirmation -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card rounded="lg">
        <v-card-title>Remove favorite?</v-card-title>
        <v-card-text>
          Remove <strong>{{ toDelete?.name }}</strong> from your favorites? This can't be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="error" variant="flat" @click="handleDelete">Remove</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

definePageMeta({ layout: 'default' })

const favorites = ref([])
const draftNotes = reactive({})
const deleteDialog = ref(false)
const toDelete = ref(null)
const snackbar = reactive({ show: false, text: '', color: 'success' })

function notify(text, color = 'success') {
  snackbar.text = text
  snackbar.color = color
  snackbar.show = true
}

function refresh() {
  favorites.value = getFavorites()
}

// CREATE
function handleCreate(location) {
  const before = favorites.value.length
  addFavorite(location)
  refresh()
  if (favorites.value.length === before) {
    notify(`${location.name} is already in your favorites.`, 'info')
  } else {
    notify(`${location.name} added to favorites.`)
  }
}

// UPDATE
function handleUpdate(fav) {
  updateFavoriteNote(fav.id, draftNotes[fav.id])
  refresh()
  notify('Note updated.')
}

// DELETE
function confirmDelete(fav) {
  toDelete.value = fav
  deleteDialog.value = true
}
function handleDelete() {
  removeFavorite(toDelete.value.id)
  refresh()
  notify(`${toDelete.value.name} removed.`, 'warning')
  deleteDialog.value = false
}

function viewDetails(fav) {
  navigateTo({
    path: '/weather/details',
    query: {
      name: fav.name,
      admin1: fav.admin1,
      country: fav.country,
      lat: fav.latitude,
      lon: fav.longitude,
    },
  })
}

onMounted(refresh)
</script>
