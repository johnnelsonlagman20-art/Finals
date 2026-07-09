<template>
  <div class="login-container">
    <div class="login-card">
      <h2>Login</h2>

      <form @submit.prevent="login">
        <div class="form-group">
          <label>Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="Enter your email"
          />
          <small v-if="emailError" class="error">{{ emailError }}</small>
        </div>

        <div class="form-group">
          <label>Password</label>
          <input
            v-model="password"
            type="password"
            placeholder="Enter your password"
          />
          <small v-if="passwordError" class="error">{{ passwordError }}</small>
        </div>

        <p v-if="loginError" class="error">{{ loginError }}</p>

        <button type="submit">Login</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");

const emailError = ref("");
const passwordError = ref("");
const loginError = ref("");

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

const login = async () => {
  emailError.value = "";
  passwordError.value = "";
  loginError.value = "";

  // Validation
  if (!email.value) {
    emailError.value = "Email is required.";
  }

  if (!password.value) {
    passwordError.value = "Password is required.";
  }

  if (emailError.value || passwordError.value) return;

  // Check credentials
  if (
    email.value === ADMIN_EMAIL &&
    password.value === ADMIN_PASSWORD
  ) {
    await navigateTo("/dashboard");
  } else {
    loginError.value = "Invalid email or password.";
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f5f5f5;
}

.login-card {
  width: 350px;
  padding: 24px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,.1);
}

.form-group {
  margin-bottom: 16px;
}

label {
  display: block;
  margin-bottom: 6px;
}

input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  width: 100%;
  padding: 10px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}

.error {
  color: red;
  font-size: 14px;
}
</style>