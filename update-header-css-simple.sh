#!/bin/bash

# Function to update a single file
update_file() {
  local file="$1"
  if [ -f "$file" ]; then
    echo "Updating $file..."
    
    # Create a temporary file with the new content
    awk '
    # When we find the start of our CSS block
    /<link rel="stylesheet" href="css\/header-common.css">/ {
      # Print our new CSS link
      print "    <link rel=\"stylesheet\" href=\"css/header-optimized.min.css\" media=\"all\" onload=\"this.media='\''all'\"\">"
      print "    <noscript><link rel=\"stylesheet\" href=\"css/header-optimized.min.css\"></noscript>"
      
      # Skip the next 3 lines (the other CSS links we\'re replacing)
      for (i=0; i<3; i++) getline
      next
    }
    
    # Print all other lines
    { print }
    ' "$file" > "${file}.tmp" && mv "${file}.tmp" "$file"
    
    # Check if the file was modified
    if [ -f "${file}.tmp" ]; then
      echo "Error updating $file"
      rm -f "${file}.tmp"
    fi
  else
    echo "Warning: $file not found, skipping..."
  fi
}

# Update each file
update_file "maquinas.html"
update_file "equipo.html"
update_file "creditos.html"
update_file "test-mobile-menu-resize.html"
update_file "test-desktop-nav.html"
update_file "test-responsive-behavior.html"
update_file "test-accessibility-features.html"
update_file "test-header-integration.html"
update_file "test-mobile-nav.html"
update_file "test-header-js.html"

echo "Update complete!"
