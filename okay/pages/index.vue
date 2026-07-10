<template>
  <v-container class="fill-height" fluid>
    <v-row justify="center" align="center" class="fill-height">
      <v-col cols="11" sm="7" md="4">
        <v-card rounded="xl" elevation="8" class="pa-6">
          <div class="text-center mb-4">
            <v-icon color="primary" size="48">mdi-weather-partly-cloudy</v-icon>
            <h1 class="text-h5 font-weight-bold mt-2">Weatherly</h1>
            <p class="text-grey">Sign in to view your weather dashboard</p>
          </div>

          <v-form ref="formRef" @submit.prevent="handleLogin">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              density="comfortable"
              :error-messages="emailError"
              class="mb-2"
            />
            <v-text-field
              v-model="password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              variant="outlined"
              density="comfortable"
              :error-messages="passwordError"
              @click:append-inner="showPassword = !showPassword"
            />

            <v-alert
              v-if="loginError"
              type="error"
              variant="tonal"
              density="compact"
              class="mt-2"
            >
              {{ loginError }}
            </v-alert>

            <v-btn
              type="submit"
              color="primary"
              block
              size="large"
              rounded="pill"
              class="mt-4"
              :loading="submitting"
            >
              Login
            </v-btn>

          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

definePageMeta({ layout: 'auth' })

const email = ref('')
const password = ref('')
const emailError = ref('')
const passwordError = ref('')
const loginError = ref('')
const submitting = ref(false)
const showPassword = ref(false)

const { login } = useAuth()

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

async function handleLogin() {
  emailError.value = ''
  passwordError.value = ''
  loginError.value = ''

  if (!email.value) {
    emailError.value = 'Email is required.'
  } else if (!validEmail(email.value)) {
    emailError.value = 'Enter a valid email address.'
  }

  if (!password.value) {
    passwordError.value = 'Password is required.'
  } else if (password.value.length < 6) {
    passwordError.value = 'Password must be at least 6 characters.'
  }

  if (emailError.value || passwordError.value) return

  submitting.value = true
  const result = login(email.value, password.value)
  submitting.value = false

  if (result.success) {
    await navigateTo('/dashboard')
  } else {
    loginError.value = result.message
  }
}
</script>
