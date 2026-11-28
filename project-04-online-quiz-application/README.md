# Project 4: Online Quiz Application

## Project Title and Objective
- **Title:** Online Quiz Application
- **Objective:** Create an interactive multiple-choice quiz testing students on HTML, CSS, JavaScript, and AWS Cloud Foundations with score calculation, navigation, and restart capability.

## Technologies and AWS Services
- **Technologies:** HTML5, CSS3, JavaScript (DOM, Arrays, State Handling)
- **AWS Service:** Amazon S3 (Static Hosting)
- **Repository:** `online-quiz-application`

## Main Features
- Question bank stored in an array of objects.
- Previous and Next buttons with boundary check disabling.
- Dynamic selection highlighting and persistence across question navigation.
- Final score calculation and performance feedback based on score.
- Restart button to retake the quiz without page reload.

## How to Run Locally
Open `index.html` in Chrome, Firefox, or Edge.

## Deployment on Amazon S3
1. Bucket creation: `online-quiz-app-s3`.
2. Enable public read access and static website hosting.
3. Upload `index.html`, `style.css`, and `script.js`.
