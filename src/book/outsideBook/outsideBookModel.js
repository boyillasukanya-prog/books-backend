
import db from "../../db.js";

export const createoutsideBook = async (
  book_id,
  quantity
) => {
  const [result] = await db.query(
    `INSERT INTO outside_books
     (book_id, quantity)
     VALUES (?, ?)`,
    [book_id, quantity]
  );

  return result;
};

export const getoutsideBooks = async () => {
  const [rows] = await db.query(`
    SELECT
      ob.outside_book_id,
      b.book_id,
      b.book_name,
      s.subject_name,
      ob.quantity
    FROM outside_books ob
    JOIN books b
      ON ob.book_id = b.book_id
    JOIN subjects s
      ON b.subject_id = s.subject_id
  `);

  return rows;
};