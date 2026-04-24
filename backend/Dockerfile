# Usa una imagen ligera de Node.js para ejecutar la API
FROM node:20-alpine

# Define el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia primero los archivos de dependencias para aprovechar la caché
COPY package*.json ./

# Instala dependencias sin dejar caché innecesario
RUN npm install --omit=dev && npm cache clean --force

# Copia el resto del código fuente
COPY . .

# Documenta el puerto que usa la aplicación
EXPOSE 5000

# Verifica que la API responda correctamente
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:5000/health || exit 1

# Inicia la aplicación backend
CMD ["npm", "start"]