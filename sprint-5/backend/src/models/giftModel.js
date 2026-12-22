import pool from "../config/db.js";

export async function createGiftsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS gifts (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      description TEXT NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      image VARCHAR(255) NOT NULL DEFAULT 'gifts/default_gift.jpg',
      category_id INT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
      occasion_id INT NOT NULL REFERENCES occasions(id) ON DELETE CASCADE,
      recipient VARCHAR(50) NOT NULL,
      interest VARCHAR(50) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

const GIFT_SELECT = `
  SELECT g.id, g.name, g.description, g.price::float AS price, g.image,
         g.category_id, c.name AS category_name,
         g.occasion_id, o.name AS occasion_name,
         g.recipient, g.interest, g.created_at
  FROM gifts g
  JOIN categories c ON g.category_id = c.id
  JOIN occasions o ON g.occasion_id = o.id
`;

export async function getAllGifts(filters = {}) {
  const conditions = [];
  const params = [];

  if (filters.search) {
    params.push(`%${filters.search.trim()}%`);
    conditions.push(`(g.name ILIKE $${params.length} OR g.description ILIKE $${params.length})`);
  }
  if (filters.category) {
    if (/^\d+$/.test(String(filters.category))) {
      params.push(Number(filters.category));
      conditions.push(`g.category_id = $${params.length}`);
    } else {
      params.push(filters.category.trim());
      conditions.push(`LOWER(c.name) = LOWER($${params.length})`);
    }
  }
  if (filters.occasion) {
    if (/^\d+$/.test(String(filters.occasion))) {
      params.push(Number(filters.occasion));
      conditions.push(`g.occasion_id = $${params.length}`);
    } else {
      params.push(filters.occasion.trim());
      conditions.push(`LOWER(o.name) = LOWER($${params.length})`);
    }
  }
  if (filters.recipient) {
    params.push(filters.recipient.trim());
    conditions.push(`LOWER(g.recipient) = LOWER($${params.length})`);
  }
  if (filters.interest) {
    params.push(filters.interest.trim());
    conditions.push(`LOWER(g.interest) = LOWER($${params.length})`);
  }
  if (filters.budget) {
    const b = String(filters.budget).toLowerCase();
    if (b === "under_1000" || b === "under rs. 1,000") {
      conditions.push("g.price < 1000");
    } else if (b === "1000_3000" || b === "rs. 1,000–3,000" || b === "rs. 1,000-3,000") {
      conditions.push("g.price >= 1000 AND g.price <= 3000");
    } else if (b === "3000_5000" || b === "rs. 3,000–5,000" || b === "rs. 3,000-5,000") {
      conditions.push("g.price > 3000 AND g.price <= 5000");
    } else if (b === "above_5000" || b === "rs. 5,000+") {
      conditions.push("g.price > 5000");
    }
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(`${GIFT_SELECT} ${whereClause} ORDER BY g.id DESC`, params);
  return result.rows;
}

export async function getGiftById(id) {
  const result = await pool.query(`${GIFT_SELECT} WHERE g.id = $1`, [id]);
  return result.rows[0];
}

export async function getGiftsByIds(ids) {
  if (!ids.length) return [];
  const result = await pool.query(
    `${GIFT_SELECT} WHERE g.id = ANY($1::int[]) ORDER BY g.id ASC`,
    [ids],
  );
  return result.rows;
}

export async function createGift({
  name,
  description,
  price,
  image = "gifts/default_gift.jpg",
  categoryId,
  occasionId,
  recipient,
  interest,
}) {
  const result = await pool.query(
    `INSERT INTO gifts (name, description, price, image, category_id, occasion_id, recipient, interest)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [name, description, price, image, categoryId, occasionId, recipient, interest],
  );
  return getGiftById(result.rows[0].id);
}

export async function updateGift(
  id,
  { name, description, price, image, categoryId, occasionId, recipient, interest },
) {
  const result = await pool.query(
    `UPDATE gifts
     SET name = $1, description = $2, price = $3, image = COALESCE($4, image),
         category_id = $5, occasion_id = $6, recipient = $7, interest = $8
     WHERE id = $9
     RETURNING id`,
    [name, description, price, image ?? null, categoryId, occasionId, recipient, interest, id],
  );
  if (!result.rows[0]) return null;
  return getGiftById(id);
}

export async function setGiftImage(id, imagePath) {
  const result = await pool.query(
    "UPDATE gifts SET image = $1 WHERE id = $2 RETURNING id",
    [imagePath, id],
  );
  if (!result.rows[0]) return null;
  return getGiftById(id);
}

export async function deleteGift(id) {
  const result = await pool.query(
    "DELETE FROM gifts WHERE id = $1 RETURNING id, name, image",
    [id],
  );
  return result.rows[0];
}
