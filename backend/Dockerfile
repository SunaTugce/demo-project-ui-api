FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .
RUN npm run build

# Create data directory for SQLite
RUN mkdir -p /app/data /app/uploads

# Seed the database
RUN npm run seed

EXPOSE 3001
CMD ["npm", "start"]
