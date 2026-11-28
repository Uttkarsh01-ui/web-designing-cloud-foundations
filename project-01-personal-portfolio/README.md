# Project 1: Personal Portfolio Website

## Project Title and Objective
- **Title:** Personal Portfolio Website
- **Objective:** Build an introductory website showcasing the student's background, education, technical skills, projects, and a validated contact form.

## Technologies and AWS Services
- **Technologies:** HTML5, CSS3, JavaScript
- **AWS Service:** Amazon S3 (Static Website Hosting)
- **Repository:** `personal-portfolio-website`

## Main Features
- Header navigation with smooth section scrolling.
- Hero intro section with call to action buttons.
- About me summary and technical skills categorized in cards.
- Academic timeline covering 12th grade and B.Tech CSE 1st year.
- Coursework project highlights.
- Contact form with JavaScript client-side validations for empty fields, email format, and message length.

## How to Run Locally
1. Download or clone this folder.
2. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

## AWS Deployment (Amazon S3)
1. Log in to AWS Management Console and open **Amazon S3**.
2. Click **Create bucket** -> Name: `uttkarsh-portfolio-website`.
3. Uncheck **Block all public access** and acknowledge the warning.
4. Go to **Properties** -> **Static website hosting** -> Click **Edit** -> Choose **Enable**.
5. Set **Index document** to `index.html`. Save changes.
6. In **Permissions** -> **Bucket policy**, paste the following:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```
7. Upload `index.html`, `style.css`, and `script.js`.
8. Copy the Bucket Website Endpoint URL and test it.

## Limitations and Future Improvements
- Messages currently show a client-side confirmation.
- In future, link the contact form to AWS Lambda and SES (Simple Email Service) to forward emails to an inbox.
