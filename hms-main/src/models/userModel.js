const pool = require('../config/db');

const getAllUsers = async () => {
  const result = await pool.query('SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC');
  return result.rows;
};

const getUserById = async (id) => {
  const result = await pool.query('SELECT id, username, email, role, created_at FROM users WHERE id = $1', [id]);
  return result.rows[0];
};

const createUser = async (username, email, password, role) => {
  const result = await pool.query(
    'INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, username, email, role, created_at',
    [username, email, password, role]
  );
  return result.rows[0];
};

const updateUser = async (id, username, email, role) => {
  const result = await pool.query(
    'UPDATE users SET username = $1, email = $2, role = $3 WHERE id = $4 RETURNING id, username, email, role, created_at',
    [username, email, role, id]
  );
  return result.rows[0];
};

const deleteUser = async (id) => {
  const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};

