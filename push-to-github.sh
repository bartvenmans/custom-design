#!/bin/bash
# Script to push to GitHub after creating the repository
# Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME

if [ -z "$1" ]; then
  echo "Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME"
  echo "Example: ./push-to-github.sh bartvenmans"
  exit 1
fi

USERNAME=$1
REPO_NAME="custom-design"

echo "Adding remote origin..."
git remote add origin https://github.com/${USERNAME}/${REPO_NAME}.git 2>/dev/null || git remote set-url origin https://github.com/${USERNAME}/${REPO_NAME}.git

echo "Pushing to GitHub..."
git push -u origin main

echo "Done! Your repository is now on GitHub: https://github.com/${USERNAME}/${REPO_NAME}"

