// routes/residencyRoute.js
import express from 'express';
import { createResidency, getAllResidencies, getResidency, updateResidency, deleteResidency } from '../controllers/residencyController.js';
import jwtCheck from '../config/auth0Config.js';
import { checkAdmin } from '../middleware/adminCheck.js';

const router = express.Router();

// Protected routes - only admins can create, update, delete
router.post("/create", jwtCheck, checkAdmin, createResidency);
router.put("/update/:id", jwtCheck, checkAdmin, updateResidency);
router.delete("/delete/:id", jwtCheck, checkAdmin, deleteResidency);

// Public routes - anyone can view residencies
router.get("/allresd", getAllResidencies);
router.get("/:id", getResidency);

export { router as residencyRoute };