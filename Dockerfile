# ---- build ----------------------------------------------------------------
FROM node:22-alpine AS build

WORKDIR /app

# Storybook's Playwright dependency would otherwise pull ~150 MB of browsers
# that the production bundle never needs.
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1

COPY package*.json .npmrc ./
RUN npm install

COPY . .

# Baked in at build time: the browser, not the container, calls the API, so this
# is the port the backend publishes on the host.
ARG VITE_API_URL=http://localhost:5001
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ---- runtime --------------------------------------------------------------
FROM nginx:1.27-alpine AS runtime

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 5173 matches the backend's CORS_ORIGIN, so no backend configuration changes.
EXPOSE 5173
