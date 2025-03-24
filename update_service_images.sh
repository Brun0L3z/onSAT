#!/bin/bash

# Update Performance Optimization
sed -i 's|image: '\''https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'\''|image: '\''/images/services/performance-optimization.svg'\''|' client/src/lib/constants.ts

# Update Mobile Fleet Management
sed -i 's|image: '\''https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=2070&auto=format&fit=crop'\''|image: '\''/images/services/mobile-management.svg'\''|' client/src/lib/constants.ts

# Update Maintenance Management
sed -i 's|image: '\''https://images.unsplash.com/photo-1518729366200-b143555c86a3?q=80&w=2039&auto=format&fit=crop'\''|image: '\''/images/services/maintenance-management.svg'\''|' client/src/lib/constants.ts

echo "All service images have been updated!"