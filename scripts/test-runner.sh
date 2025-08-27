#!/bin/bash

# FPL Team Picker Test Runner
# This script provides easy access to different testing configurations

echo "🧪 FPL Team Picker Test Runner"
echo "================================"

# Function to display usage
show_usage() {
    echo "Usage: $0 [OPTION]"
    echo ""
    echo "Options:"
    echo "  all         Run all tests with coverage"
    echo "  watch       Run tests in watch mode"
    echo "  coverage    Run tests with coverage report"
    echo "  ci          Run tests for CI/CD"
    echo "  debug       Run tests with debug output"
    echo "  update      Update test snapshots"
    echo "  clean       Clean test artifacts"
    echo "  help        Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 all      # Run all tests with coverage"
    echo "  $0 watch    # Run tests in watch mode"
    echo "  $0 coverage # Run tests with coverage report"
}

# Function to run tests
run_tests() {
    case $1 in
        "all")
            echo "🚀 Running all tests with coverage..."
            npm run test:coverage
            ;;
        "watch")
            echo "👀 Running tests in watch mode..."
            npm run test:watch
            ;;
        "coverage")
            echo "📊 Running tests with coverage report..."
            npm run test:coverage
            ;;
        "ci")
            echo "🔧 Running tests for CI/CD..."
            npm run test:ci
            ;;
        "debug")
            echo "🐛 Running tests with debug output..."
            npm run test:debug
            ;;
        "update")
            echo "🔄 Updating test snapshots..."
            npm run test:update
            ;;
        "clean")
            echo "🧹 Cleaning test artifacts..."
            rm -rf coverage/
            rm -rf .jest-cache/
            echo "✅ Test artifacts cleaned!"
            ;;
        "help"|"--help"|"-h")
            show_usage
            ;;
        *)
            echo "❌ Unknown option: $1"
            echo ""
            show_usage
            exit 1
            ;;
    esac
}

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm is not installed or not in PATH"
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Run tests based on argument
if [ $# -eq 0 ]; then
    echo "❌ No option specified"
    echo ""
    show_usage
    exit 1
else
    run_tests $1
fi
