#!/bin/bash
cd src/components/ui
for file in *.tsx *.ts; do
  component_name=$(basename "$file" | sed -e 's/\.tsx$//' -e 's/\.ts$//')
  # search for usages in src/ except in components/ui
  count=$(grep -r -l "components/ui/$component_name" ../../ | grep -v "src/components/ui/" | wc -l)
  if [ "$count" -eq 0 ]; then
    echo "$component_name"
  fi
done
