const express = require("express");
const cors = require("cors");
const path = require("path");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));
app.post("/api/students/add", (req, res) => {
  const {
    Reg_id,
    First_name,
    Last_name,
    Age
  } = req.body;

  const sql = `
    INSERT INTO students
    (Reg_id, First_name, Last_name, Age)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [Reg_id, First_name, Last_name, Age],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Error adding student",
          error: err
        });
      }

      res.json({
        message: "Student added successfully"
      });
    }
  );
});
app.post("/api/courses/add", (req, res) => {
  const {
    Course_name,
    Course_teacher_first_name,
    Course_teacher_last_name
  } = req.body;

  const sql = `
    INSERT INTO courses
    (Course_name, Course_teacher_first_name, Course_teacher_last_name)
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [
      Course_name,
      Course_teacher_first_name,
      Course_teacher_last_name
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Error adding course",
          error: err
        });
      }

      res.json({
        message: "Course added successfully"
      });
    }
  );
});
app.post("/api/grades/add", (req, res) => {
  const {
    Reg_id,
    Course_id,
    Semester,
    Grade
  } = req.body;

  const sql = `
    INSERT INTO grades
    (Reg_id, Course_id, Semester, Grade)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [Reg_id, Course_id, Semester, Grade],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Error adding grade",
          error: err
        });
      }

      res.json({
        message: "Grade added successfully"
      });
    }
  );
});
app.get(
  "/api/grades/transcript/:regId/:semester",
  (req, res) => {

    const {
      regId,
      semester
    } = req.params;

    const sql = `
      SELECT
        students.Reg_id,
        students.First_name,
        students.Last_name,
        courses.Course_name,
        courses.Course_teacher_first_name,
        courses.Course_teacher_last_name,
        grades.Semester,
        grades.Grade

      FROM grades

      JOIN students
        ON grades.Reg_id = students.Reg_id

      JOIN courses
        ON grades.Course_id = courses.Course_id

      WHERE grades.Reg_id = ?
      AND grades.Semester = ?
    `;

    db.query(
      sql,
      [regId, semester],
      (err, results) => {

        if (err) {
          return res.status(500).json({
            message: "Error fetching transcript",
            error: err
          });
        }

        res.json(results);
      }
    );
  }
);
const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running at http://localhost:${PORT}`
  );
});