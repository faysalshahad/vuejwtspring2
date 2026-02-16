<template>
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
</template>

<script>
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
</script>
