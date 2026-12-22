# Arquitetura

O backend será um monólito modular em camadas: uma única aplicação, organizada por funcionalidade e com responsabilidades separadas.

A implementação usará funções e tipos/interfaces do TypeScript.

## Organização por módulos

Os módulos iniciais serão:

| Módulo | Responsabilidade |
| --- | --- |
| `auth` | Autenticação e acesso às rotas protegidas |
| `users` | Dados e cadastro de usuários |
| `tables` | Gestão de mesas |
| `reservations` | Gestão de reservas |

Nesta etapa, apenas o módulo `health` está implementado, com o endpoint `GET /health`. Os módulos de negócio serão adicionados conforme as histórias do PRD.

As histórias e regras de cada módulo estão no [PRD](PRD.md).

## Camadas

| Camada | Responsabilidade |
| --- | --- |
| Routes e schemas | Definir endpoints, validar entradas com Zod e aplicar os hooks de autenticação |
| Controllers | Receber os dados HTTP, chamar os serviços e enviar respostas |
| Services | Executar as regras de negócio |
| Repositories | Consultar e alterar o PostgreSQL por meio do Prisma |

```mermaid
flowchart LR
    Routes[Routes e schemas] --> Controllers
    Controllers --> Services
    Services --> Repositories
    Repositories --> DB[(PostgreSQL / Prisma)]
```

Cada módulo terá as camadas de que precisar. Os serviços poderão receber dependências como parâmetros para facilitar os testes.

## Estrutura prevista

Os arquivos serão agrupados por módulo, em vez de manter pastas globais com todos os controllers, serviços e repositories.

| Local | Conteúdo |
| --- | --- |
| `src/modules/` | Módulos e suas camadas |
| `src/shared/` | Configuração, erros e recursos compartilhados |
| `src/app.ts` | Construção da aplicação Fastify |
| `src/server.ts` | Inicialização do servidor |
| `prisma/` | Schema e migrations |
| `tests/` | Testes de integração |

O módulo `health` contém sua rota e o schema de resposta. As demais camadas entram conforme houver regras e persistência a organizar.

`src/shared/config/env.ts` valida o ambiente com Zod. `src/shared/http/error-handler.ts` centraliza respostas de validação, rotas inexistentes e falhas internas. A construção da aplicação não abre conexões nem inicia o servidor; `server.ts` carrega o ambiente, inicia a escuta e trata o encerramento.

## Testes e ambiente

Jest será utilizado nos testes unitários e de integração. A separação entre a construção da aplicação e a inicialização do servidor permitirá testar as rotas com `app.inject()` do Fastify.

PostgreSQL será o banco de dados, acessado pelo Prisma. Docker Compose será utilizado para executar a API e o banco. Os testes de integração utilizarão um banco isolado.

A base atual usa Node.js 24, módulos ESM e TypeScript 6. Jest com ts-jest executa os testes TypeScript; a verificação de tipos também é feita separadamente. Os comandos estão no [README](../README.md#verificações).
