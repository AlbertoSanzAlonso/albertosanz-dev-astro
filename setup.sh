#!/bin/bash

# Portfolio Setup Script
# Run this script from Ubuntu/WSL terminal

echo "🚀 Setting up albertosanzdev portfolio..."
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found!"
    echo "Please run this script from the project root directory:"
    echo "cd ~/projects/albertosanzdev"
    echo "./setup.sh"
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "📝 Next steps:"
    echo "1. Configure EmailJS (see EMAILJS_SETUP.md)"
    echo "2. Run 'npm run dev' to start the development server"
    echo "3. Customize projects in src/config/projects.ts"
    echo ""
    echo "🎨 Available commands:"
    echo "  npm run dev     - Start development server"
    echo "  npm run build   - Build for production"
    echo "  npm run preview - Preview production build"
    echo ""
else
    echo ""
    echo "❌ Installation failed!"
    echo "Please check the error messages above."
    exit 1
fi
