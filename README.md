# Web Designing with Cloud Foundations — All 20 B.Tech Projects

**Author:** [Uttkarsh](https://github.com/Uttkarsh01-ui)  
**Curriculum:** B.Tech 1st Year — Web Designing with Cloud Foundations  
**Core Technologies:** HTML5 • CSS3 • JavaScript • Git & GitHub • Node.js • AWS (S3, EC2, RDS)  

---

## 📖 Course Learning Objectives
- **HTML:** Create semantic, accessible structures for web pages and applications.
- **CSS:** Design attractive, responsive layouts using Flexbox, CSS Grid, and media queries.
- **JavaScript:** Add interactive functionality, DOM manipulation, form validation, dynamic calculations, and asynchronous API calls.
- **Git & GitHub:** Version control, branching, committing, and public portfolio documentation.
- **Amazon S3:** Host static websites cost-effectively and store cloud documents.
- **Amazon EC2:** Launch Linux virtual machines, configure SSH, and set up Nginx/Apache web servers.
- **Amazon RDS:** Connect relational databases (MySQL) to backend APIs.
- **Full-Stack Integration:** Build end-to-end applications connecting Frontend + Backend API + Database + Cloud Storage.

---

## 🗂️ Summary Table — All 20 Projects

| No. | Project Folder | Project Name | Core Technologies | AWS Service(s) | Level |
|:---:|:---|:---|:---|:---|:---|
| **01** | `project-01-personal-portfolio` | Personal Portfolio Website | HTML, CSS, JS | Amazon S3 | Beginner |
| **02** | `project-02-college-department` | College Department Website | HTML, CSS, JS | Amazon S3 | Beginner |
| **03** | `project-03-student-registration-form` | Student Registration Form | HTML, CSS, JS | Amazon S3 / EC2 | Beginner |
| **04** | `project-04-online-quiz-application` | Online Quiz Application | HTML, CSS, JS | Amazon S3 | Beginner |
| **05** | `project-05-expense-calculator` | Student Expense Calculator | HTML, CSS, JS | Amazon S3 / RDS | Beginner |
| **06** | `project-06-weather-information-website` | Weather Information Website | HTML, CSS, JS, Open-Meteo API | Amazon S3 | Beginner-Intermediate |
| **07** | `project-07-food-ordering-website` | Food Ordering Website | HTML, CSS, JS | Amazon S3 / EC2 | Intermediate |
| **08** | `project-08-online-bookstore-website` | Online Bookstore Website | HTML, CSS, JS | Amazon S3 / EC2 | Intermediate |
| **09** | `project-09-college-event-management` | College Event Management | HTML, CSS, JS | Amazon S3 / EC2 | Intermediate |
| **10** | `project-10-digital-library-website` | Digital Library Website | HTML, CSS, JS | Amazon S3 | Intermediate |
| **11** | `project-11-aws-s3-static-website` | Static Website Hosting on S3 | HTML, CSS, JS, S3 Policy | Amazon S3 | AWS Beginner |
| **12** | `project-12-aws-ec2-web-hosting` | EC2 Web Hosting (Linux/Nginx) | Linux, Nginx, HTML, CSS | Amazon EC2 | AWS Beginner |
| **13** | `project-13-aws-college-notice-board` | College Notice Board Using S3 | HTML, CSS, JS | Amazon S3 | AWS Beginner |
| **14** | `project-14-aws-ec2-student-feedback` | Student Feedback System | HTML, CSS, JS, Node.js | Amazon EC2 & RDS | Intermediate |
| **15** | `project-15-aws-student-attendance-system` | Student Attendance System | HTML, CSS, JS, Node.js | Amazon EC2 & RDS | Intermediate |
| **16** | `project-16-aws-student-management-system` | Student Management System (CRUD) | HTML, CSS, JS, Node.js, Express | Amazon EC2 & RDS MySQL | Intermediate |
| **17** | `project-17-aws-online-examination-system` | Online Examination System | HTML, CSS, JS, Node.js | Amazon EC2 & RDS | Intermediate-Advanced |
| **18** | `project-18-aws-online-shopping-website` | Online Shopping Website | HTML, CSS, JS, Node.js | Amazon EC2 & RDS | Intermediate-Advanced |
| **19** | `project-19-aws-food-ordering-system` | Online Food Ordering & Tracking | HTML, CSS, JS, Node.js | Amazon EC2 & RDS | Intermediate-Advanced |
| **20** | `project-20-aws-student-project-submission-portal` | Cloud Project Submission Portal | HTML, CSS, JS, Node.js, S3, RDS | Amazon EC2, S3 & RDS | Advanced |

---

## 📁 Repository Structure

```text
web-designing-cloud-foundations/
├── index.html                                        # Central Project Showcase Dashboard
├── README.md                                         # Course & Repository Documentation
├── .gitignore
├── project-01-personal-portfolio/                    # Project 1: Personal Portfolio
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
├── project-02-college-department/                    # Project 2: College Department
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
├── ... (Projects 03 to 13)
├── project-14-aws-ec2-student-feedback/              # Full-Stack Projects with Node.js & DB
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── server.js
│   ├── package.json
│   ├── database/schema.sql
│   └── README.md
├── ... (Projects 15 to 19)
└── project-20-aws-student-project-submission-portal/ # Full-Stack Cloud Integrated Portal
    ├── index.html
    ├── style.css
    ├── script.js
    ├── server.js
    ├── package.json
    ├── database/schema.sql
    └── README.md
```

---

## 🚀 How to Run Locally

### Static Frontend Projects (Projects 01 to 13)
1. Clone this repository:
   ```bash
   git clone https://github.com/Uttkarsh01-ui/web-designing-cloud-foundations.git
   ```
2. Navigate into any project folder, for example:
   ```bash
   cd web-designing-cloud-foundations/project-01-personal-portfolio
   ```
3. Open `index.html` directly in your browser, or open the root `index.html` to explore the interactive showcase portal.

### Full-Stack Projects with Node.js & Express (Projects 14 to 20)
1. Open the project directory in your terminal:
   ```bash
   cd project-16-aws-student-management-system
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Run database schema on MySQL:
   ```sql
   mysql -u root -p < database/schema.sql
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```
5. Open `index.html` in your browser.

---

## ☁️ AWS Cloud Deployment Summary

### 1. Amazon S3 Static Hosting
- **Applicable Projects:** 01 to 13.
- **Method:**
  1. Create an S3 Bucket with public access enabled.
  2. In bucket Properties, enable **Static website hosting** and configure `index.html`.
  3. Attach `s3:GetObject` public read policy.
  4. Upload HTML, CSS, and JS files.

### 2. Amazon EC2 Web Server Deployment
- **Applicable Projects:** 12, 14 to 20.
- **Method:**
  1. Launch an Ubuntu 22.04 LTS instance (`t2.micro`).
  2. Configure Security Group with Port 22 (SSH) and Port 80 (HTTP).
  3. Connect via SSH: `ssh -i key.pem ubuntu@<ec2-ip>`.
  4. Install Nginx and Node.js (`sudo apt update && sudo apt install nginx nodejs npm -y`).
  5. Deploy code and manage backend processes using `pm2` or systemd.

### 3. Amazon RDS Database Integration
- **Applicable Projects:** 15 to 20.
- **Method:**
  1. Launch an Amazon RDS MySQL instance in the same VPC as the EC2 instance.
  2. Secure the database using EC2 Security Group references.
  3. Execute `database/schema.sql` to initialize tables.

---

## 🌟 Recommended Five Projects to Post on LinkedIn
As recommended by the B.Tech project guidelines:
1. **Personal Portfolio Website** — Practice frontend design & static hosting on S3.
2. **Online Quiz Application** — Practice JavaScript DOM & logic handling.
3. **Food Ordering Website** — Build interactive cart & order workflows.
4. **AWS S3 Static Website Hosting** — Understand object storage and cloud permissions.
5. **Student Management System using EC2 & RDS** — Combine frontend, Node.js API, and MySQL cloud database.

---

## 👨‍💻 Author
- **GitHub:** [@Uttkarsh01-ui](https://github.com/Uttkarsh01-ui)  
- **Profile:** B.Tech Computer Science & Engineering
