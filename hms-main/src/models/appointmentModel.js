const pool = require('../config/db');

const getAllAppointments = async () => {
  const result = await pool.query(
    `SELECT a.*, p.name as patient_name, d.name as doctor_name 
     FROM appointments a 
     LEFT JOIN patients p ON a.patient_id = p.id 
     LEFT JOIN doctors d ON a.doctor_id = d.id 
     ORDER BY a.appointment_date DESC`
  );
  return result.rows;
};

const getAppointmentById = async (id) => {
  const result = await pool.query(
    `SELECT a.*, p.name as patient_name, d.name as doctor_name 
     FROM appointments a 
     LEFT JOIN patients p ON a.patient_id = p.id 
     LEFT JOIN doctors d ON a.doctor_id = d.id 
     WHERE a.id = $1`,
    [id]
  );
  return result.rows[0];
};

const createAppointment = async (patient_id, doctor_id, appointment_date, appointment_time, status, notes) => {
  const result = await pool.query(
    'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, notes) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [patient_id, doctor_id, appointment_date, appointment_time, status, notes]
  );
  return result.rows[0];
};

const updateAppointment = async (id, patient_id, doctor_id, appointment_date, appointment_time, status, notes) => {
  const result = await pool.query(
    'UPDATE appointments SET patient_id = $1, doctor_id = $2, appointment_date = $3, appointment_time = $4, status = $5, notes = $6 WHERE id = $7 RETURNING *',
    [patient_id, doctor_id, appointment_date, appointment_time, status, notes, id]
  );
  return result.rows[0];
};

const deleteAppointment = async (id) => {
  const result = await pool.query('DELETE FROM appointments WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment
};

