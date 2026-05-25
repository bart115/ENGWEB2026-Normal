# ENGWEB2026 Normal - Exercicio 2

Servico de API para suportar a interface Vue fornecida em `../index.html`.

## Engenharia reversa do frontend

O ficheiro `index.html` usa Axios para comunicar com:

```txt
GET    http://localhost:19020/api/livros
GET    http://localhost:19020/api/livros?search=X
POST   http://localhost:19020/api/livros
PUT    http://localhost:19020/api/livros/:id
DELETE http://localhost:19020/api/livros/:id
```

O modelo Mongoose derivado tem os seguintes campos:

```txt
titulo: String
autor: String
paginas: Number
genero: String
lido: Boolean
```

## Dataset inicial

O ficheiro `data/livros.json` contem 6 livros para povoar a base de dados inicialmente. A API importa estes registos automaticamente se a colecao `livros` estiver vazia.

Base de dados MongoDB:

- database: `listaleituras`
- collection: `livros`

## Execucao local da API

Com MongoDB local a correr:

```bash
npm i
npm start
```

A API fica disponivel em:

```txt
http://localhost:19020/api/livros
```

## Execucao com Docker

```bash
docker compose up --build
```

Servicos:

```txt
API:      http://localhost:19020/api/livros
Frontend: http://localhost:19021
MongoDB:  apenas na rede interna do Docker
```

## Endpoints implementados

```txt
GET    /api/livros
GET    /api/livros?search=X
POST   /api/livros
PUT    /api/livros/:id
DELETE /api/livros/:id
```
