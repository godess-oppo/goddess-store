FROM node:20-alpine

WORKDIR /app

# Copy package files first
COPY package.json ./
COPY package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the project
RUN npm run build

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S medusa -u 1001 && \
    chown -R medusa:nodejs /app

USER medusa

EXPOSE 9000

CMD ["npm", "start"]
