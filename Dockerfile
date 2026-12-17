FROM node:24-bookworm-slim AS build
# définit le dossier de travail de l'image
WORKDIR /app

COPY package.json package-lock.json ./
RUN CYPRESS_INSTALL_BINARY=0 npm ci

# copie le code du dossier vers le dossier de travail de l'image
COPY . .
ENV VITE_MEALDB_API_URL=https://www.themealdb.com/api/json/V1/1

RUN npm run build

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf 
COPY --from=build /app/dist /usr/share/nginx/html
