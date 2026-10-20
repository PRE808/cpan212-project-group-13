import { randomUUID } from "node:crypto";
import {
  createGoalSchema,
  updateGoalSchema
} from "../validators/goalsValidator.js";

const goals = [
  {
    id: randomUUID(),
    name: "Read more this year",
    targetBooks: 12,
    year: 2026,
    description: "Finish one book each month",
    userId: "demo-user"
  },
  {
    id: randomUUID(),
    name: "Summer reading",
    targetBooks: 5,
    year: 2026,
    description: "Read five books over the summer",
    userId: "demo-user"
  }
];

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

export function getAllGoals(req, res) {
  res.status(200).json(goals);
}

export function getGoalById(req, res, next) {
  const goal = goals.find((item) => item.id === req.params.id);

  if (!goal) {
    return next({
      status: 404,
      message: "Reading goal not found",
      details: { id: req.params.id }
    });
  }

  res.status(200).json(goal);
}

export function createGoal(req, res, next) {
  const result = validateBody(createGoalSchema, req.body);

  if (!result.valid) {
    return next({
      status: 400,
      message: "Invalid reading goal data",
      details: result.errors
    });
  }

  const goal = {
    id: randomUUID(),
    ...result.data
  };

  goals.push(goal);
  res.status(201).json(goal);
}

export function updateGoal(req, res, next) {
  const goal = goals.find((item) => item.id === req.params.id);

  if (!goal) {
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

  Object.assign(goal, result.data);
  res.status(200).json(goal);
}

export function deleteGoal(req, res, next) {
  const index = goals.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return next({
      status: 404,
      message: "Reading goal not found",
      details: { id: req.params.id }
    });
  }

  goals.splice(index, 1);
  res.status(204).end();
}
