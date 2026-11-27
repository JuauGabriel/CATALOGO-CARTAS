
import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { collectionSchema, updateCollectionSchema } from "../validators/validators.js";

import {
  getCollection,
  createCollection,
  getCollectionById,
  updateCollection,
  deleteCollection
} from "../controllers/collection.controller.js";

const router = Router();

router.post("/", validate(collectionSchema), createCollection);
router.put("/:id", validate(updateCollectionSchema), updateCollection);

router.get("/", getCollection);
router.get("/:id", getCollectionById);
router.delete("/:id", deleteCollection);

export default router;
