# Use Node.js 22 alpine as base
FROM node:22-alpine

# Create app directory
WORKDIR /usr/src/app

# Copy package files
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy source code and icons
COPY tsconfig.json ./
COPY src ./src
COPY icons ./icons

# Build TypeScript and move icons
RUN yarn build && \
    cp -r icons dist/

# Remove development dependencies and source files
RUN rm -rf node_modules && \
    yarn install --production --frozen-lockfile && \
    rm -rf src/ tsconfig.json

# Expose the API port
EXPOSE 3000

# Start the server
CMD ["yarn", "start"]
