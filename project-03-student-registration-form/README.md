# Project 3: Student Registration Form

## Project Title and Objective
- **Title:** Student Registration Form
- **Objective:** Build an online registration portal with client-side JavaScript form validation including regex checks for email, 10-digit mobile number, course dropdown, gender radio options, and matching password verification.

## Technologies and AWS Services
- **Technologies:** HTML5, CSS3, JavaScript
- **AWS Service:** Amazon S3 (Static Hosting); optional EC2 backend
- **Repository:** `student-registration-form`

## Main Features
- Name validation (minimum 3 characters).
- Regex-based email verification.
- Exactly 10-digit phone number check.
- Dropdown select for academic courses.
- Radio buttons for gender selection.
- Password and confirm password matching validation.
- Responsive container styled for mobile and desktop screens.
- Form reset and success banner.

## How to Run Locally
Open `index.html` in any browser.

## Deployment on AWS S3
1. Create bucket `student-registration-form-app`.
2. Disable "Block all public access".
3. Enable Static website hosting.
4. Upload `index.html`, `style.css`, `script.js`.
