#!/bin/bash
# EC2 Deployment Script for Nginx Web Server
echo "Updating packages..."
sudo apt-get update -y

echo "Installing Nginx..."
sudo apt-get install nginx -y

echo "Starting Nginx..."
sudo systemctl start nginx
sudo systemctl enable nginx

echo "Deploying website files to /var/www/html..."
sudo rm -rf /var/www/html/*
sudo cp index.html style.css /var/www/html/

echo "Deployment complete! Visit EC2 Public IP in browser."
