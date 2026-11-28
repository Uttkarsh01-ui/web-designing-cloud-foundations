-- MySQL Database Schema for AWS RDS
CREATE DATABASE IF NOT EXISTS college_feedback_db;
USE college_feedback_db;

CREATE TABLE IF NOT EXISTS student_feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) DEFAULT 'Anonymous',
    subject VARCHAR(150) NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comments TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
