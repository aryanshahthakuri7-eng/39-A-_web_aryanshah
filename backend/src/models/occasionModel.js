import pool from "../config/db.js";

export async function createOccasionsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS occasions (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) UNIQUE NOT NULL
    )
  `);
}

export async function getAllOccasions() {
  const result = await pool.query(`
    SELECT o.id, o.name, COUNT(g.id)::int AS gift_count
    FROM occasions o
    LEFT JOIN gifts g ON g.occasion_id = o.id
    GROUP BY o.id
    ORDER BY o.name ASC
  `);
  return result.rows;
}

export async function getOccasionById(id) {
  const result = await pool.query(
    "SELECT id, name FROM occasions WHERE id = $1",
    [id],
  );
  return result.rows[0];
}

export async function createOccasion(name) {
  const result = await pool.query(
    "INSERT INTO occasions (name) VALUES ($1) RETURNING id, name",
    [name],
  );
  return result.rows[0];
}

export async function updateOccasion(id, name) {
  const result = await pool.query(
    "UPDATE occasions SET name = $1 WHERE id = $2 RETURNING id, name",
    [name, id],
  );
  return result.rows[0];
}

export async function deleteOccasion(id) {
  const result = await pool.query(
    "DELETE FROM occasions WHERE id = $1 RETURNING id, name",
    [id],
  );
  return result.rows[0];
}
