#!/bin/bash
# ================================================================
# AWS EC2 User Data Startup Script
# Automatically executes on first instance launch as root
# ================================================================

# Update system packages
apt-get update -y
apt-get upgrade -y

# Install Node.js LTS, npm, git, and Nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs git nginx build-essential

# Verify versions in log
node -v >> /var/log/user-data-install.log
npm -v >> /var/log/user-data-install.log

# Install PM2 Process Manager globally
npm install -g pm2

# Clone the B.Tech projects repository
cd /var/www
git clone https://github.com/Uttkarsh01-ui/web-designing-cloud-foundations.git app
cd /var/www/app/project-16-aws-student-management-system

# Install dependencies and start server with PM2
npm install
pm2 start server.js --name "student-management-system"
pm2 startup systemd -u root --hp /root
pm2 save

# Configure Nginx Reverse Proxy (Port 80 -> Port 4000)
cat << 'EOF' > /etc/nginx/sites-available/default
server {
    listen 80;
    server_name _;

    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

# Restart and enable Nginx
systemctl restart nginx
systemctl enable nginx

echo "AWS EC2 Deployment successfully completed!" >> /var/log/user-data-install.log
