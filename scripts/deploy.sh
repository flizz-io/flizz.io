#!/bin/bash

# Deployment script for Shamil Frontend
# This script handles the deployment process on the server

set -e  # Exit on any error

# Configuration
PROJECT_DIR="/var/www/shamil/frontend"
BRANCH="master"
LOG_FILE="/var/log/shamil-deploy.log"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR:${NC} $1" | tee -a "$LOG_FILE"
}

warning() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING:${NC} $1" | tee -a "$LOG_FILE"
}

# Check if we're in the correct directory
if [ ! -d "$PROJECT_DIR" ]; then
    error "Project directory $PROJECT_DIR does not exist!"
    exit 1
fi

cd "$PROJECT_DIR"

log "Starting deployment process..."

# Check if git repository exists
if [ ! -d ".git" ]; then
    error "Not a git repository! Please initialize git first."
    exit 1
fi

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    error "pnpm is not installed! Please install pnpm first."
    exit 1
fi

# Check if pm2 is installed
if ! command -v pm2 &> /dev/null; then
    error "pm2 is not installed! Please install pm2 first."
    exit 1
fi

# Pull latest changes from master branch
log "Pulling latest changes from $BRANCH branch..."
git fetch origin
git reset --hard origin/$BRANCH

# Install dependencies
log "Installing dependencies..."
pnpm install --frozen-lockfile

# Build the application
log "Building the application..."
pnpm run build

# Restart PM2 processes
log "Restarting PM2 processes..."
pm2 restart all

# Check PM2 status
log "Checking PM2 status..."
pm2 status

log "Deployment completed successfully!"

# Optional: Show recent logs
log "Recent PM2 logs:"
pm2 logs --lines 10
