import { api } from "./client";

export function fetchRecipients() {
  return api("/recipients");
}

export function createRecipient(payload) {
  return api("/recipients", { method: "POST", body: payload });
}

export function updateRecipient(id, payload) {
  return api(`/recipients/${id}`, { method: "PUT", body: payload });
}

export function deleteRecipient(id) {
  return api(`/recipients/${id}`, { method: "DELETE" });
}
