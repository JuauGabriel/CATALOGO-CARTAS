
import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { raritySchema, updateRaritySchema } from "../validators/validators.js";
import {
  getRarity,
  createRarity,
  getRarityById,
  updateRarity,
  deleteRarity,
} from "../controllers/rarity.controller.js";

const router = Router();

router.post("/", validate(raritySchema), createRarity);
router.put("/:id", validate(updateRaritySchema), updateRarity);

router.get("/", getRarity);
router.get("/:id", getRarityById);
router.delete("/:id", deleteRarity);

export default router;
