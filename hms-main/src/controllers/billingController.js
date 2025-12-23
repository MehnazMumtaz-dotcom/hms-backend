const billingModel = require('../models/billingModel');

const getAllBills = async (req, res) => {
  try {
    const bills = await billingModel.getAllBills();
    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getBillById = async (req, res) => {
  try {
    const { id } = req.params;
    const bill = await billingModel.getBillById(id);
    
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    res.json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createBill = async (req, res) => {
  try {
    const { patient_id, appointment_id, amount, status } = req.body;

    if (!patient_id || !amount) {
      return res.status(400).json({ error: 'Patient ID and amount are required' });
    }

    const bill = await billingModel.createBill(patient_id, appointment_id, amount, status);
    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateBill = async (req, res) => {
  try {
    const { id } = req.params;
    const { patient_id, appointment_id, amount, status } = req.body;

    if (!patient_id || !amount) {
      return res.status(400).json({ error: 'Patient ID and amount are required' });
    }

    const bill = await billingModel.updateBill(id, patient_id, appointment_id, amount, status);
    
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    res.json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteBill = async (req, res) => {
  try {
    const { id } = req.params;
    const bill = await billingModel.deleteBill(id);
    
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    res.json({ message: 'Bill deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllBills,
  getBillById,
  createBill,
  updateBill,
  deleteBill
};

