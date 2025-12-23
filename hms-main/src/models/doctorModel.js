const pool = require('../config/db');

const getAllDoctors = async () => {
  const result = await pool.query('SELECT * FROM doctors ORDER BY created_at DESC');
  return result.rows;
};

const getDoctorById = async (id) => {
  const result = await pool.query('SELECT * FROM doctors WHERE id = $1', [id]);
  return result.rows[0];
};

const getDoctorByEmail = async (email, excludeId = null) => {
  let query = 'SELECT * FROM doctors WHERE email = $1';
  const params = [email];
  
  if (excludeId) {
    query += ' AND id != $2';
    params.push(excludeId);
  }
  
  const result = await pool.query(query, params);
  return result.rows[0];
};

const createDoctor = async (name, email, phone, specialization, department) => {
  const result = await pool.query(
    'INSERT INTO doctors (name, email, phone, specialization, department) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [name, email, phone, specialization, department]
  );
  return result.rows[0];
};

const updateDoctor = async (id, name, email, phone, specialization, department) => {
  const result = await pool.query(
    'UPDATE doctors SET name = $1, email = $2, phone = $3, specialization = $4, department = $5 WHERE id = $6 RETURNING *',
    [name, email, phone, specialization, department, id]
  );
  return result.rows[0];
};

const deleteDoctor = async (id) => {
  const result = await pool.query('DELETE FROM doctors WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  getDoctorByEmail,
  createDoctor,
  updateDoctor,
  deleteDoctor
};

