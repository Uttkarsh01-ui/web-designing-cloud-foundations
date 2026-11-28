# Project 14: Student Feedback System Using EC2

## Project Title and Objective
- **Title:** Student Feedback System Using EC2
- **Objective:** Collect anonymous or named student feedback for courses, teachers, and labs using an interactive frontend connected to a Node.js Express backend deployed on an AWS EC2 instance.

## Technologies and AWS Services
- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL / RDS (`schema.sql`)
- **AWS Service:** Amazon EC2 (hosts Node.js backend) & Amazon RDS
- **Repository:** `aws-ec2-student-feedback`

## Main Features
- Subject selection dropdown and 1 to 5 star rating radio buttons.
- Client validation and interactive recent feedback stream.
- RESTful API endpoints (`GET /api/feedback`, `POST /api/feedback`).
- Database schema ready for AWS RDS MySQL integration.

## How to Run Locally
1. Navigate to the project directory:
   ```bash
   cd project-14-aws-ec2-student-feedback
   ```
2. For standalone frontend: open `index.html` in browser.
3. For full-stack Node.js server:
   ```bash
   npm install
   node server.js
   ```
4. Visit `http://localhost:3000`.
