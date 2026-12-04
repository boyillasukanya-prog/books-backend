
import db from "../db.js";

export const createSubject = async (subject_name) => {
  const [result] = await db.query(
    `INSERT INTO subjects (subject_name)
     VALUES (?)`,
    [subject_name]
  );

  return result;
};

export const fetchSubjects = async () => {
  const [rows] = await db.query(
    `SELECT * FROM subjects`
  );

  return rows;
};