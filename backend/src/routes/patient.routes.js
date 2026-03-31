import express from "express";
import Patient from "../models/patient.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

router.post("/", async (req, res) => {
  const { name, age } = req.body;

  const patient = await Patient.create({ name, age });

  res.status(201).json(patient);
});

router.delete("/:id", async (req, res) => {
  await Patient.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;