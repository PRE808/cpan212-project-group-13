
import { Router } from "express";
import {
  getAllGoals,
  getGoalById,
  createGoal,
  updateGoal,
  deleteGoal
} from "../controllers/goalsController.js";

const router = Router();

router.get("/", getAllGoals);
router.get("/:id", getGoalById);
router.post("/", createGoal);
router.patch("/:id", updateGoal);
router.delete("/:id", deleteGoal);

export default router;
