import api from "../api/axios";

export async function login(username, password) {
  const response = await api.post("/auth/login", {
    username,
    password
  });

  localStorage.setItem("token", response.data);
}

export function logout() {
  localStorage.removeItem("token");
}

export function isAuthenticated() {
  return !!localStorage.getItem("token");
}

export function getUserRole() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  const payload = JSON.parse(atob(token.split(".")[1]));
  return payload.roles; // "ROLE_USER"
}
