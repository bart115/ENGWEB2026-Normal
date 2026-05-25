#!/bin/sh

mongoimport \
  --db jogostabuleiro \
  --collection jogos \
  --file /docker-entrypoint-initdb.d/jogos.json \
  --jsonArray \
  --drop
