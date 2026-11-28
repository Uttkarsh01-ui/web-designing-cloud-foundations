# Project 5: Student Expense Calculator

## Project Title and Objective
- **Title:** Expense Calculator
- **Objective:** Build an application for students to record daily living expenses, choose categories, calculate totals, view remaining monthly budget, and delete expense entries.

## Technologies and AWS Services
- **Technologies:** HTML5, CSS3, JavaScript (DOM manipulation, Arrays, Calculations)
- **AWS Service:** Amazon S3 (Static Hosting); future EC2 and RDS storage
- **Repository:** `student-expense-calculator`

## Main Features
- Dynamic budget setting and balance calculation with deficit warning colors.
- Expense input fields with title, amount, and categorized dropdown.
- Real-time tabular rendering with delete button for individual items.
- Clean and responsive student-focused user interface.

## How to Run Locally
Open `index.html` in your web browser.

## Deployment on Amazon S3
1. Create bucket: `student-expense-calc-s3`.
2. Configure static website hosting for `index.html`.
3. Apply public read policy and upload files.
