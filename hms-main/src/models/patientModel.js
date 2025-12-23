const pool = require('../config/db');

const getAllPatients = async () => {
  const result = await pool.query('SELECT * FROM patients ORDER BY created_at DESC');
  return result.rows;
};

const getPatientById = async (id) => {
  const result = await pool.query('SELECT * FROM patients WHERE id = $1', [id]);
  return result.rows[0];
};

const getPatientByEmail = async (email, excludeId = null) => {
  let query = 'SELECT * FROM patients WHERE email = $1';
  const params = [email];
  
  if (excludeId) {
    query += ' AND id != $2';
    params.push(excludeId);
  }
  
  const result = await pool.query(query, params);
  return result.rows[0];
};

const createPatient = async (name, email, phone, address, date_of_birth, gender) => {
  const result = await pool.query(
    'INSERT INTO patients (name, email, phone, address, date_of_birth, gender) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [name, email, phone, address, date_of_birth, gender]
  );
  return result.rows[0];
};

const updatePatient = async (id, name, email, phone, address, date_of_birth, gender) => {
  const result = await pool.query(
    'UPDATE patients SET name = $1, email = $2, phone = $3, address = $4, date_of_birth = $5, gender = $6 WHERE id = $7 RETURNING *',
    [name, email, phone, address, date_of_birth, gender, id]
  );
  return result.rows[0];
};

const deletePatient = async (id) => {
  const result = await pool.query('DELETE FROM patients WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = {
  getAllPatients,
  getPatientById,
  getPatientByEmail,
  createPatient,
  updatePatient,
  deletePatient
};

