
import {
  createoutsideBook,
  getoutsideBooks
} from "./outsideBookModel.js";

export const addoutsideBook = async (req, res) => {
  try {
    const { book_id, quantity } = req.body;

    if (!book_id || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: "book_id and quantity are required"
      });
    }

    const result = await createoutsideBook(
      book_id,
      quantity
    );

    res.status(201).json({
      success: true,
      message: "Outside book data added successfully",
      data: {
        outside_book_id: result.insertId,
        book_id,
        quantity
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const fetchoutsideBooks = async (req, res) => {
  try {
    const data = await getoutsideBooks();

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