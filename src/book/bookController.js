
import {
  createBook as createBookmodel,
  getBooks
} from "./bookModel.js";

export const createBook = async (req, res) => {
  try {
    const { subject_id, book_name } = req.body;

    if (!subject_id || !book_name) {
      return res.status(400).json({
        success: false,
        message: "subject_id and book_name are required"
      });
    }

    const result = await addBook(subject_id, book_name);

    res.status(201).json({
      success: true,
      message: "Book added successfully",
      data: {
        book_id: result.insertId,
        subject_id,
        book_name
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const fetchBooks = async (req, res) => {
  try {
    const data = await getBooks();

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};