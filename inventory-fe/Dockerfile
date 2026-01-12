# Build stage
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . ./
RUN npm run build

# Runtime stage
FROM nginx:alpine

# SPA routing + optional API proxy
ENV BACKEND_ORIGIN=http://host.docker.internal:5230
COPY nginx.conf /etc/nginx/templates/default.conf.template

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
