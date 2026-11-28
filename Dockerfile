FROM node:22-alpine

WORKDIR /app

COPY analyze.js .

ENTRYPOINT ["node", "/app/analyze.js"]