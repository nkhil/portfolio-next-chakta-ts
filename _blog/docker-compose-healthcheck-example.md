---
path: "/5-things-that-happen-node-require"
date: "14/02/2019"
title: "Docker compose healthcheck example"
posttype: "blog"
category: "javascript"
description: ""
---

Here's a docker-compose.yml where we have three services: a frontend service, a backend service and a db where

- The backend depends on the db being ready
- the frontend depends on the backend service being ready

```yml
services:
  db:
    image: postgres:18
    container_name: db
    environment:
      POSTGRES_USER: hjkl
      POSTGRES_PASSWORD: hjkl
      POSTGRES_DB: hjkl
    volumes:
      - data:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U wyrm -d wyrm"]
      interval: 5s
      timeout: 5s
      retries: 5
    restart: unless-stopped
  api:
    image: node:20-alpine
    container_name: app_api
    command: >
      sh -c "node -e \"
        const http = require('http');
        const server = http.createServer((req, res) => {
          if (req.url === '/health') {
            res.writeHead(200);
            res.end('ok');
            return;
          }
          res.writeHead(200);
          res.end('Hello from the API');
        });
        server.listen(8080);
      \""
    ports:
      - "8080:8080"
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://localhost:8080/health > /dev/null 2>&1"]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 30s
    depends_on:
      - db
    restart: unless-stopped

  app:
    image: node:20-alpine
    container_name: app_frontend
    depends_on:
      api:
        condition: service_healthy
    command: ["node", "-e", "console.log('app started'); setInterval(() => {}, 1000)"]
    restart: unless-stopped
volumes:
  data:

```
[Here](https://gist.github.com/nkhil/28fbf84b69f58316a7e8682e95c018d0) is a Github gist in case its easier.

> Using CMD-SHELL runs the command configured as a string using the container's default shell (/bin/sh for Linux)

^ This is from [Docker docs, see here](https://docs.docker.com/reference/compose-file/services/#healthcheck).

We're also using `wget -qO-` to make a request to `localhost:8080` as part of the api's healthcheck. We could alternatively use `cURL`, but the `node:20-alpine` image [does not ship with cURL](https://stackoverflow.com/a/64300621/749512), so you will need to install it first.

Breaking down the wget command:

- `wget -qO- http://localhost:8080/health` makes an HTTP GET request to /health on the API inside the container
-  -q = quiet, don't print progress/banner
-  O- = write the response body to stdout instead of a file
- > /dev/null 2>&1 = discard all output (stdout and stderr) so the healthcheck is silent. Note that output is separate to exit code.

If wget succeeds (HTTP 200 to /health), it exits with code 0 and our api container is marked healthy.

If the request fails (connection refused, HTTP 4xx/5xx, init-server not yet up etc), wget exits with a non-zero code, our container is marked unhealthy.
