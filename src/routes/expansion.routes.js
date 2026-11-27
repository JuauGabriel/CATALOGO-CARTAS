import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { expansionSchema, updateExpansionSchema } from "../validators/validators.js";

import {
  getExpansions,
  createExpansion,
  getExpansionById,
  updateExpansion,
  deleteExpansion
} from "../controllers/expansion.controller.js";

const router = Router();

router.post("/", validate(expansionSchema), createExpansion);
router.put("/:id", validate(updateExpansionSchema), updateExpansion);

router.get("/", getExpansions);
router.get("/:id", getExpansionById);
router.delete("/:id", deleteExpansion);

export default router;
