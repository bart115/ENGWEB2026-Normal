# ENGWEB2026 Normal - Exercicio 1

API de dados sobre jogos de tabuleiro.

## Persistencia

O dataset original `../jogos.json` foi convertido para `data/jogos.json`, trocando o campo `id` de cada jogo por `_id`.

O script usado para essa transformacao e:

```bash
node prepare-dataset.js
```

Base de dados MongoDB:

- database: `jogostabuleiro`
- collection: `jogos`

## Execucao local

Com MongoDB local a correr:

```bash
npm i
npm start
```

A API fica disponivel em:

```txt
http://localhost:17000
```

Swagger:

```txt
http://localhost:17000/api-docs
```

## Execucao com Docker

```bash
docker compose up --build
```

## Rotas implementadas

```txt
GET    /jogos
GET    /jogos/:id
GET    /jogos?editora=EEEE
GET    /autores
GET    /categorias
POST   /jogos
DELETE /jogos/:id
PUT    /jogos/:id
GET    /api-docs
```
