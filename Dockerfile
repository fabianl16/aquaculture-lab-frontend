# Imagen base ligera con Node
FROM node:20-alpine

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de configuración
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código
COPY . .

# Exponer el puerto del servidor Angular
EXPOSE 4200

# Comando por defecto para desarrollo
CMD ["npm", "run", "start"]
