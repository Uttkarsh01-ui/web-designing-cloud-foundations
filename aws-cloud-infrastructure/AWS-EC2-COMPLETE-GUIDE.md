# Complete AWS EC2 Deployment Guide — B.Tech Cloud Foundations

This guide provides step-by-step instructions for deploying web applications and Node.js backends onto Amazon Elastic Compute Cloud (Amazon EC2) as required by the course syllabus.

---

## 1. Understanding Amazon EC2 in Web Development
- **What is EC2?** Amazon Elastic Compute Cloud (EC2) provides resizable, scalable virtual computing capacity (virtual servers called *instances*) in the AWS cloud.
- **Why use EC2 instead of S3?**
  - **Amazon S3** only hosts client-side static assets (HTML, CSS, images, and frontend JavaScript). It cannot execute server-side code or databases.
  - **Amazon EC2** runs a full Linux/Windows operating system where you can run backend runtimes like **Node.js, Express, Python, or Java**, host databases, and run web servers like **Nginx** or **Apache**.

---

## 2. Step-by-Step: Launching an Amazon EC2 Instance

### Step 1: Log in to AWS Console
1. Open the [AWS Management Console](https://console.aws.amazon.com/).
2. In the search bar, type **EC2** and click **EC2**.
3. Choose your preferred region (e.g., `ap-south-1` Mumbai or `us-east-1` N. Virginia).

### Step 2: Click 'Launch Instance'
1. **Name:** `btech-web-cloud-server`
2. **Application and OS Images (AMI):** Select **Ubuntu Server 22.04 LTS (HVM)** (Free tier eligible).
3. **Instance Type:** Select **t2.micro** (1 vCPU, 1 GiB Memory, Free tier eligible).

### Step 3: Configure Key Pair (SSH Access)
1. Click **Create new key pair**.
2. **Key pair name:** `btech-ec2-key`.
3. **Key pair type:** RSA.
4. **Private key file format:** `.pem`.
5. Download and store `btech-ec2-key.pem` safely on your computer.

### Step 4: Configure Network & Security Group (Firewall Rules)
Under **Network settings**, choose **Create security group**:
| Type | Protocol | Port Range | Source | Reason |
|:---|:---|:---|:---|:---|
| **SSH** | TCP | 22 | My IP (or `0.0.0.0/0`) | Secure terminal access |
| **HTTP** | TCP | 80 | Anywhere (`0.0.0.0/0`) | Public web browser access |
| **Custom TCP** | TCP | 3000 - 4004 | Anywhere (`0.0.0.0/0`) | Direct Node.js API testing |

### Step 5: (Optional) Automatic Launch via User Data
Expand **Advanced details** at the bottom, scroll to **User data**, and paste `aws-cloud-infrastructure/ec2-user-data.sh`.
The EC2 instance will automatically install Node.js, Git, Nginx, pull the repository, and start the servers on first boot!

### Step 6: Launch & Connect
Click **Launch Instance**. Once the instance state is `Running`:
```bash
ssh -i "btech-ec2-key.pem" ubuntu@<YOUR_EC2_PUBLIC_IP>
```

---

## 3. Manual Deployment on EC2 (Nginx + Node.js + PM2)

Inside your EC2 SSH terminal:
```bash
# 1. Update Ubuntu packages
sudo apt update -y && sudo apt upgrade -y

# 2. Install Node.js 20 and Nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git nginx

# 3. Clone this GitHub repository
git clone https://github.com/Uttkarsh01-ui/web-designing-cloud-foundations.git
cd web-designing-cloud-foundations

# 4. Deploy any project (e.g. Project 16)
cd project-16-aws-student-management-system
chmod +x ec2-deployment/deploy-ec2.sh
./ec2-deployment/deploy-ec2.sh
```

---

## 4. Summary of EC2-Enabled Projects in this Repository

| Project | Port | Service Name | Role on EC2 |
|:---|:---|:---|:---|
| **Project 12** | 80 | `aws-ec2-web-hosting` | Linux Nginx Web Server Hosting |
| **Project 14** | 3000 | `ec2-student-feedback` | Node.js Feedback API & RDS integration |
| **Project 15** | 3001 | `student-attendance` | Node.js Class Attendance API |
| **Project 16** | 4000 | `student-management` | Full CRUD Student Management System |
| **Project 17** | 4001 | `online-examination` | Examination Timer & Result Backend |
| **Project 18** | 4002 | `online-shopping` | E-commerce Order Management Backend |
| **Project 19** | 4003 | `food-ordering` | Canteen Delivery Tracking Backend |
| **Project 20** | 4004 | `project-submission` | Multi-tier Submission Portal Backend |
