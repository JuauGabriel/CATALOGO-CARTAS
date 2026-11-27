import { Router } from "express";
import { validate } from "../middleware/validate.js";
import {
  collectionItemSchema,
  updateCollectionItemSchema
} from "../validators/validators.js";

import {
  getCollectionItems,
  addCollectionItem,
  updateCollectionItem,
  deleteCollectionItem
} from "../controllers/collectionItem.controller.js";

const router = Router();

router.post("/", validate(collectionItemSchema), addCollectionItem);
router.put("/:id", validate(updateCollectionItemSchema), updateCollectionItem);

router.get("/:collectionId", getCollectionItems);
router.delete("/:id", deleteCollectionItem);

export default router;