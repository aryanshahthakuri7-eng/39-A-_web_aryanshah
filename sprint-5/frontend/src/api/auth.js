import { api } from "./client";

export function registerUser(formData) {
  return api("/auth/register", { method: "POST", body: formData });
}

export function loginUser(credentials) {
  return api("/auth/login", { method: "POST", body: credentials });
}

export function logoutUser() {
  return api("/auth/logout", { method: "POST" });
}

export function getCurrentUser() {
  return api("/auth/me");
}

export function changeUserPassword(payload) {
  return api("/auth/change-password", { method: "PUT", body: payload });
}
