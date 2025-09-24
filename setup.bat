@echo off
REM Expense Tracker Backend Setup Script for Windows

echo 🚀 Setting up Expense Tracker Backend...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install dependencies
echo 📦 Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy env.example .env
    echo ✅ .env file created. Please update it with your configuration.
) else (
    echo ✅ .env file already exists
)

REM Create database directory
echo 🗄️ Creating database directory...
if not exist database mkdir database

REM Run database migration
echo 🔄 Running database migration...
npm run migrate

if %errorlevel% neq 0 (
    echo ❌ Database migration failed
    pause
    exit /b 1
)

echo ✅ Database migration completed

echo.
echo 🎉 Setup completed successfully!
echo.
echo Next steps:
echo 1. Update the .env file with your configuration
echo 2. Start the development server: npm run dev
echo 3. Or start the production server: npm start
echo.
echo API will be available at: http://localhost:3001
echo Health check: http://localhost:3001/health
echo.
pause
