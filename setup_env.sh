#!/bin/bash

# Quick Contact Share - Frontend Environment Setup Script

echo "🚀 QCS Frontend Environment Setup"
echo "==================================="
echo ""

# Create .env file
cat > .env << EOF
# Backend API URL
REACT_APP_API_URL=http://localhost:3001/api
EOF

echo "✅ .env file created successfully!"
echo ""
echo "🎉 Done! Now run:"
echo "   npm start"
