import pool from "../config/db.js";

export async function createCategoriesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) UNIQUE NOT NULL
    )
  `);
}

export async function getAllCategories() {
  const result = await pool.query(`
    SELECT c.id, c.name, COUNT(g.id)::int AS gift_count
    FROM categories c
    LEFT JOIN gifts g ON g.category_id = c.id
    GROUP BY c.id
    ORDER BY c.name ASC
  `);
  return result.rows;
}

export async function getCategoryById(id) {
  const result = await pool.query(
    "SELECT id, name FROM categories WHERE id = $1",
    [id],
  );
  return result.rows[0];
}

export async function createCategory(name) {
  const result = await pool.query(
    "INSERT INTO categories (name) VALUES ($1) RETURNING id, name",
    [name],
  );
  return result.rows[0];
}

export async function updateCategory(id, name) {
  const result = await pool.query(
    "UPDATE categories SET name = $1 WHERE id = $2 RETURNING id, name",
    [name, id],
  );
  return result.rows[0];
}

export async function deleteCategory(id) {
  const result = await pool.query(
    "DELETE FROM categories WHERE id = $1 RETURNING id, name",
    [id],
  );
  return result.rows[0];
}
