# 🍽️ Sistema de Reservas de Restaurante

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![NodeJS](https://img.shields.io/badge/node.js-6DA55F.svg?style=for-the-badge&logo=node.js&logoColor=white) ![Fastify](https://img.shields.io/badge/Fastify-000000?style=flat&logo=fastify&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-black?style=flat&logo=jsonwebtokens) ![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)

API para gerenciamento de mesas e reservas de um restaurante, desenvolvida como projeto de estudo e portfólio.

## Sobre o projeto

Este projeto é uma reconstrução do [Sistema Restaurante](https://github.com/geovanegalan/sistema-restaurante), com foco em organizar melhor o backend, praticar testes automatizados e preparar um ambiente com Docker.

A proposta vem do desafio [Sistema de Reservas de Restaurante, de Rafael Coelho](https://racoelho.com.br/listas/desafios/sistema-de-reservas-de-restaurante).

As funcionalidades, regras de negócio e histórias de usuário serão detalhadas aos poucos durante o desenvolvimento.

## Tecnologias

| Área                | Tecnologias                   |
| ------------------- | ----------------------------- |
| Backend             | Node.js, TypeScript e Fastify |
| Validação           | Zod                           |
| Banco de dados      | PostgreSQL e Prisma           |
| Autenticação        | JWT e bcrypt                  |
| Testes              | Jest                          |
| Ambiente            | Docker e Docker Compose       |
| Integração contínua | GitHub Actions                |

## Arquitetura

O projeto seguirá uma arquitetura modular em camadas, usando funções e tipos/interfaces do TypeScript. Os módulos agrupam os arquivos de cada funcionalidade, separando a comunicação HTTP, as regras de negócio e o acesso ao banco.

Veja os detalhes em [Arquitetura](docs/architecture.md).

## Documentação

- [Arquitetura](docs/architecture.md)
- [PRD — Requisitos do produto](docs/PRD.md)

## Fluxo de desenvolvimento

O desenvolvimento seguirá Gitflow, com Pull Requests e proteção das branches principais:

- `main`: versões destinadas à produção.
- `develop`: integração do desenvolvimento.
- Branches de trabalho: criadas a partir de `develop` para funcionalidades, correções e documentação.
- `release/*` e `hotfix/*`: preparação de versões e correções de produção.

## Como executar

A base da API utiliza **Node.js 24** e npm. PostgreSQL, Prisma e Docker serão adicionados nas próximas etapas.

Instale as dependências a partir do lockfile:

```bash
npm ci
```

Para personalizar o ambiente, copie `.env.example` para `.env`. Os valores padrão são:

| Variável | Padrão |
| --- | --- |
| `NODE_ENV` | `development` |
| `HOST` | `127.0.0.1` |
| `PORT` | `3333` |
| `LOG_LEVEL` | `info` |

Inicie em desenvolvimento, com reinício automático:

```bash
npm run dev
```

O endpoint `GET http://127.0.0.1:3333/health` retorna:

```json
{ "status": "ok" }
```

Esse endpoint informa que a API está respondendo. As funcionalidades do PRD ainda aguardam implementação.

### Verificações

```bash
npm run check
```

O comando executa verificação de tipos, lint, testes com Jest e build. Também é possível executar `npm run typecheck`, `npm run lint`, `npm test` e `npm run build` separadamente. Para acompanhar os testes durante o desenvolvimento, utilize `npm run test:watch`.

Os testes HTTP usam `app.inject()` do Fastify, sem abrir uma porta de rede. O Jest é executado em ESM com a opção `--experimental-vm-modules` do Node.

### Executar o build

```bash
npm run build
npm start
```

O build gera os arquivos em `dist/`. Arquivos `.env`, dependências e saídas de build não são versionados.

## Licença

Este projeto é destinado a estudos e aprendizado. Fique à vontade para consultar, copiar, modificar e utilizar o código em seus próprios projetos.

## Autor

**Geovane Galan**

Estudante de Sistemas para Internet (UTFPR - Guarapuava)

[GitHub](https://github.com/geovanegalan) • [LinkedIn](https://www.linkedin.com/in/geovanegalan/)
