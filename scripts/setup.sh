#!/bin/bash

# Visual AI Agent - Setup Script
# Automates the initial setup process

set -e

echo "🚀 Visual AI Agent - Setup Script"
echo "=================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 20+ first."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "❌ Node.js version must be 20+. Current: $NODE_VERSION"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check PostgreSQL
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL not found. Please install PostgreSQL 14+"
    echo "   macOS: brew install postgresql@14"
    echo "   Ubuntu: sudo apt install postgresql"
    exit 1
fi

echo "✅ PostgreSQL detected"

# Setup Backend
echo ""
echo "📦 Setting up backend..."
cd backend

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env and add:"
    echo "   - DATABASE_URL"
    echo "   - GEMINI_API_KEY"
    echo "   - JWT_SECRET"
    echo ""
    read -p "Press enter after configuring .env..."
fi

echo "Installing backend dependencies..."
npm install

echo "Generating Prisma client..."
npm run prisma:generate

echo "Running database migrations..."
npm run prisma:migrate

echo "✅ Backend setup complete"

# Setup Extension
echo ""
echo "📦 Setting up extension..."
cd ../extension

echo "Installing extension dependencies..."
npm install

echo "Building extension..."
npm run build

echo "✅ Extension setup complete"

cd ..

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Start backend: cd backend && npm run dev"
echo "2. Load extension in Chrome:"
echo "   - Open chrome://extensions/"
echo "   - Enable Developer mode"
echo "   - Click 'Load unpacked'"
echo "   - Select: extension/dist"
echo "3. Configure extension settings"
echo ""
echo "For more details, see SETUP.md"
