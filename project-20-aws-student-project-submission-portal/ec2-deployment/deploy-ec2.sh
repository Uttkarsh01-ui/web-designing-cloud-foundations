#!/bin/bash
# ==============================================================
# Script to Deploy project-20-aws-student-project-submission-portal on AWS EC2 Linux Instance
# ==============================================================

echo "[1/5] Updating Linux packages..."
sudo apt-get update -y

echo "[2/5] Installing Node.js and Nginx..."
if ! command -v node >/dev/null 2>&1; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

if ! command -v nginx >/dev/null 2>&1; then
    sudo apt-get install -y nginx
fi

echo "[3/5] Installing project dependencies..."
npm install

echo "[4/5] Configuring Nginx reverse proxy to Port 4004..."
sudo cp ec2-deployment/nginx.conf /etc/nginx/sites-available/default
sudo systemctl restart nginx
sudo systemctl enable nginx

echo "[5/5] Configuring systemd background service..."
sudo cp ec2-deployment/project-submission.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl start project-submission
sudo systemctl enable project-submission

echo "=============================================================="
echo "Deployment on AWS EC2 Successful!"
echo "Server is listening on Port 4004 and exposed on HTTP Port 80"
echo "Open http://<YOUR_EC2_PUBLIC_IP> in your browser."
echo "=============================================================="
