const patientModel = require('../models/patientModel');

const getAllPatients = async (req, res) => {
  try {
    const patients = await patientModel.getAllPatients();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await patientModel.getPatientById(id);
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createPatient = async (req, res) => {
  try {
    const { name, email, phone, address, date_of_birth, gender } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone are required' });
    }

    // Check if email already exists
    const existingPatient = await patientModel.getPatientByEmail(email);
    if (existingPatient) {
      return res.status(400).json({ error: 'Patient with this email already exists' });
    }

    // Check if email exists in doctors table
    const doctorModel = require('../models/doctorModel');
    const existingDoctor = await doctorModel.getDoctorByEmail(email);
    if (existingDoctor) {
      return res.status(400).json({ error: 'Email already exists in doctors' });
    }

    const patient = await patientModel.createPatient(name, email, phone, address, date_of_birth, gender);
    res.status(201).json(patient);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};

const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address, date_of_birth, gender } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone are required' });
    }

    // Check if email already exists in another patient
    const existingPatient = await patientModel.getPatientByEmail(email, id);
    if (existingPatient) {
      return res.status(400).json({ error: 'Patient with this email already exists' });
    }

    // Check if email exists in doctors table
    const doctorModel = require('../models/doctorModel');
    const existingDoctor = await doctorModel.getDoctorByEmail(email);
    if (existingDoctor) {
      return res.status(400).json({ error: 'Email already exists in doctors' });
    }

    const patient = await patientModel.updatePatient(id, name, email, phone, address, date_of_birth, gender);
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json(patient);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};

const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await patientModel.deletePatient(id);
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
};

