#!/bin/bash

# tests/smoke_test.sh
# Automated health and API verification for FitForge

echo "🚀 Starting FitForge End-to-End Smoke Test..."
echo "------------------------------------------------"

PASS_COUNT=0
TOTAL_TESTS=6

# 1. Health Check
echo -n "Checking API Health... "
HEALTH=$(curl -s -f http://localhost:3001/health)
if [[ $HEALTH == *"\"status\":\"ok\""* ]]; then
    echo "✅ PASS"
    ((PASS_COUNT++))
else
    echo "❌ FAIL (Health check failed)"
fi

# 2. Auth Registration (Get Token for further tests)
echo -n "Registering Test User... "
AUTH_RESP=$(curl -s -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com", "password":"password123", "name":"Smoke Test"}')

TOKEN=$(echo $AUTH_RESP | grep -oP '"token":"\K[^"]+')

if [ ! -z "$TOKEN" ]; then
    echo "✅ PASS (JWT received)"
    ((PASS_COUNT++))
else
    echo "❌ FAIL (Registration failed)"
fi

# 3. Workouts List
echo -n "Verifying Workout Data... "
WORKOUTS=$(curl -s -f -H "Authorization: Bearer $TOKEN" http://localhost:3001/workouts)
W_COUNT=$(echo $WORKOUTS | grep -o '{"id":' | wc -l)
if [ "$W_COUNT" -eq 8 ]; then
    echo "✅ PASS (8 workouts found)"
    ((PASS_COUNT++))
else
    echo "❌ FAIL (Expected 8 workouts, found $W_COUNT)"
fi

# 4. Food Search
echo -n "Searching Food DB... "
FOOD_MATCH=$(curl -s -f http://localhost:3001/foods?search=chicken)
if [[ $FOOD_MATCH == *"Chicken"* ]]; then
    echo "✅ PASS (Results returned)"
    ((PASS_COUNT++))
else
    echo "❌ FAIL (Food search failed)"
fi

# 5. Frontend Availability
echo -n "Verifying Frontend Dashboard... "
FRONTEND=$(curl -s -f http://localhost:5173)
if [ $? -eq 0 ]; then
    echo "✅ PASS (Dashboard up)"
    ((PASS_COUNT++))
else
    echo "❌ FAIL (Frontend unreachable)"
fi

# 6. Payment Intent Creation
echo -n "Testing Payment Intent Flow... "
INTENT=$(curl -s -X POST http://localhost:3001/payments/create-intent \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"planId":"pro", "billing":"monthly"}')

if [[ $INTENT == *"clientSecret"* ]]; then
    echo "✅ PASS (Intent created)"
    ((PASS_COUNT++))
else
    echo "❌ FAIL (Payment intent creation failed)"
fi

echo "------------------------------------------------"
echo "📊 SUMMARY: $PASS_COUNT / $TOTAL_TESTS checks passed."

if [ "$PASS_COUNT" -eq "$TOTAL_TESTS" ]; then
    echo "✨ All systems nominal. FitForge is ready for demo!"
    exit 0
else
    echo "⚠️  System failures detected. Check logs above."
    exit 1
fi
