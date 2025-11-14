#!/bin/bash
# Script to create GitHub repository and push code

REPO_NAME="custom-design"
DESCRIPTION="React 3D model viewer for Onshape exports with color customization"
USERNAME="bartvenmans"

echo "Creating GitHub repository..."
echo ""
echo "Repository name: $REPO_NAME"
echo "Description: $DESCRIPTION"
echo ""

# Open GitHub new repository page with pre-filled parameters
GITHUB_URL="https://github.com/new?name=${REPO_NAME}&description=${DESCRIPTION// /%20}"

if command -v open >/dev/null 2>&1; then
  echo "Opening GitHub in your browser..."
  open "$GITHUB_URL"
elif command -v xdg-open >/dev/null 2>&1; then
  echo "Opening GitHub in your browser..."
  xdg-open "$GITHUB_URL"
else
  echo "Please open this URL in your browser:"
  echo "$GITHUB_URL"
fi

echo ""
echo "After creating the repository on GitHub:"
echo "1. Make sure NOT to initialize with README, .gitignore, or license"
echo "2. Then run: ./push-to-github.sh $USERNAME"
echo ""

