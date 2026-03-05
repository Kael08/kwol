FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

ENV VITE_API_URL=http://localhost:4000

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]

