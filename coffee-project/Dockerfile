FROM node:lts-alpine3.22 AS base

# Create app directory
WORKDIR /usr/src/app

# Install production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy app source
COPY . .

# Ensure node user owns the app directory
RUN chown -R node:node /usr/src/app

USER node

# Expose default port and start
EXPOSE 3000

CMD ["node", "app.js"]
