FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx config and static assets from the build context root
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY frontend /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]