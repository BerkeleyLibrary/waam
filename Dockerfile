FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS base

RUN apk --no-cache upgrade && apk --no-cache add ca-certificates \
    && addgroup -Sg 40023 waam && adduser -Su 40023 -G waam waam \
    && install -d -o waam -g waam /usr/src/app /opt/app/artifacts
WORKDIR /usr/src/app
USER waam

FROM base AS client
COPY --chown=waam client/package*.json ./
RUN npm ci --ignore-scripts
COPY --chown=waam client/ ./
ARG REACT_APP_GOOGLE_ANALYTICS_ACCOUNT_ID
ARG REACT_APP_GOOGLE_MAPS_API_KEY
RUN npm run build

FROM base AS server
COPY --chown=waam package*.json ./
RUN npm ci --omit=dev --ignore-scripts

FROM base
USER root
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
USER waam
ENV NODE_ENV=production PATH=/usr/src/app/bin:$PATH
COPY --from=server /usr/src/app/node_modules ./node_modules
COPY --from=client /usr/src/app/build ./client/build
COPY package.json server.js initDockerSecrets.js ./
COPY server/ ./server/
COPY bin/ ./bin/
RUN ln -s /opt/app/artifacts artifacts
ENTRYPOINT ["entrypoint"]
CMD ["node", "server.js"]
