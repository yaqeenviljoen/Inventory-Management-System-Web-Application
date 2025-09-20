#!/bin/bash
echo "Starting containers..."
docker compose up -d

echo "Waiting for MongoDB to be ready..."
until docker exec -i babybargains-ims-mongo-1 mongosh --eval "db.adminCommand('ping')" >/dev/null 2>&1; do
  sleep 2
done

echo "Seeding database..."
docker exec -i babybargains-ims-mongo-1 mongosh < db/seed.js

echo "Done!"

# other useful
# docker compose build backend
# docker compose up -d