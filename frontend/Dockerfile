# Etapa 1: construcción de la aplicación React
FROM node:20-alpine AS builder
# Define el directorio de trabajo dentro del contenedor
WORKDIR /app
# Copia primero los archivos de dependencias para aprovechar la caché
COPY package*.json ./
# Instala las dependencias necesarias para compilar el frontend
RUN npm install
# Copia el resto del código fuente al contenedor
COPY . .
# Recibe la URL del backend durante la construcción
ARG REACT_APP_API_URL
# Define la variable de entorno usada en el build
ENV REACT_APP_API_URL=$REACT_APP_API_URL
# Genera la versión de producción del frontend
RUN npm run build
# Etapa 2: imagen final más ligera para servir la app
FROM nginx:alpine
# Copia solo los archivos ya compilados desde la etapa builder
COPY --from=builder /app/build /usr/share/nginx/html
# Expone el puerto interno de nginx
EXPOSE 80
# Inicia nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]