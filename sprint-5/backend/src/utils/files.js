import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/path.js";

export function uploadPath(relativePath) {
  return path.join(UPLOAD_ROOT, relativePath);
}

export async function removeUpload(relativePath) {
  if (!relativePath) return;
  // Never delete seeded catalog default gift images
  if (relativePath.startsWith("gifts/") && !relativePath.startsWith("gifts/upload-")) {
    return;
  }
  const fullPath = uploadPath(relativePath);
  if (!fullPath.startsWith(UPLOAD_ROOT + path.sep)) return;
  await fs.unlink(fullPath).catch(() => {});
}
