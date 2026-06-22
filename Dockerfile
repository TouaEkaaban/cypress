# �tape 1 : Build Angular
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --prod

# �tape 2 : Servir avec http-server
FROM node:20-alpine
WORKDIR /app
RUN npm install -g http-server
#COPY --from=build /app/dist/Mini-Projet-Angular .
COPY --from=build /app/dist/Mini-Projet-Angular/browser .
#CMD ["npx", "http-server", ".", "-p", "4200"]
#CMD ["http-server", "-p", "4200", "--host", "0.0.0.0"]
CMD ["http-server", ".", "-p", "4200", "-a", "0.0.0.0"]






