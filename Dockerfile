# Imagen base ligera con Node
FROM node:20

# Crear directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar todo el código del proyecto
COPY . .

# Exponer el puerto del servidor Angular
EXPOSE 4200

# CMD final (reemplazable desde docker-compose si lo deseas)
CMD ["npm", "run", "start"]
