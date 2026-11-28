# Project 11: Static Website Hosting on Amazon S3

## Project Title and Objective
- **Title:** Static Website Hosting on Amazon S3
- **Objective:** Deploy a client-side static web application on AWS S3, configure public read access policies, and test the public website hosting endpoint.

## Technologies and AWS Services
- **Technologies:** HTML5, CSS3, JavaScript, Git, AWS S3
- **AWS Service:** Amazon S3 Static Website Hosting
- **Repository:** `aws-s3-static-website`

## Main Features
- Informative guide outlining core AWS S3 static hosting concepts.
- Step-by-step architecture instructions.
- Interactive deployment checklist with dynamic state calculation.
- Ready-to-use S3 bucket policy template (`bucket-policy.json`).

## How to Deploy on Amazon S3
1. Create a bucket in AWS S3 (e.g. `uttkarsh-s3-static-web`).
2. Uncheck **Block all public access**.
3. In **Properties**, enable **Static website hosting** and specify `index.html`.
4. In **Permissions**, paste `bucket-policy.json` (replacing `YOUR_BUCKET_NAME` with your bucket).
5. Upload `index.html`, `style.css`, and `script.js`.
6. Open the endpoint URL provided in bucket properties.
