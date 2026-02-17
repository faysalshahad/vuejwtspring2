<template>
  <div class="dashboard">
    <h2>User Dashboard</h2>
    <p>Welcome! You are logged in as:</p>
    <div class="role-badge">ROLE_USER</div>

    <button class="logout" @click="logout">Logout</button>
  </div>
</template>

<script>
export default {
  methods: {
    logout() {
      localStorage.clear();
      this.$router.push("/login");
    }
  }
};
</script>
