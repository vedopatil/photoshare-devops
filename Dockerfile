FROM node:22-alpine
WORKDIR /app
COPY /app/package*.json ./
RUN npm install
COPY app/ .
RUN mkdir uploads && chown -R node:node uploads
USER node
EXPOSE 3000
CMD ["node", "server.js"]