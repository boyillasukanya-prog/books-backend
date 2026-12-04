
import db from "../db.js";

export const createBook = async (subject_id, book_name) => {
  const [result] = await db.query(
    `INSERT INTO books (subject_id, book_name)
     VALUES (?, ?)`,
    [subject_id, book_name]
  );

  return result;
};

export const getBooks = async () => {
  const [rows] = await db.query(`
    SELECT
      b.book_id,
      b.book_name,
      s.subject_id,
      s.subject_name
    FROM books b
    JOIN subjects s
      ON b.subject_id = s.subject_id
  `);

  return rows;
};