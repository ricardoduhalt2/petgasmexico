#!/bin/bash

# Array of HTML files to update
FILES=(
  "maquinas.html"
  "equipo.html"
  "creditos.html"
  "test-mobile-menu-resize.html"
  "test-desktop-nav.html"
  "test-responsive-behavior.html"
  "test-accessibility-features.html"
  "test-header-integration.html"
  "test-mobile-nav.html"
  "test-header-js.html"
)

# Temporary file for the replacement string
REPLACEMENT_FILE=$(mktemp)
cat > "$REPLACEMENT_FILE" << 'EOL'
    <link rel="stylesheet" href="css/header-optimized.min.css" media="all" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="css/header-optimized.min.css"></noscript>
EOL

# Process each file
for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "Updating $file..."
    # Use perl for in-place replacement with multi-line support
    perl -i -p0e "s|<link rel=\"stylesheet\" href=\"css/header-common.css\">\s*<link rel=\"stylesheet\" href=\"css/marquee.css\">\s*<link rel=\"stylesheet\" href=\"css/desktop-nav.css\">\s*<link rel=\"stylesheet\" href=\"css/mobile-nav.css\">|$(perl -p0e 's/\//\\\//g' "$REPLACEMENT_FILE" | tr '\n' '\n')|g" "$file"
  else
    echo "Warning: $file not found, skipping..."
  fi
done

# Clean up
rm -f "$REPLACEMENT_FILE"

echo "Update complete!"
