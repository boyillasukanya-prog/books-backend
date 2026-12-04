
import express from "express";

import {
  addoutsideBook,
  fetchoutsideBooks
} from "./outsideBookController.js";

const router = express.Router();

router.post("/", addoutsideBook);
router.get("/", fetchoutsideBooks);

export default router;