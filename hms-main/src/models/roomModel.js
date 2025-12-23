const pool = require('../config/db');

const getAllRooms = async () => {
  const result = await pool.query('SELECT * FROM rooms ORDER BY room_number');
  return result.rows;
};

const getRoomById = async (id) => {
  const result = await pool.query('SELECT * FROM rooms WHERE id = $1', [id]);
  return result.rows[0];
};

const createRoom = async (room_number, room_type, status, floor) => {
  const result = await pool.query(
    'INSERT INTO rooms (room_number, room_type, status, floor) VALUES ($1, $2, $3, $4) RETURNING *',
    [room_number, room_type, status, floor]
  );
  return result.rows[0];
};

const updateRoom = async (id, room_number, room_type, status, floor) => {
  const result = await pool.query(
    'UPDATE rooms SET room_number = $1, room_type = $2, status = $3, floor = $4 WHERE id = $5 RETURNING *',
    [room_number, room_type, status, floor, id]
  );
  return result.rows[0];
};

const deleteRoom = async (id) => {
  const result = await pool.query('DELETE FROM rooms WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = {
  getAllRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom
};

