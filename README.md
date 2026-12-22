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
- [Histórias de usuário e regras de negócio](docs/user-stories.md)

## Fluxo de desenvolvimento

O desenvolvimento seguirá Gitflow, com Pull Requests e proteção das branches principais:

- `main`: versões destinadas à produção.
- `develop`: integração do desenvolvimento.
- Branches de trabalho: criadas a partir de `develop` para funcionalidades, correções e documentação.
- `release/*` e `hotfix/*`: preparação de versões e correções de produção.

## Como executar

As instruções de instalação, execução com Docker e testes serão adicionadas junto com a implementação da API.

## Licença

Este projeto é destinado a estudos e aprendizado. Fique à vontade para consultar, copiar, modificar e utilizar o código em seus próprios projetos.

## Autor

**Geovane Galan**

Estudante de Sistemas para Internet (UTFPR - Guarapuava)

[GitHub](https://github.com/geovanegalan) • [LinkedIn](https://www.linkedin.com/in/geovanegalan/)
