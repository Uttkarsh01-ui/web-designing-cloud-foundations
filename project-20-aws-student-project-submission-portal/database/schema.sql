-- MySQL RDS Project Submission Schema
CREATE DATABASE IF NOT EXISTS project_portal_db;
USE project_portal_db;

CREATE TABLE IF NOT EXISTS submissions (
    submission_id INT AUTO_INCREMENT PRIMARY KEY,
    student_roll VARCHAR(50) NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    project_title VARCHAR(150) NOT NULL,
    github_url VARCHAR(255) NOT NULL,
    s3_file_key VARCHAR(255) DEFAULT NULL,
    faculty_feedback TEXT DEFAULT NULL,
    assigned_marks INT DEFAULT NULL,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
