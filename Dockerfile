# Static site on nginx — Coolify-ready (Build preset: Dockerfile).
# Internal port: 8080 — set this as the target port in Coolify → Domains.
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY . /usr/share/nginx/html

EXPOSE 8080
