#!/bin/bash
# Alternative: Create repository using GitHub API
# Requires GITHUB_TOKEN environment variable
# Usage: GITHUB_TOKEN=your_token ./create-repo-api.sh

if [ -z "$GITHUB_TOKEN" ]; then
  echo "Error: GITHUB_TOKEN environment variable is required"
  echo ""
  echo "To create a token:"
  echo "1. Go to https://github.com/settings/tokens"
  echo "2. Click 'Generate new token (classic)'"
  echo "3. Select 'repo' scope"
  echo "4. Copy the token and run:"
  echo "   GITHUB_TOKEN=your_token ./create-repo-api.sh"
  exit 1
fi

REPO_NAME="custom-design"
DESCRIPTION="React 3D model viewer for Onshape exports with color customization"
USERNAME="bartvenmans"

echo "Creating repository $REPO_NAME on GitHub..."

RESPONSE=$(curl -s -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/user/repos \
  -d "{\"name\":\"$REPO_NAME\",\"description\":\"$DESCRIPTION\",\"private\":false}")

if echo "$RESPONSE" | grep -q '"id"'; then
  echo "✓ Repository created successfully!"
  echo ""
  echo "Adding remote and pushing..."
  git remote add origin https://github.com/${USERNAME}/${REPO_NAME}.git 2>/dev/null || \
    git remote set-url origin https://github.com/${USERNAME}/${REPO_NAME}.git
  git push -u origin main
  echo ""
  echo "✓ Done! Repository: https://github.com/${USERNAME}/${REPO_NAME}"
else
  echo "Error creating repository:"
  echo "$RESPONSE" | grep -o '"message":"[^"]*"' || echo "$RESPONSE"
  exit 1
fi

