@echo off
chcp 65001 >nul
echo 🚀 Starting deployment process...

REM Check if git is installed
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed. Please install Git first.
    pause
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed. Please install Node.js and npm first.
    pause
    exit /b 1
)

REM Check if we're in the right directory
if not exist "package.json" (
    echo [ERROR] package.json not found. Please run this script from the project root directory.
    pause
    exit /b 1
)

echo [INFO] Checking current git status...

REM Check if git repository is initialized
if not exist ".git" (
    echo [INFO] Initializing git repository...
    git init
)

REM Check if there are any changes to commit
git diff-index --quiet HEAD -- >nul 2>nul
if %errorlevel% equ 0 (
    echo [WARNING] No changes to commit. All files are up to date.
) else (
    echo [INFO] Staging changes...
    git add .
    
    REM Get commit message from user or use default
    if "%1"=="" (
        for /f "tokens=1-6 delims=/:. " %%a in ('echo %date% %time%') do set datetime=%%a-%%b-%%c %%d:%%e:%%f
        set COMMIT_MESSAGE=Update portfolio: %datetime%
    ) else (
        set COMMIT_MESSAGE=%1
    )
    
    echo [INFO] Committing changes with message: %COMMIT_MESSAGE%
    git commit -m "%COMMIT_MESSAGE%"
)

REM Check if remote origin is set
git remote get-url origin >nul 2>nul
if %errorlevel% neq 0 (
    echo [WARNING] No remote origin found. Please add your GitHub repository URL:
    echo Example: git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
    echo Then run this script again.
    pause
    exit /b 1
)

REM Set main branch if not already set
for /f "tokens=*" %%i in ('git branch --show-current') do set CURRENT_BRANCH=%%i
if not "%CURRENT_BRANCH%"=="main" (
    echo [INFO] Switching to main branch...
    git branch -M main
)

echo [INFO] Pushing to GitHub...
git push origin main
if %errorlevel% equ 0 (
    echo [SUCCESS] Successfully pushed to GitHub!
) else (
    echo [ERROR] Failed to push to GitHub. Please check your credentials and repository URL.
    pause
    exit /b 1
)

echo [INFO] Building project for production...
npm run build
if %errorlevel% equ 0 (
    echo [SUCCESS] Build completed successfully!
) else (
    echo [ERROR] Build failed. Please check for errors and try again.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] 🎉 Deployment process completed!
echo.
echo 📋 Next steps:
echo 1. Go to https://netlify.com
echo 2. Connect your GitHub account
echo 3. Select your portfolio repository
echo 4. Deploy with these settings:
echo    - Build command: npm run build
echo    - Publish directory: build
echo.
echo 🌐 Your site will be live at: https://your-site-name.netlify.app
echo.
echo 💡 Tip: Every time you run this script, your changes will be automatically deployed!
echo.
pause 