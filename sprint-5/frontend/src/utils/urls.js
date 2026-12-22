const UPLOADS_BASE =
  import.meta.env.VITE_UPLOADS_URL || "http://localhost:8000/uploads/";

export function uploadUrl(relativePath) {
  if (!relativePath) return "/gifts/default_gift.jpg";
  if (relativePath.startsWith("http") || relativePath.startsWith("/")) {
    return relativePath;
  }
  const normalized = relativePath.startsWith("uploads/")
    ? relativePath.slice("uploads/".length)
    : relativePath;
  return `${UPLOADS_BASE}${normalized}`;
}

export function giftImageUrl(imagePath) {
  if (!imagePath) return "/gifts/default_gift.jpg";
  if (imagePath.startsWith("gifts/upload-")) {
    return uploadUrl(imagePath);
  }
  if (imagePath.startsWith("gifts/")) {
    return `/${imagePath}`;
  }
  return `/gifts/${imagePath}`;
}
