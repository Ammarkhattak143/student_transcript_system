CREATE DATABASE IF NOT EXISTS student_transcript_db;

USE student_transcript_db;

CREATE TABLE students (
    Reg_id VARCHAR(20) PRIMARY KEY,
    First_name VARCHAR(50) NOT NULL,
    Last_name VARCHAR(50) NOT NULL,
    Age VARCHAR(3) NOT NULL
);

CREATE TABLE courses (
    Course_id INT AUTO_INCREMENT PRIMARY KEY,
    Course_name VARCHAR(100) NOT NULL,
    Course_teacher_first_name VARCHAR(50) NOT NULL,
    Course_teacher_last_name VARCHAR(50) NOT NULL
);

CREATE TABLE grades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    Reg_id VARCHAR(20) NOT NULL,
    Course_id INT NOT NULL,
    Semester VARCHAR(50) NOT NULL,
    Grade VARCHAR(5) NOT NULL,

    FOREIGN KEY (Reg_id)
        REFERENCES students(Reg_id)
        ON DELETE CASCADE,

    FOREIGN KEY (Course_id)
        REFERENCES courses(Course_id)
        ON DELETE CASCADE
);