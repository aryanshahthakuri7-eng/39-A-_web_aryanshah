import { api } from "./client";

export function fetchCollections() {
  return api("/collections");
}

export function fetchCollectionById(id) {
  return api(`/collections/${id}`);
}

export function createCollection(payload) {
  return api("/collections", { method: "POST", body: payload });
}

export function updateCollection(id, payload) {
  return api(`/collections/${id}`, { method: "PUT", body: payload });
}

export function deleteCollection(id) {
  return api(`/collections/${id}`, { method: "DELETE" });
}

export function addGiftToCollection(collectionId, giftId) {
  return api(`/collections/${collectionId}/gifts`, {
    method: "POST",
    body: { giftId },
  });
}

export function removeGiftFromCollection(collectionId, giftId) {
  return api(`/collections/${collectionId}/gifts/${giftId}`, {
    method: "DELETE",
  });
}
