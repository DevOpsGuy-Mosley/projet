FROM node:16.10.0-alpine AS builder
WORKDIR /usr/src/app

COPY  src .

RUN npm install --prefer-offline && \
    npm run build:staging


FROM nginx:1.23.2-alpine

WORKDIR /usr/share/nginx/html

COPY --from=builder /usr/src/app/dist/diapazon-agentportal .
COPY docker/nginx.conf /etc/nginx/nginx.conf

EXPOSE 9095