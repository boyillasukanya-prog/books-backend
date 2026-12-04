
import db from "../db.js";

export const createLibraryBook = async (
  book_id,
  total_quantity,
  available_quantity
) => {
  const [result] = await db.query(
    `INSERT INTO library_books
     (book_id, total_quantity, available_quantity)
     VALUES (?, ?, ?)`,
    [book_id, total_quantity, available_quantity]
  );

  return result;
};

export const getLibraryBooks = async () => {
  const [rows] = await db.query(`
    SELECT
      lb.library_book_id,
      b.book_id,
      b.book_name,
      s.subject_name,
      lb.total_quantity,
      lb.available_quantity
    FROM library_books lb
    JOIN books b
      ON lb.book_id = b.book_id
    JOIN subjects s
      ON b.subject_id = s.subject_id
  `);

  return rows;
};