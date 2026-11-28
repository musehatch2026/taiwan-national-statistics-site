FROM node:22-alpine
WORKDIR /app
COPY app/ ./app/
COPY serve.ts ./
EXPOSE 8080
CMD ["node", "serve.ts"]
