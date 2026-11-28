-- MySQL RDS Food Ordering Schema
CREATE DATABASE IF NOT EXISTS food_ordering_db;
USE food_ordering_db;

CREATE TABLE IF NOT EXISTS orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    room_number VARCHAR(50) NOT NULL,
    phone_number VARCHAR(15) NOT NULL,
    total_amount DECIMAL(8, 2) NOT NULL,
    order_status VARCHAR(30) DEFAULT 'Preparing',
    order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
