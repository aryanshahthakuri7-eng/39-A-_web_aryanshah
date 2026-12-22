import { api } from "./client";

export function fetchGifts(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) query.set(k, v);
  });
  const qs = query.toString();
  return api(`/gifts${qs ? `?${qs}` : ""}`);
}

export function fetchGiftById(id, prefs = {}) {
  const query = new URLSearchParams();
  Object.entries(prefs).forEach(([k, v]) => {
    if (v) query.set(k, v);
  });
  const qs = query.toString();
  return api(`/gifts/${id}${qs ? `?${qs}` : ""}`);
}

export function recommendGifts(prefs) {
  return api("/gifts/recommend", { method: "POST", body: prefs });
}

export function compareGifts(ids) {
  return api(`/gifts/compare?ids=${ids.join(",")}`);
}

export function createGift(payload) {
  return api("/gifts", { method: "POST", body: payload });
}

export function updateGift(id, payload) {
  return api(`/gifts/${id}`, { method: "PUT", body: payload });
}

export function uploadGiftImage(id, formData) {
  return api(`/gifts/${id}/image`, { method: "PUT", body: formData });
}

export function deleteGift(id) {
  return api(`/gifts/${id}`, { method: "DELETE" });
}

export function fetchCategories() {
  return api("/categories");
}

export function createCategory(name) {
  return api("/categories", { method: "POST", body: { name } });
}

export function updateCategory(id, name) {
  return api(`/categories/${id}`, { method: "PUT", body: { name } });
}

export function deleteCategory(id) {
  return api(`/categories/${id}`, { method: "DELETE" });
}

export function fetchOccasions() {
  return api("/occasions");
}

export function createOccasion(name) {
  return api("/occasions", { method: "POST", body: { name } });
}

export function updateOccasion(id, name) {
  return api(`/occasions/${id}`, { method: "PUT", body: { name } });
}

export function deleteOccasion(id) {
  return api(`/occasions/${id}`, { method: "DELETE" });
}

export function fetchAdminDashboard() {
  return api("/admin/dashboard");
}
