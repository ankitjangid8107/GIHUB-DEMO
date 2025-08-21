#!/bin/bash

# 🚀 Ankit Jangid Portfolio - Deployment Script
# This script automates the deployment process for GitHub and Netlify

echo "🚀 Starting deployment process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if git is installed
if ! command -v git &> /dev/null; then
    print_error "Git is not installed. Please install Git first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install Node.js and npm first."
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run this script from the project root directory."
    exit 1
fi

print_status "Checking current git status..."

# Check if git repository is initialized
if [ ! -d ".git" ]; then
    print_status "Initializing git repository..."
    git init
fi

# Check if there are any changes to commit
if git diff-index --quiet HEAD --; then
    print_warning "No changes to commit. All files are up to date."
else
    print_status "Staging changes..."
    git add .
    
    # Get commit message from user or use default
    if [ -z "$1" ]; then
        COMMIT_MESSAGE="Update portfolio: $(date '+%Y-%m-%d %H:%M:%S')"
    else
        COMMIT_MESSAGE="$1"
    fi
    
    print_status "Committing changes with message: $COMMIT_MESSAGE"
    git commit -m "$COMMIT_MESSAGE"
fi

# Check if remote origin is set
if ! git remote get-url origin &> /dev/null; then
    print_warning "No remote origin found. Please add your GitHub repository URL:"
    echo "Example: git remote add origin https://github.com/YOUR_USERNAME/portfolio.git"
    echo "Then run this script again."
    exit 1
fi

# Set main branch if not already set
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    print_status "Switching to main branch..."
    git branch -M main
fi

print_status "Pushing to GitHub..."
if git push origin main; then
    print_success "Successfully pushed to GitHub!"
else
    print_error "Failed to push to GitHub. Please check your credentials and repository URL."
    exit 1
fi

print_status "Building project for production..."
if npm run build; then
    print_success "Build completed successfully!"
else
    print_error "Build failed. Please check for errors and try again."
    exit 1
fi

print_success "🎉 Deployment process completed!"
echo ""
echo "📋 Next steps:"
echo "1. Go to https://netlify.com"
echo "2. Connect your GitHub account"
echo "3. Select your portfolio repository"
echo "4. Deploy with these settings:"
echo "   - Build command: npm run build"
echo "   - Publish directory: build"
echo ""
echo "🌐 Your site will be live at: https://your-site-name.netlify.app"
echo ""
echo "💡 Tip: Every time you run this script, your changes will be automatically deployed!" 