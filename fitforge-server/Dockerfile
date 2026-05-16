# =============================================================================
# FitForge Server — Dockerfile
# Base image: node:20-alpine
# =============================================================================

FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install dependencies first (Docker layer cache)
COPY package*.json ./
RUN npm ci --omit=dev

# Copy source
COPY . .

# Expose the app port
EXPOSE 3001

# Default command
CMD ["node", "server.js"]
