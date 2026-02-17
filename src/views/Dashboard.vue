<template>
  <div class="dashboard">
    <h1>Welcome to the Portal</h1>
    <p>Your Role: <strong>{{ userRole }}</strong></p>
    <hr />

    <div class="navigation-actions">
      <button @click="$router.push('/user')" v-if="hasRole('ROLE_USER')">
        Go to User Panel
      </button>

      <button @click="$router.push('/admin')" v-if="hasRole('ROLE_ADMIN')">
        Admin Management
      </button>

      <button @click="$router.push('/super-admin')" v-if="hasRole('ROLE_SUPER_ADMIN')">
        System Settings (Super Admin)
      </button>
    </div>

    <br />
    <button @click="handleLogout" style="color: red;">Logout</button>
  </div>
</template>

<!-- <script>
 
import { getUserRole, logout } from "../auth/auth";

export default {
  data() {
    return {
      userRole: getUserRole()
    };
  },
  methods: {
    hasRole(requiredRole) {
      // Logic to check if user has the right role
      // Note: If your backend returns an array of roles, use: this.userRole.includes(requiredRole)
      return this.userRole === requiredRole;
    },
    handleLogout() {
      logout();
      this.$router.push("/login");
    }
  }
};
</script> -->

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getUserRole, logout } from "../auth/auth"

const router = useRouter()
const userRole = ref(null)

// Get user role when component mounts
onMounted(() => {
  userRole.value = getUserRole()
})

// Check if user has specific role
const hasRole = (requiredRole) => {
  // Logic to check if user has the right role
  // Note: If your backend returns an array of roles, use: userRole.value.includes(requiredRole)
  return userRole.value === requiredRole
}

// Handle logout
const handleLogout = () => {
  logout()
  router.push("/login")
}
</script>

<style scoped>
.navigation-actions button {
  margin: 10px;
  padding: 10px 20px;
  cursor: pointer;
}
</style>