@echo off
REM FPL Team Picker Test Runner for Windows
REM This script provides easy access to different testing configurations

echo 🧪 FPL Team Picker Test Runner
echo ================================

REM Function to display usage
:show_usage
if "%1"=="help" goto :usage
if "%1"=="--help" goto :usage
if "%1"=="-h" goto :usage
if "%1"=="" goto :usage
goto :run_tests

:usage
echo Usage: %0 [OPTION]
echo.
echo Options:
echo   all         Run all tests with coverage
echo   watch       Run tests in watch mode
echo   coverage    Run tests with coverage report
echo   ci          Run tests for CI/CD
echo   debug       Run tests with debug output
echo   update      Update test snapshots
echo   clean       Clean test artifacts
echo   help        Show this help message
echo.
echo Examples:
echo   %0 all      # Run all tests with coverage
echo   %0 watch    # Run tests in watch mode
echo   %0 coverage # Run tests with coverage report
goto :end

:run_tests
if "%1"=="all" (
    echo 🚀 Running all tests with coverage...
    npm run test:coverage
    goto :end
)
if "%1"=="watch" (
    echo 👀 Running tests in watch mode...
    npm run test:watch
    goto :end
)
if "%1"=="coverage" (
    echo 📊 Running tests with coverage report...
    npm run test:coverage
    goto :end
)
if "%1"=="ci" (
    echo 🔧 Running tests for CI/CD...
    npm run test:ci
    goto :end
)
if "%1"=="debug" (
    echo 🐛 Running tests with debug output...
    npm run test:debug
    goto :end
)
if "%1"=="update" (
    echo 🔄 Updating test snapshots...
    npm run test:update
    goto :end
)
if "%1"=="clean" (
    echo 🧹 Cleaning test artifacts...
    if exist coverage\ rmdir /s /q coverage
    if exist .jest-cache\ rmdir /s /q .jest-cache
    echo ✅ Test artifacts cleaned!
    goto :end
)

echo ❌ Unknown option: %1
echo.
goto :usage

:end
echo.
echo 🎯 Test run completed!
pause
