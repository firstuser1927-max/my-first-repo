#!/bin/bash
set -e

# Navigate into the project directory
cd sih

# Install dependencies for shadcn/ui
echo "Installing lucide-react..."
npm install lucide-react

# Initialize shadcn/ui
echo "Initializing shadcn/ui..."
yes | npx shadcn@latest init

# Add required components
echo "Adding components: button, card, input, label, toast..."
npx shadcn@latest add button card input label toast

# Install Firebase
echo "Installing Firebase..."
npm install firebase

# Create additional directories
echo "Creating directories: src/hooks, src/api..."
mkdir -p src/hooks src/api

echo "Setup script finished successfully."
