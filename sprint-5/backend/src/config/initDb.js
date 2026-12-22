import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createCategoriesTable } from "../models/categoryModel.js";
import { createOccasionsTable } from "../models/occasionModel.js";
import { createGiftsTable } from "../models/giftModel.js";
import {
  createCollectionsTable,
  createCollectionGiftsTable,
} from "../models/collectionModel.js";
import { createRecipientsTable } from "../models/recipientModel.js";
import { seedGiftGenieCatalog } from "../utils/seedCatalog.js";
import { ensureSeedUsers } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createCategoriesTable();
  await createOccasionsTable();
  await createGiftsTable();
  await createCollectionsTable();
  await createCollectionGiftsTable();
  await createRecipientsTable();
  await seedGiftGenieCatalog();
  await ensureSeedUsers();
}
