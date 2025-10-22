# Use a node image to build the Angular app
FROM node:18 AS build

# Set the working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application
COPY . .

# Build the Angular app
RUN npm run build --prod

# Use NGINX to serve the app
FROM nginx:alpine
COPY --from=build /app/dist/administrateur /usr/share/nginx/html

# Expose port 80
EXPOSE 80
