# ENGWEB2026 Normal

Resolucao do teste de Engenharia Web.

## Estrutura

```txt
ex1/  API de dados sobre jogos de tabuleiro
ex2/  API de dados para a lista de leituras e frontend servido por Nginx
```

## Exercicio 1

Base de dados:

```txt
database: jogostabuleiro
collection: jogos
```

O dataset `jogos.json` foi preparado com `ex1/prepare-dataset.js`, convertendo o campo `id` do jogo para `_id`.

Execucao:

```bash
cd ex1
npm i
npm start
```

Ou com Docker:

```bash
cd ex1
docker compose up --build
```

API:

```txt
http://localhost:17000/jogos
http://localhost:17000/api-docs
```

As queries pedidas estao em:

```txt
ex1/queries.txt
```

## Exercicio 2

Base de dados:

```txt
database: listaleituras
collection: livros
```

O modelo foi derivado do ficheiro `index.html`:

```txt
titulo, autor, paginas, genero, lido
```

Execucao local da API:

```bash
cd ex2
npm i
npm start
```

Execucao completa com Docker:

```bash
cd ex2
docker compose up --build
```

Servicos:

```txt
API:      http://localhost:19020/api/livros
Frontend: http://localhost:19021
MongoDB:  interno ao docker-compose, sem porta exposta
```

Endpoints:

```txt
GET    /api/livros
GET    /api/livros?search=X
POST   /api/livros
PUT    /api/livros/:id
DELETE /api/livros/:id
```
