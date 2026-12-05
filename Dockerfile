FROM node:22-alpine
WORKDIR /app
COPY app/ ./app/
COPY serve.ts ./
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx /usr/local/lib/node_modules/corepack /usr/local/bin/corepack
EXPOSE 8080
CMD ["node", "serve.ts"]
