const pool = require('../config/db');

const getAllBills = async () => {
  const result = await pool.query(
    `SELECT b.*, p.name as patient_name, a.appointment_date 
     FROM billing b 
     LEFT JOIN patients p ON b.patient_id = p.id 
     LEFT JOIN appointments a ON b.appointment_id = a.id 
     ORDER BY b.created_at DESC`
  );
  return result.rows;
};

const getBillById = async (id) => {
  const result = await pool.query(
    `SELECT b.*, p.name as patient_name, a.appointment_date 
     FROM billing b 
     LEFT JOIN patients p ON b.patient_id = p.id 
     LEFT JOIN appointments a ON b.appointment_id = a.id 
     WHERE b.id = $1`,
    [id]
  );
  return result.rows[0];
};

const createBill = async (patient_id, appointment_id, amount, status) => {
  const result = await pool.query(
    'INSERT INTO billing (patient_id, appointment_id, amount, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [patient_id, appointment_id, amount, status]
  );
  return result.rows[0];
};

const updateBill = async (id, patient_id, appointment_id, amount, status) => {
  const result = await pool.query(
    'UPDATE billing SET patient_id = $1, appointment_id = $2, amount = $3, status = $4 WHERE id = $5 RETURNING *',
    [patient_id, appointment_id, amount, status, id]
  );
  return result.rows[0];
};

const deleteBill = async (id) => {
  const result = await pool.query('DELETE FROM billing WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = {
  getAllBills,
  getBillById,
  createBill,
  updateBill,
  deleteBill
};

