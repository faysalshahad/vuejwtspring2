<!-- <template>
  <div>
    <h2>Login</h2>
    <input v-model="username" placeholder="Username" />
    <input type="password" v-model="password" placeholder="Password" />
    <button @click="loginUser">Login</button>
      <button @click="$router.push('/register')">
        Register
      </button>
  </div>
</template> -->

<!-- <script>
import { login } from "../auth/auth";

export default {
  data() {
    return { username: "", password: "" };
  },
  methods: {
    async loginUser() {
      try {
        await login(this.username, this.password);
        this.$router.push("/dashboard");
      } catch {
        alert("Login failed");
      }
    }
  }
};
</script> -->

<template>
  <div class="container">
    <h2>Login</h2>

    <div v-if="error" class="error">{{ error }}</div>

    <form @submit.prevent="loginUser">
      <input v-model="username" placeholder="Username" required />
      <input type="password" v-model="password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form>

    <router-link to="/register">Create account</router-link>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../auth/auth'

const router = useRouter()
const username = ref('')
const password = ref('')

const loginUser = async () => {
  try {
    await login(username.value, password.value)
    router.push('/dashboard')
  } catch {
    alert('Login failed')
  }
}
</script>

<style scoped>
</style>
