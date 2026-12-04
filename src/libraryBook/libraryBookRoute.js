
import express from "express";

import {
  addLibraryBook,
  getLibraryBooks
} from "./libraryBookController.js";

const router = express.Router();

router.post("/", addLibraryBook);
router.get("/", getLibraryBooks);

export default router;