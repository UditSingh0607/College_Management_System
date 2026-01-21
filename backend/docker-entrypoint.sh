#!/bin/sh

# Wait for DB to be ready
echo "Waiting for database..."
until npx prisma db push --accept-data-loss; do
  echo "Database is not ready - waiting..."
  sleep 2
done

echo "Running seed..."
npm run seed

echo "Starting server..."
npm run dev
