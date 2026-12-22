import { api } from "./client";

export function fetchAdminUsers() {
  return api("/admin/users");
}

export function updateAdminUserRole(id, role) {
  return api(`/admin/users/${id}/role`, { method: "PUT", body: { role } });
}

export function deleteAdminUser(id) {
  return api(`/admin/users/${id}`, { method: "DELETE" });
}
