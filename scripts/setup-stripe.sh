#!/bin/bash

# scripts/setup-stripe.sh
# Automates Stripe CLI webhook forwarding for local development

echo "--- FitForge Stripe Setup ---"

# 1. Check for Stripe CLI
if ! command -v stripe &> /dev/null
then
    echo "Stripe CLI not found. Installing via curl..."
    curl -s https://stripe.com/install/linux.sh | sh
else
    echo "Stripe CLI is already installed."
fi

# 2. Login (Optional - manual step if first time)
echo "If this is your first time, run 'stripe login' in a separate terminal."

# 3. Start Webhook Forwarding in the background
echo "Starting Stripe webhook forwarding to localhost:3001/payments/webhook..."
stripe listen --forward-to localhost:3001/payments/webhook > stripe_cli.log 2>&1 &

echo "----------------------------------------------------"
echo "IMPORTANT:"
echo "The webhook signing secret (whsec_...) is printed in stripe_cli.log."
echo "Paste it into your .env file as STRIPE_WEBHOOK_SECRET."
echo "----------------------------------------------------"
