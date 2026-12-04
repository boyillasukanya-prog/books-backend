
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import subjectRoute from "./subject/subjectRoute.js";
import bookRoute from "./book/bookRoute.js";
import libraryBookRoute from "./libraryBook/libraryBookRoute.js";
import outsideBookRoute from "./book/outsideBook/outsideBookRoute.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Library server is running"
  });
});

app.use("/subjects", subjectRoute);
app.use("/books", bookRoute);
app.use("/library-books", libraryBookRoute);
app.use("/outside-books", outsideBookRoute);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

theproject