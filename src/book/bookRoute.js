
import express from "express";

import {
  createBook,
  fetchBooks
} from "./bookController.js";

const router = express.Router();

router.post("/", createBook);
router.get("/", fetchBooks);

export default router;