import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createCategoriesTable } from "../models/categoryModel.js";
import { createOccasionsTable } from "../models/occasionModel.js";
import { createGiftsTable } from "../models/giftModel.js";
import {
  createCollectionsTable,
  createCollectionGiftsTable,
} from "../models/collectionModel.js";
import { seedGiftGenieCatalog, ensureSeedUsers } from "../utils/seedCatalog.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createCategoriesTable();
  await createOccasionsTable();
  await createGiftsTable();
  await createCollectionsTable();
  await createCollectionGiftsTable();
  await seedGiftGenieCatalog();
  await ensureSeedUsers();
}
