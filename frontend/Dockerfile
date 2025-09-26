FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy everything else
COPY . .

# Expose React dev server port
EXPOSE 3000

# Start React in development mode (hot reload enabled)
CMD ["npm", "start"]
