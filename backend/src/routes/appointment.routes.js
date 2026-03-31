import express from "express";
import Appointment from "../models/appointment.model.js";
import Doctor from "../models/doctor.model.js";
import Patient from "../models/patient.model.js";

const router = express.Router();

// GET all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("doctorId")
      .populate("patientId");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST appointment
router.post("/", async (req, res) => {
  try {
    const { doctorId, patientId, date } = req.body;

    if (!doctorId || !patientId || !date) {
      return res.status(400).json({
        error: "Missing required fields"
      });
    }

    const doctorExists = await Doctor.findById(doctorId);
    const patientExists = await Patient.findById(patientId);

    if (!doctorExists) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    if (!patientExists) {
      return res.status(404).json({ error: "Patient not found" });
    }

    const appointment = await Appointment.create({
      doctorId,
      patientId,
      date
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE appointment
router.delete("/:id", async (req, res) => {
  try {
    const deletedAppointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!deletedAppointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;