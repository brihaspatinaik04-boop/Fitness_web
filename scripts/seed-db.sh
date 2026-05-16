#!/bin/bash

# scripts/seed-db.sh
# Applies the initial database schema to a fresh PostgreSQL instance

if [ -z "$DATABASE_URL" ]; then
    echo "Error: DATABASE_URL environment variable is not set."
    exit 1
fi

echo "Applying schema from fitforge-server/storage/schema.sql..."

# Note: Assumes fitforge-server/storage/schema.sql exists
psql "$DATABASE_URL" < fitforge-server/storage/schema.sql

echo "Database seeded successfully."
