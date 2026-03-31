FROM nginx:alpine

# Copy static frontend files to Nginx serve directory
COPY . /usr/share/nginx/html/

# Optional: Add custom Nginx config if SPA routing is ever added
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
