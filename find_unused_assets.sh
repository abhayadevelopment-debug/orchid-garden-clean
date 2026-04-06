#!/bin/bash
cd src/assets
for file in *; do
  if [ -f "$file" ]; then
    count=$(grep -r -l "assets/$file" ../../ | grep -v "src/assets/" | wc -l)
    if [ "$count" -eq 0 ]; then
      # Also check without 'assets/' prefix, maybe just the filename
      count2=$(grep -r -l "$file" ../../ | grep -v "src/assets/" | wc -l)
      if [ "$count2" -eq 0 ]; then
        echo "$file"
      fi
    fi
  fi
done
