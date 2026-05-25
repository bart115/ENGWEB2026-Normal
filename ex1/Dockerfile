FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

ENV PORT=17000
EXPOSE 17000

CMD ["npm", "start"]
