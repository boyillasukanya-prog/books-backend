
import {
  createSubject,
  fetchSubjects
} from "./subjectmodel.js";

export const addSubject = async (req, res) => {
  try {
    const { subject_name } = req.body;

    if (!subject_name) {
      return res.status(400).json({
        success: false,
        message: "Subject name is required"
      });
    }

    const result = await createSubject(subject_name);

    res.status(201).json({
      success: true,
      message: "Subject added successfully",
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getSubjects = async (req, res) => {
  try {
    const subjects= await fetchSubjects();

    res.status(200).json({
      success: true,
      data: subjects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};