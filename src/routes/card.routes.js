
import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { cardSchema, updateCardSchema } from "../validators/validators.js";
import {
  getCards,
  createCard,
  getCardById,
  updateCard,
  deleteCard
} from "../controllers/card.controller.js";

const router = Router();

router.post("/", validate(cardSchema), createCard);
router.put("/:id", validate(updateCardSchema), updateCard);

router.get("/", getCards);
router.get("/:id", getCardById);
router.delete("/:id", deleteCard);

export default router;
