FROM node:22-alpine

WORKDIR /usr/src/app

# We only need package.json to install the specific backend dependencies
COPY package*.json ./

# Install only the backend dependencies explicitly
RUN npm install express sqlite3 cors razorpay

# Copy the server directory
COPY server ./server

# Expose the API port
EXPOSE 3001

# Command to seed and run the server
CMD ["sh", "-c", "node server/seed.js && node server/index.js"]
