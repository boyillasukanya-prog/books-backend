
import {
  createLibraryBook,
  getLibraryBooks as fetchLibraryBooks
} from "./libraryBookModel.js";

export const addLibraryBook = async (req, res) => {
  try {
    const {
      book_id,
      total_quantity,
      available_quantity
    } = req.body;

    if (
      !book_id ||
      total_quantity === undefined ||
      available_quantity === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const result = await createLibraryBook(
      book_id,
      total_quantity,
      available_quantity
    );

    res.status(201).json({
      success: true,
      message: "Library stock added successfully",
      data: {
        library_book_id: result.insertId,
        book_id,
        total_quantity,
        available_quantity
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getLibraryBooks = async (req, res) => {
  try {
    const data = await fetchLibraryBooks();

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