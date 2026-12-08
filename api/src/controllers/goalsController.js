import mongoose from "mongoose";
import Goal from "../models/Goal.js";
import {
  createGoalSchema,
  updateGoalSchema
} from "../validators/goalsValidator.js";

function validateBody(schema, body) {
  const result = schema.safeParse(body);

  if (!result.success) {
    return {
      valid: false,
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message
      }))
    };
  }

  return { valid: true, data: result.data };
}

function formatGoal(goal) {
  const data = goal.toObject ? goal.toObject() : goal;
  return { ...data, id: data._id?.toString() };
}

function isOwnerOrAdmin(goal, user) {
  return (
    String(goal.userId) === user._id.toString() ||
    user.role === "admin"
  );
}

const ownerBooks = {
  path: "books",
  match: (goal) => ({ userId: goal.userId })
};

export async function getAllGoals(req, res, next) {
  try {
    const goals = await Goal.find().populate(ownerBooks);
    res.status(200).json(goals.map(formatGoal));
  } catch (error) {
    next(error);
  }
}

export async function getGoalById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return next({
        status: 404,
        message: "Reading goal not found",
        details: { id: req.params.id }
      });
    }

    const goal = await Goal.findById(req.params.id).populate(ownerBooks);

    if (!goal) {
      return next({
        status: 404,
        message: "Reading goal not found",
        details: { id: req.params.id }
      });
    }

    res.status(200).json(formatGoal(goal));
  } catch (error) {
    next(error);
  }
}

export async function createGoal(req, res, next) {
  try {
    const result = validateBody(createGoalSchema, req.body);

    if (!result.valid) {
      return next({
        status: 400,
        message: "Invalid reading goal data",
        details: result.errors
      });
    }

    const goal = await Goal.create({
      ...result.data,
      userId: req.user._id.toString()
    });

    res.status(201).json(formatGoal(goal));
  } catch (error) {
    next(error);
  }
}

export async function updateGoal(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return next({
        status: 404,
        message: "Reading goal not found",
        details: { id: req.params.id }
      });
    }

    const result = validateBody(updateGoalSchema, req.body);

    if (!result.valid) {
      return next({
        status: 400,
        message: "Invalid reading goal data",
        details: result.errors
      });
    }

    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return next({
        status: 404,
        message: "Reading goal not found",
        details: { id: req.params.id }
      });
    }

    if (!isOwnerOrAdmin(goal, req.user)) {
      return next({
        status: 403,
        message: "You do not have permission to update this goal."
      });
    }

    Object.assign(goal, result.data);
    await goal.save();

    res.status(200).json(formatGoal(goal));
  } catch (error) {
    next(error);
  }
}

export async function deleteGoal(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return next({
        status: 404,
        message: "Reading goal not found",
        details: { id: req.params.id }
      });
    }

    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return next({
        status: 404,
        message: "Reading goal not found",
        details: { id: req.params.id }
      });
    }

    if (!isOwnerOrAdmin(goal, req.user)) {
      return next({
        status: 403,
        message: "You do not have permission to delete this goal."
      });
    }

    await goal.deleteOne();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}
