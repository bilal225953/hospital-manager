import express from "express";
import Doctor from "../models/doctor.model.js";

const router = express.Router();

// GET all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST doctor
router.post("/", async (req, res) => {
  try {
    const { name, specialty } = req.body;

    if (!name || !specialty) {
      return res.status(400).json({
        error: "Missing required fields"
      });
    }

    const newDoctor = await Doctor.create({
      name,
      specialty
    });

    res.status(201).json(newDoctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE doctor
router.delete("/:id", async (req, res) => {
  try {
    const deletedDoctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!deletedDoctor) {
      return res.status(404).json({
        error: "Doctor not found"
      });
    }

    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;