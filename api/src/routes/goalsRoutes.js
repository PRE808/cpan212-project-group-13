import { Router } from "express";
import {
  getAllGoals,
  getGoalById,
  createGoal,
  updateGoal,
  deleteGoal
} from "../controllers/goalsController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

// Read routes
router.get("/", getAllGoals);
router.get("/:id", getGoalById);

// Protected CRUD routes
router.post("/", requireAuth, createGoal);
router.patch("/:id", requireAuth, updateGoal);
router.delete("/:id", requireAuth, deleteGoal);

export default router;
