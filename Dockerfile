
# Use Node.js base image
FROM node:20-alpine

# Set working directory
WORKDIR /app/backend

# Copy package.json
COPY backend/package.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy backend application
COPY backend/ ./

# Copy frontend files
COPY frontend/ /app/frontend/

# Copy database schema
COPY database/ /app/database/

# Application port
EXPOSE 5000

# Initialize database and start application
CMD ["sh", "-c", "npm run db:init && npm start"]
