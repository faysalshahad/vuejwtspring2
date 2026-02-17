<!-- <template>
  <div>
    <h2>Register</h2>

    <input v-model="username" placeholder="Username" />
    <input type="password" v-model="password" placeholder="Password" />

    <select v-model="role">
      <option disabled value="">Select Role</option>
      <option value="USER">USER</option>
      <option value="ADMIN">ADMIN</option>
      <option value="SUPER_ADMIN">SUPER ADMIN</option>
      <option value="GUEST">GUEST</option>
    </select>

    <button @click="registerUser">Register</button>
    <button @click="$router.push('/login')">
        Login
      </button>
  </div>
</template> -->

<!-- <script>

import api from "../api/axios";

export default {
  data() {
    return {
      username: "",
      password: "",
      role: "USER"
    };
  },
  methods: {
    async registerUser() {
      try {
        await api.post("/auth/register", {
          username: this.username,
          password: this.password,
          role: this.role
        });

        alert("Registration successful!");
        this.$router.push("/login");
      } catch (err) {
        alert("Registration failed");
      }
    }
  }
};
</script> -->

<template>
  <div class="container">
    <h2>Register</h2>

    <div v-if="message" class="success">{{ message }}</div>
    <div v-if="error" class="error">{{ error }}</div>

    <form @submit.prevent="register">
      <input v-model="username" placeholder="Username" required />
      <input type="password" v-model="password" placeholder="Password" required />

      <select v-model="role" required>
        <option disabled value="">Select Role</option>
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
        <option value="SUPER_ADMIN">SUPER ADMIN</option>
        <option value="GUEST">GUEST</option>
      </select>

      <button type="submit">Register</button>
    </form>

    <router-link to="/login">Back to login</router-link>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from "../api/axios"

const router = useRouter()
const username = ref('')
const password = ref('')
const role = ref('USER')

const registerUser = async () => {
  try {
    await api.post('/auth/register', {
      username: username.value,
      password: password.value,
      role: role.value
    })
    
    alert('Registration successful!')
    router.push('/login')
  } catch (err) {
    alert('Registration failed: ' + (err.response?.data?.message || err.message))
  }
}
</script>