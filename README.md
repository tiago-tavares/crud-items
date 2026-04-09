# CRUD Items API

API REST com [NestJS](https://nestjs.com), [Prisma](https://www.prisma.io) e PostgreSQL. Inclui módulos **users** e **items**, documentação **Swagger** em `/api` e hash de senha com bcryptjs.

## Requisitos

- Node.js 20+ (recomendado)
- PostgreSQL acessível (local ou hospedado, ex.: Neon)

## Configuração

1. Clone o repositório e instale dependências:

```bash
npm install
```

2. Variáveis de ambiente:

```bash
cp .env.example .env
```

Edite `.env` e defina `DATABASE_URL` com a URL real do seu banco. **Nunca commite o ficheiro `.env`** (já está no `.gitignore`).

3. Prisma (gera o cliente em `generated/prisma` e aplica migrações):

```bash
npx prisma generate
npx prisma migrate deploy
```

Em desenvolvimento local, pode usar `npx prisma migrate dev` em vez de `deploy`.

## Executar

```bash
# desenvolvimento (watch)
npm run start:dev

# produção (após build)
npm run build
npm run start:prod
```

- API: [http://localhost:3000](http://localhost:3000) — rota raiz responde `API online`
- Swagger: [http://localhost:3000/api](http://localhost:3000/api)

## Estrutura principal

| Pasta / ficheiro | Função |
|------------------|--------|
| `src/main.ts` | Arranque do servidor e Swagger |
| `src/app.module.ts` | Módulo raiz |
| `src/database/` | `PrismaService` e `PrismaModule` |
| `src/users/` | CRUD de utilizadores |
| `src/items/` | CRUD de itens |
| `prisma/schema.prisma` | Modelos e base de dados |

O cliente Prisma gerado fica em `generated/prisma` (ignorado pelo Git); cada clone precisa de `npx prisma generate`.

## Testes

```bash
npm run test
npm run test:e2e
```

## Licença

UNLICENSED (ajuste conforme o seu projeto).
