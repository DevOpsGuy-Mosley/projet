FROM nginx:1.26.2-alpine

USER root
EXPOSE 8050

RUN chmod -R 755 /var/cache/nginx
RUN chown -R nginx:nginx /var/cache/nginx
RUN mkdir /var/cache/nginx/client_temp && chown -R nginx:nginx /var/cache/nginx
RUN mkdir /var/cache/nginx/proxy_temp

RUN chown -R nginx:nginx /usr/share/nginx && chmod -R 755 /usr/share/nginx && \


        chown -R nginx:nginx /var/cache/nginx && \
        chown -R nginx:nginx /var/log/nginx && \
        chown -R nginx:nginx /etc/nginx/conf.d
RUN touch /var/run/nginx.pid && \


        chown -R nginx:nginx /var/run/nginx.pid

USER nginx
COPY ./nginx.conf /etc/nginx/nginx.conf
COPY ./dist/diapazon-agentportal /usr/share/nginx/html
