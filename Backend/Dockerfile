# Use Node.js LTS version with Alpine for smaller image size
FROM node:18-alpine

# Install Python and build tools required for native dependencies like bcrypt
# These are needed to compile bcrypt from source in Alpine Linux
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    gcc \
    libc-dev

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first (for better caching)
COPY package*.json ./

# Clean install all dependencies
# Using npm ci for faster, more reliable builds
RUN npm ci

# Rebuild bcrypt specifically to ensure it's compiled for the container's architecture
# This fixes the "Module version mismatch" error
RUN npm rebuild bcrypt --build-from-source

# Copy all application source code
COPY . .

# Expose the port your backend runs on (adjust if different)
EXPOSE 5000

# Set NODE_ENV to production (optional, can be set in docker-compose)
ENV NODE_ENV=production

# Start the Node.js application
# Change "server.js" to your actual entry point file (index.js, app.js, etc.)
CMD ["npm", "start"]