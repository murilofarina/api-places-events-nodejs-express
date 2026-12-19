# API de Estabelecimentos e Eventos

API REST desenvolvida em Node.js, TypeScript e Express para consultar e cadastrar estabelecimentos e eventos. Os dados iniciais são armazenados em arquivos JSON na pasta `src/data`.

## Tecnologias

- Node.js
- TypeScript
- Express
- CORS
- Arquivos JSON

## Pré-requisitos

- Node.js
- npm

## Instalação

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto com a porta de execução:

```env
PORT=3000
```

## Executando

Modo de desenvolvimento:

```bash
npm run start:dev
```

Modo de desenvolvimento com reinicialização automática:

```bash
npm run start:watch
```

A API ficará disponível em:

```text
http://localhost:3000/api
```

Substitua `3000` caso tenha informado outra porta no arquivo `.env`.

## Base URL

Todas as rotas utilizam o prefixo `/api`:

```text
/api/places
/api/events
```

## Endpoints

### Locais

#### Listar locais

```http
GET /api/places
```

Retorna todos os estabelecimentos.

Exemplo de resposta:

```json
[
  {
    "id": 1,
    "name": "Brasa & Companhia",
    "category": "Restaurant",
    "city": "Presidente Prudente",
    "priceRange": 3,
    "features": {
      "poolTable": false,
      "liveMusic": false,
      "outdoorArea": false,
      "parking": false,
      "danceFloor": false
    },
    "statistics": {
      "rating": 3.7,
      "reviews": 293,
      "popularity": 66
    }
  }
]
```

#### Buscar local por ID

```http
GET /api/places/:id
```

Exemplo:

```bash
curl http://localhost:3000/api/places/1
```

Se o ID não existir, a API retorna `204 No Content`.

#### Criar local

```http
POST /api/places
Content-Type: application/json
```

Corpo da requisição:

```json
{
  "id": 31,
  "name": "Novo Estabelecimento",
  "category": "Restaurant",
  "city": "Presidente Prudente",
  "priceRange": 2,
  "features": {
    "poolTable": true,
    "liveMusic": true,
    "outdoorArea": true,
    "parking": true,
    "danceFloor": false
  },
  "statistics": {
    "rating": 4.5,
    "reviews": 10,
    "popularity": 80
  }
}
```

Exemplo:

```bash
curl -X POST http://localhost:3000/api/places \
  -H "Content-Type: application/json" \
  -d '{
    "id": 31,
    "name": "Novo Estabelecimento",
    "category": "Restaurant",
    "city": "Presidente Prudente",
    "priceRange": 2,
    "features": {
      "poolTable": true,
      "liveMusic": true,
      "outdoorArea": true,
      "parking": true,
      "danceFloor": false
    },
    "statistics": {
      "rating": 4.5,
      "reviews": 10,
      "popularity": 80
    }
  }'
```

Resposta de sucesso:

```json
{
  "message": "success"
}
```

#### Atualizar estatísticas de um local

```http
PATCH /api/places/:id
Content-Type: application/json
```

Esta operação substitui o objeto `statistics` do local.

Exemplo:

```bash
curl -X PATCH http://localhost:3000/api/places/1 \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 4.8,
    "reviews": 320,
    "popularity": 90
  }'
```

Resposta de sucesso:

```json
{
  "id": 1,
  "name": "Brasa & Companhia",
  "category": "Restaurant",
  "city": "Presidente Prudente",
  "priceRange": 3,
  "features": {
    "poolTable": false,
    "liveMusic": false,
    "outdoorArea": false,
    "parking": false,
    "danceFloor": false
  },
  "statistics": {
    "rating": 4.8,
    "reviews": 320,
    "popularity": 90
  }
}
```

#### Excluir local

```http
DELETE /api/places/:id
```

Exemplo:

```bash
curl -X DELETE http://localhost:3000/api/places/1
```

Resposta de sucesso:

```json
{
  "message": "deleted"
}
```

### Eventos

#### Listar eventos

```http
GET /api/events
```

Retorna todos os eventos cadastrados.

Exemplo de resposta:

```json
[
  {
    "id": 1,
    "placeId": 1,
    "name": "Noite da Parrilla Argentina",
    "category": "Gastronomy",
    "date": "2027-01-08",
    "time": "20:00",
    "price": 120,
    "capacity": 80
  }
]
```

#### Criar evento

```http
POST /api/events
Content-Type: application/json
```

Corpo da requisição:

```json
{
  "id": 61,
  "placeId": 1,
  "name": "Noite Especial",
  "category": "Gastronomy",
  "date": "2027-03-10",
  "time": "20:00",
  "price": 100,
  "capacity": 50
}
```

Exemplo:

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "id": 61,
    "placeId": 1,
    "name": "Noite Especial",
    "category": "Gastronomy",
    "date": "2027-03-10",
    "time": "20:00",
    "price": 100,
    "capacity": 50
  }'
```

Resposta de sucesso:

```json
{
  "message": "success"
}
```

## Modelos

### Place

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | `number` | Identificador do estabelecimento |
| `name` | `string` | Nome |
| `category` | `string` | Categoria, por exemplo `Restaurant`, `Bar` ou `Cafe` |
| `city` | `string` | Cidade |
| `priceRange` | `number` | Faixa de preço |
| `features` | `object` | Recursos disponíveis no estabelecimento |
| `statistics` | `object` | Avaliação, quantidade de avaliações e popularidade |

### Event

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | `number` | Identificador do evento |
| `placeId` | `number` | Identificador do estabelecimento |
| `name` | `string` | Nome do evento |
| `category` | `string` | Categoria do evento |
| `date` | `string` | Data no formato `YYYY-MM-DD` |
| `time` | `string` | Horário no formato `HH:mm` |
| `price` | `number` | Preço |
| `capacity` | `number` | Capacidade máxima |

## Códigos de resposta

| Código | Significado |
|---|---|
| `200 OK` | Recurso encontrado ou operação concluída |
| `201 Created` | Recurso criado |
| `204 No Content` | Recurso não encontrado ou sem conteúdo |
| `400 Bad Request` | Requisição inválida ou recurso inexistente |

## Persistência

- Os dados são carregados de `src/data/places.json` e `src/data/events.json`.
- A exclusão de locais grava a nova lista em `src/data/places.json`.
- Novos locais e eventos permanecem em memória durante a execução do processo e não são gravados nos arquivos JSON.
- A atualização das estatísticas altera o local em memória, mas não persiste a alteração no arquivo JSON.
- Reiniciar o servidor recarrega os dados originais dos arquivos.

## Estrutura do projeto

```text
src/
├── controllers/   # Entrada das requisições HTTP
├── data/          # Dados iniciais em JSON
├── models/        # Interfaces dos modelos
├── repositories/  # Acesso aos dados
├── routes/        # Definição das rotas
├── services/      # Regras das operações
└── utils/         # Funções auxiliares
```
