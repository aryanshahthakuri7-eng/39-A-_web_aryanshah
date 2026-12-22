import pool from "../config/db.js";

export async function createRecipientsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS recipients (
      id SERIAL PRIMARY KEY,
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(100) NOT NULL,
      relationship VARCHAR(50) NOT NULL,
      occasion VARCHAR(50) NOT NULL,
      budget VARCHAR(50) NOT NULL,
      interest VARCHAR(50) NOT NULL,
      notes TEXT DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function getRecipientsByUser(userId) {
  const result = await pool.query(
    `SELECT id, user_id, name, relationship, occasion, budget, interest, notes, created_at
     FROM recipients
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId],
  );
  return result.rows;
}

export async function getRecipientById(id, userId) {
  const result = await pool.query(
    `SELECT id, user_id, name, relationship, occasion, budget, interest, notes, created_at
     FROM recipients
     WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return result.rows[0];
}

export async function createRecipient(
  userId,
  { name, relationship, occasion, budget, interest, notes = "" },
) {
  const result = await pool.query(
    `INSERT INTO recipients (user_id, name, relationship, occasion, budget, interest, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, user_id, name, relationship, occasion, budget, interest, notes, created_at`,
    [userId, name, relationship, occasion, budget, interest, notes],
  );
  return result.rows[0];
}

export async function updateRecipient(
  id,
  userId,
  { name, relationship, occasion, budget, interest, notes = "" },
) {
  const result = await pool.query(
    `UPDATE recipients
     SET name = $1, relationship = $2, occasion = $3, budget = $4, interest = $5, notes = $6
     WHERE id = $7 AND user_id = $8
     RETURNING id, user_id, name, relationship, occasion, budget, interest, notes, created_at`,
    [name, relationship, occasion, budget, interest, notes, id, userId],
  );
  return result.rows[0];
}

export async function deleteRecipient(id, userId) {
  const result = await pool.query(
    `DELETE FROM recipients
     WHERE id = $1 AND user_id = $2
     RETURNING id, name`,
    [id, userId],
  );
  return result.rows[0];
}
