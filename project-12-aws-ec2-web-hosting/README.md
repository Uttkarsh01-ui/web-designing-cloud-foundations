# Project 12: Deploy a Website on Amazon EC2

## Project Title and Objective
- **Title:** Deploy a Website on Amazon EC2
- **Objective:** Launch an Amazon EC2 Linux virtual machine instance, establish secure SSH communication, install and configure Nginx web server, and deploy a responsive website reachable on HTTP port 80.

## Technologies and AWS Services
- **Technologies:** Linux (Ubuntu/Amazon Linux), Bash, Nginx, HTML5, CSS3, Git
- **AWS Service:** Amazon EC2 (Elastic Compute Cloud) & VPC Security Groups
- **Repository:** `aws-ec2-web-hosting`

## Main Features
- Live Linux EC2 server status display.
- Documented terminal commands for package update, web server installation, and directory configuration.
- Security group inbound rule configuration table for SSH (Port 22) and HTTP (Port 80).
- Included automation shell script (`deploy-ec2.sh`).

## EC2 Deployment Walkthrough
1. Go to AWS EC2 Console -> Click **Launch Instance**.
2. Select **Ubuntu 22.04 LTS** (Free tier eligible).
3. Instance Type: `t2.micro` or `t3.micro`.
4. Create or select a Key Pair (`.pem` file) for SSH.
5. In Network Settings, configure Security Group:
   - Rule 1: SSH (Port 22) from your IP.
   - Rule 2: HTTP (Port 80) from Anywhere (`0.0.0.0/0`).
6. Launch the instance and connect via SSH:
   ```bash
   ssh -i "your-key.pem" ubuntu@ec2-public-ip.compute-1.amazonaws.com
   ```
7. Run the provided `deploy-ec2.sh` script or copy files to `/var/www/html/`.
8. Open `http://YOUR_EC2_PUBLIC_IP` in browser.
