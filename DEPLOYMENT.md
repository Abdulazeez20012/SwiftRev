# Deployment Guide

## Production Deployment

### Prerequisites
- Node.js 18+ installed
- MongoDB 7.0+ running
- PM2 or similar process manager (optional but recommended)
- Nginx or similar reverse proxy (optional but recommended)

### Step 1: Environment Setup

1. Clone the repository to your production server
2. Copy and configure environment variables:
```bash
cp .env.example .env
```

3. Update `.env` with production values:
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://your-production-mongodb:27017/healthcare_financial_db
JWT_SECRET=your-strong-production-secret
JWT_REFRESH_SECRET=your-strong-refresh-secret
CORS_ORIGIN=https://your-frontend-domain.com
```

### Step 2: Install Dependencies
```bash
npm ci --only=production
```

### Step 3: Build Application
```bash
npm run build
```

### Step 4: Start Application

#### Option A: Direct Start
```bash
npm run start:prod
```

#### Option B: Using PM2 (Recommended)
```bash
# Install PM2 globally
npm install -g pm2

# Start application
pm2 start dist/main.js --name healthcare-backend

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
```

### Step 5: Configure Nginx (Optional)

Create Nginx configuration file `/etc/nginx/sites-available/healthcare-backend`:

```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/healthcare-backend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## Docker Deployment

### Using Docker Compose

1. Update `docker-compose.yml` with production settings
2. Deploy:
```bash
docker-compose up -d
```

### Using Docker Swarm

1. Initialize swarm:
```bash
docker swarm init
```

2. Deploy stack:
```bash
docker stack deploy -c docker-compose.yml healthcare
```

## Cloud Deployment

### AWS Deployment

#### Using EC2
1. Launch EC2 instance (Ubuntu 22.04 LTS recommended)
2. Install Node.js and MongoDB
3. Follow production deployment steps above
4. Configure security groups to allow ports 80, 443, 3000

#### Using ECS
1. Build and push Docker image to ECR
2. Create ECS cluster
3. Create task definition
4. Create service with load balancer

### Azure Deployment

1. Create Azure App Service
2. Configure deployment from GitHub or Docker
3. Set environment variables in App Service configuration
4. Deploy application

### Google Cloud Platform

1. Create Compute Engine instance or use Cloud Run
2. Follow Docker deployment steps
3. Configure firewall rules

## Database Backup

### MongoDB Backup Script
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/mongodb"
mkdir -p $BACKUP_DIR

mongodump --uri="mongodb://localhost:27017/healthcare_financial_db" \
  --out="$BACKUP_DIR/backup_$DATE"

# Keep only last 7 days of backups
find $BACKUP_DIR -type d -mtime +7 -exec rm -rf {} \;
```

### Automated Backup with Cron
```bash
# Add to crontab (crontab -e)
0 2 * * * /path/to/backup-script.sh
```

## Monitoring

### PM2 Monitoring
```bash
# View logs
pm2 logs healthcare-backend

# Monitor resources
pm2 monit

# View status
pm2 status
```

### Health Check Endpoint
The application exposes health check at:
```
GET /api/v1/health
```

## SSL/TLS Configuration

### Using Let's Encrypt with Certbot
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d api.yourdomain.com

# Auto-renewal is configured automatically
```

## Performance Optimization

1. **Enable MongoDB Indexes**: Indexes are created automatically on application start
2. **Use Connection Pooling**: Configured in MongoDB connection
3. **Enable Compression**: Nginx gzip compression
4. **Use CDN**: For static assets if any
5. **Implement Caching**: Redis for session/cache (optional enhancement)

## Security Checklist

- [ ] Change all default secrets and passwords
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Set up MongoDB authentication
- [ ] Enable rate limiting (optional enhancement)
- [ ] Regular security updates
- [ ] Implement backup strategy
- [ ] Configure logging and monitoring
- [ ] Set up intrusion detection (optional)

## Troubleshooting

### Application won't start
- Check MongoDB connection
- Verify environment variables
- Check port availability
- Review logs in `logs/` directory

### High memory usage
- Check for memory leaks
- Optimize MongoDB queries
- Increase server resources

### Slow performance
- Enable MongoDB indexes
- Optimize database queries
- Scale horizontally with load balancer

## Rollback Procedure

1. Stop current application:
```bash
pm2 stop healthcare-backend
```

2. Restore previous version:
```bash
git checkout <previous-version-tag>
npm ci
npm run build
```

3. Restart application:
```bash
pm2 restart healthcare-backend
```

## Support

For deployment issues, contact: devops@healthcare.com
