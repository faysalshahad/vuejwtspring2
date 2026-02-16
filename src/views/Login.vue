<template>
  <div>
    <h2>Login</h2>
    <input v-model="username" placeholder="Username" />
    <input type="password" v-model="password" placeholder="Password" />
    <button @click="loginUser">Login</button>
      <button @click="$router.push('/register')">
        Register
      </button>
  </div>
</template>

<script>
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
</script>
