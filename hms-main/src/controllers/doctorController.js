const doctorModel = require('../models/doctorModel');

const getAllDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.getAllDoctors();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await doctorModel.getDoctorById(id);
    
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createDoctor = async (req, res) => {
  try {
    const { name, email, phone, specialization, department } = req.body;

    if (!name || !email || !phone || !specialization) {
      return res.status(400).json({ error: 'Name, email, phone, and specialization are required' });
    }

    // Check if email already exists
    const existingDoctor = await doctorModel.getDoctorByEmail(email);
    if (existingDoctor) {
      return res.status(400).json({ error: 'Doctor with this email already exists' });
    }

    // Check if email exists in patients table
    const patientModel = require('../models/patientModel');
    const existingPatient = await patientModel.getPatientByEmail(email);
    if (existingPatient) {
      return res.status(400).json({ error: 'Email already exists in patients' });
    }

    const doctor = await doctorModel.createDoctor(name, email, phone, specialization, department);
    res.status(201).json(doctor);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};

const updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, specialization, department } = req.body;

    if (!name || !email || !phone || !specialization) {
      return res.status(400).json({ error: 'Name, email, phone, and specialization are required' });
    }

    // Check if email already exists in another doctor
    const existingDoctor = await doctorModel.getDoctorByEmail(email, id);
    if (existingDoctor) {
      return res.status(400).json({ error: 'Doctor with this email already exists' });
    }

    // Check if email exists in patients table
    const patientModel = require('../models/patientModel');
    const existingPatient = await patientModel.getPatientByEmail(email);
    if (existingPatient) {
      return res.status(400).json({ error: 'Email already exists in patients' });
    }

    const doctor = await doctorModel.updateDoctor(id, name, email, phone, specialization, department);
    
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    
    res.json(doctor);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};

const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await doctorModel.deleteDoctor(id);
    
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    
    res.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor
};

