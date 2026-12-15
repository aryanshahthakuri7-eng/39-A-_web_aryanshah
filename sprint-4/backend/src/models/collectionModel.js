import pool from "../config/db.js";

export async function createCollectionsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS collections (
      id SERIAL PRIMARY KEY,
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(150) NOT NULL,
      description TEXT DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function createCollectionGiftsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS collection_gifts (
      id SERIAL PRIMARY KEY,
      collection_id INT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
      gift_id INT NOT NULL REFERENCES gifts(id) ON DELETE CASCADE,
      added_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (collection_id, gift_id)
    )
  `);
}

export async function getCollectionsByUser(userId) {
  const result = await pool.query(
    `SELECT c.id, c.user_id, c.name, c.description, c.created_at,
            COUNT(cg.gift_id)::int AS gift_count
     FROM collections c
     LEFT JOIN collection_gifts cg ON cg.collection_id = c.id
     WHERE c.user_id = $1
     GROUP BY c.id
     ORDER BY c.created_at DESC`,
    [userId],
  );
  return result.rows;
}

export async function getCollectionById(collectionId, userId) {
  const colRes = await pool.query(
    `SELECT id, user_id, name, description, created_at
     FROM collections
     WHERE id = $1 AND user_id = $2`,
    [collectionId, userId],
  );
  const collection = colRes.rows[0];
  if (!collection) return null;

  const giftsRes = await pool.query(
    `SELECT g.id, g.name, g.description, g.price::float AS price, g.image,
            c.name AS category_name, o.name AS occasion_name,
            g.recipient, g.interest, cg.added_at
     FROM collection_gifts cg
     JOIN gifts g ON cg.gift_id = g.id
     JOIN categories c ON g.category_id = c.id
     JOIN occasions o ON g.occasion_id = o.id
     WHERE cg.collection_id = $1
     ORDER BY cg.added_at DESC`,
    [collectionId],
  );

  return { ...collection, gifts: giftsRes.rows };
}

export async function createCollection(userId, name, description = "") {
  const result = await pool.query(
    `INSERT INTO collections (user_id, name, description)
     VALUES ($1, $2, $3)
     RETURNING id, user_id, name, description, created_at`,
    [userId, name, description],
  );
  return { ...result.rows[0], gift_count: 0 };
}

export async function updateCollection(collectionId, userId, name, description = "") {
  const result = await pool.query(
    `UPDATE collections
     SET name = $1, description = $2
     WHERE id = $3 AND user_id = $4
     RETURNING id, user_id, name, description, created_at`,
    [name, description, collectionId, userId],
  );
  return result.rows[0];
}

export async function deleteCollection(collectionId, userId) {
  const result = await pool.query(
    `DELETE FROM collections
     WHERE id = $1 AND user_id = $2
     RETURNING id, name`,
    [collectionId, userId],
  );
  return result.rows[0];
}

export async function addGiftToCollection(collectionId, giftId) {
  const result = await pool.query(
    `INSERT INTO collection_gifts (collection_id, gift_id)
     VALUES ($1, $2)
     ON CONFLICT (collection_id, gift_id) DO NOTHING
     RETURNING id, collection_id, gift_id, added_at`,
    [collectionId, giftId],
  );
  return result.rows[0];
}

export async function removeGiftFromCollection(collectionId, giftId) {
  const result = await pool.query(
    `DELETE FROM collection_gifts
     WHERE collection_id = $1 AND gift_id = $2
     RETURNING id, collection_id, gift_id`,
    [collectionId, giftId],
  );
  return result.rows[0];
}
