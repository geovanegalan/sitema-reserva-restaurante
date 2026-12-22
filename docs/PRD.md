# 📄 Product Requirements Document (PRD)

**Projeto:** Sistema de Reservas de Restaurante
**Versão:** 1.0.0
**Última atualização:** 2026-12-22

> Este documento descreve o que a API deve fazer. A organização técnica e as tecnologias estão em [architecture.md](architecture.md).

---

## 🎯 1. Visão Geral e Objetivo

**O problema:** O restaurante precisa organizar sua agenda de mesas, respeitar a capacidade e evitar reservas incompatíveis no mesmo horário.

**A solução:** Uma API para cadastro e autenticação de clientes, gestão administrativa de mesas e criação, consulta, cancelamento e conclusão de reservas por intervalo de horário.

**Como saberemos que deu certo:** Um cliente consegue reservar uma mesa compatível, consultar e cancelar suas reservas dentro das regras. A administração consegue gerir mesas e encerrar atendimentos, com histórico preservado e sem reservas sobrepostas mesmo em solicitações simultâneas.

O projeto é baseado no [desafio de Rafael Coelho](https://racoelho.com.br/listas/desafios/sistema-de-reservas-de-restaurante). Esta versão considera um único restaurante e apenas o backend.

---

## 📖 2. Glossário Ubíquo

| Termo | Significado | Não confundir com |
| --- | --- | --- |
| Visitante | Pessoa sem autenticação válida | Cliente autenticado |
| Cliente | Conta criada pelo cadastro público | Administrador |
| Administrador | Perfil que gerencia mesas e conclui atendimentos | Titular de todas as reservas |
| Mesa | Recurso identificado por número único e capacidade | Uma reserva específica |
| Status da mesa | Situação cadastral: ativa ou inativa | Disponibilidade em determinado horário |
| Disponibilidade | Resultado da agenda para um intervalo: disponível ou reservada | Status cadastral da mesa |
| Reserva | Agendamento de uma mesa para um titular e uma quantidade de pessoas | Ocupação permanente da mesa |
| Titular | Conta que criou a reserva | Qualquer usuário com acesso à consulta |
| Intervalo | Período entre início e término previsto, com duração de duas horas | Dia inteiro |
| Reserva ativa | Reserva ainda não cancelada nem concluída | Atendimento necessariamente em andamento |
| Reserva cancelada | Reserva encerrada pelo titular antes do início | Reserva concluída |
| Reserva concluída | Reserva encerrada manualmente pelo administrador após atingir o início | Conclusão automática pelo relógio |

---

## 👤 3. Atores e Permissões

| Ator | Pode | Limites |
| --- | --- | --- |
| Visitante | Cadastrar uma conta de cliente e fazer login | Não consulta mesas ou reservas sem autenticação |
| Cliente | Consultar mesas ativas e disponibilidade, criar e consultar suas reservas, cancelar suas reservas ativas antes do início | Não gerencia mesas, não consulta reservas alheias e não conclui atendimentos |
| Administrador | Consultar todas as mesas e reservas, cadastrar e atualizar mesas, desativar mesas sem reservas ativas e concluir reservas iniciadas | Não cancela reservas de terceiros; cadastro público não concede esse perfil |

A titularidade sempre vem da identidade autenticada. Ter perfil administrativo não substitui a exigência de ser titular no cancelamento. A criação de reserva usa a identidade da própria conta; reservar em nome de terceiros não faz parte desta versão.

O primeiro administrador é criado por um procedimento separado de preparação do sistema. O mecanismo será detalhado na implementação, sem adicionar uma opção administrativa ao cadastro público.

---

## 📝 4. Escopo Funcional (User Stories)

### Prioridade MoSCoW

| Prioridade | Significado nesta entrega |
| --- | --- |
| Must Have | Essencial para operar o fluxo principal com integridade |
| Should Have | Importante, mas pode entrar depois do fluxo principal, com o catálogo de mesas inicialmente estável |
| Could Have | Melhoria opcional, se houver espaço após as prioridades anteriores |
| Won't Have this time | Fora da entrega atual; não significa rejeição permanente |

**Prioridades desta entrega:** oito histórias Must Have e duas Should Have. US-05 e US-06 ficam como Should Have por serem manutenção do catálogo; continuam no escopo e mantêm todos os critérios já definidos. A conclusão manual (US-10) fica Must Have porque encerra o ciclo de reservas e permite liberar as restrições de capacidade e desativação.

Não é necessário inventar histórias para preencher todas as categorias. Nenhuma das dez histórias atuais está em Could Have ou Won't Have. Os limites da versão estão na seção 6.

Referência: [MoSCoW — Agile Business Consortium](https://www.agilebusiness.org/resource/what-is-moscow-prioritization/).

### Status e critérios

- **Ready:** história especificada e ainda não implementada; dependências técnicas ou outras histórias podem precisar ser entregues antes.
- **In Progress:** implementação em andamento.
- **Done:** critérios implementados e verificados pelos testes aplicáveis.

Todas as histórias começam em **Ready**. As caixas dos critérios permanecem desmarcadas até a implementação ser validada. Prioridade, status e resultado do teste são informações diferentes.

Uma história descreve uma capacidade do produto. Seus critérios de aceite tornam o resultado verificável. Tasks detalham depois o trabalho técnico para entregá-la, sem substituir esses critérios. Este PRD não inclui uma lista de tasks.

### Resumo das histórias

| História | Prioridade | Status | Issue |
| --- | --- | --- | --- |
| [US-01 — Cadastrar uma conta](#us-01) | Must Have | Ready | [#1](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/1) |
| [US-02 — Fazer login](#us-02) | Must Have | Ready | [#2](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/2) |
| [US-03 — Consultar mesas](#us-03) | Must Have | Ready | [#3](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/3) |
| [US-04 — Cadastrar mesa](#us-04) | Must Have | Ready | [#4](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/4) |
| [US-05 — Atualizar mesa](#us-05) | Should Have | Ready | [#5](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/5) |
| [US-06 — Desativar mesa](#us-06) | Should Have | Ready | [#6](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/6) |
| [US-07 — Criar reserva](#us-07) | Must Have | Ready | [#7](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/7) |
| [US-08 — Consultar reservas](#us-08) | Must Have | Ready | [#8](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/8) |
| [US-09 — Cancelar reserva](#us-09) | Must Have | Ready | [#9](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/9) |
| [US-10 — Concluir reserva](#us-10) | Must Have | Ready | [#10](https://github.com/geovanegalan/sitema-reserva-restaurante/issues/10) |

---

<a id="us-01"></a>

### US-01 — Cadastrar uma conta · `Must Have` · Status: `Ready`

**Como** visitante, **quero** cadastrar uma conta com nome completo, e-mail e senha **para** acessar o sistema e realizar reservas.

**Critérios de aceite:**

- [ ] **Dado** que informo nome completo, e-mail e senha válidos, **quando** solicito o cadastro, **então** uma conta de cliente é criada e a operação informa sucesso, sem autenticação automática nem emissão de token.
- [ ] **Dado** um nome completo em um único campo, **quando** o cadastro é validado, **então** os espaços no início e no fim são removidos e o resultado deve ter entre 2 e 100 caracteres, permitindo acentos, espaços, hífens e apóstrofos.
- [ ] **Dado** que falta um campo obrigatório, o e-mail é inválido ou já existe uma conta com o mesmo e-mail, **quando** solicito o cadastro, **então** recebo uma mensagem de validação e nenhuma conta é criada.
- [ ] **Dado** que informo uma senha, **quando** ela é validada, **então** deve ter no mínimo 15 caracteres e no máximo 72 bytes em UTF-8, permitindo espaços, acentos e caracteres especiais, sem exigência de combinação de maiúsculas, números ou símbolos.
- [ ] **Dado** que a senha contém espaços, inclusive nas extremidades, **quando** ela é processada, **então** seu valor é preservado exatamente como informado, sem corte ou remoção de espaços; senhas acima do limite são rejeitadas.
- [ ] **Dado** um cadastro válido, **quando** a conta é persistida e a resposta é retornada, **então** a senha é protegida por hash e nem a senha nem seu hash aparecem na resposta.
- [ ] **Dado** que tento escolher o papel de administrador pelo cadastro público, **quando** a solicitação é processada, **então** não obtenho privilégios administrativos; o primeiro administrador possui um procedimento separado de criação.

**Regras relacionadas:** [RN01](#rn01), [RN02](#rn02), [RN03](#rn03).
**Dependências funcionais:** nenhuma outra história.

---

<a id="us-02"></a>

### US-02 — Fazer login · `Must Have` · Status: `Ready`

**Como** cliente ou administrador, **quero** entrar com e-mail e senha **para** acessar as funcionalidades permitidas ao meu perfil.

**Critérios de aceite:**

- [ ] **Dado** que informo e-mail e senha corretos, **quando** faço login, **então** recebo um token associado à identidade e ao perfil da conta, sem senha nem hash na resposta.
- [ ] **Dado** que falta e-mail ou senha, **quando** solicito login, **então** a operação é rejeitada com mensagem de validação.
- [ ] **Dado** que informo credenciais incorretas, **quando** tento entrar, **então** recebo “E-mail ou senha inválidos”, sem indicação de qual campo está errado.
- [ ] **Dado** um token emitido no login, **quando** completar uma hora desde sua emissão, **então** ele deixa de autorizar operações protegidas.
- [ ] **Dado** um token expirado, **quando** preciso acessar uma operação protegida, **então** devo fazer login novamente; não há renovação automática.
- [ ] **Dado** que não envio token ou envio um token inválido ou expirado, **quando** acesso uma operação protegida, **então** o acesso é rejeitado.
- [ ] **Dado** que estou autenticado, **quando** tento executar uma operação fora das permissões do meu perfil, **então** o acesso é rejeitado.

**Regras relacionadas:** [RN01](#rn01), [RN03](#rn03), [RN04](#rn04).
**Dependências funcionais:** [US-01](#us-01).

---

<a id="us-03"></a>

### US-03 — Consultar mesas · `Must Have` · Status: `Ready`

**Como** cliente, **quero** consultar as mesas do restaurante e suas capacidades **para** escolher uma opção para minha reserva.

**Critérios de aceite:**

- [ ] **Dado** que estou autenticado como cliente ou administrador, **quando** consulto mesas, **então** cada mesa visível retorna identificador, número, capacidade e status cadastral ativa ou inativa.
- [ ] **Dado** que sou cliente, **quando** consulto mesas, **então** visualizo apenas mesas ativas; como administrador, visualizo também as inativas.
- [ ] **Dado** que não informo horário na consulta, **quando** a listagem é retornada, **então** ela apresenta a situação cadastral das mesas sem declarar disponibilidade para reserva.
- [ ] **Dado** que informo uma data e um início futuros dentro do funcionamento, **quando** consulto mesas, **então** recebo também a disponibilidade das mesas ativas para as duas horas seguintes.
- [ ] **Dado** o intervalo consultado, **quando** existe uma reserva ativa sobreposta para uma mesa, **então** ela aparece reservada nesse intervalo; sem sobreposição, aparece disponível.
- [ ] **Dado** uma mesa inativa, **quando** um administrador a consulta, **então** ela não é apresentada como disponível para reservar, mesmo sem conflitos de agenda.
- [ ] **Dado** que não há mesas visíveis para meu perfil, **quando** consulto a listagem, **então** recebo uma lista vazia.
- [ ] **Dado** um início incompatível com as regras de horário da US-07, **quando** consulto disponibilidade, **então** recebo uma mensagem de validação.

**Regras relacionadas:** [RN04](#rn04), [RN06](#rn06), [RN08](#rn08), [RN10](#rn10).
**Dependências funcionais:** [US-02](#us-02), [US-04](#us-04).

---

<a id="us-04"></a>

### US-04 — Cadastrar mesa · `Must Have` · Status: `Ready`

**Como** administrador, **quero** cadastrar uma mesa com número e capacidade **para** disponibilizá-la no restaurante.

**Critérios de aceite:**

- [ ] **Dado** que sou administrador autenticado e informo número e capacidade válidos, **quando** cadastro uma mesa, **então** ela é criada com status ativa.
- [ ] **Dado** que não sou administrador autenticado, **quando** tento cadastrar uma mesa, **então** o acesso é rejeitado.
- [ ] **Dado** um número já utilizado por outra mesa, **quando** tento cadastrar uma mesa com esse número, **então** a duplicidade é rejeitada.
- [ ] **Dado** uma capacidade, **quando** o cadastro é validado, **então** ela deve ser um número inteiro maior que zero.
- [ ] **Dado** que falta número ou capacidade ou os dados são inválidos, **quando** solicito o cadastro, **então** recebo uma mensagem de erro e nenhuma mesa é criada.

**Regras relacionadas:** [RN04](#rn04), [RN05](#rn05), [RN06](#rn06).
**Dependências funcionais:** [US-02](#us-02).

---

<a id="us-05"></a>

### US-05 — Atualizar mesa · `Should Have` · Status: `Ready`

**Como** administrador, **quero** atualizar o número e a capacidade de uma mesa **para** manter o cadastro correto.

**Critérios de aceite:**

- [ ] **Dado** que sou administrador autenticado e a mesa existe, **quando** envio número, capacidade ou ambos com valores válidos, **então** os campos informados são atualizados e os demais são preservados.
- [ ] **Dado** que mantenho o próprio número da mesa, **quando** atualizo seus dados, **então** isso é permitido; se o número pertence a outra mesa, a alteração é rejeitada.
- [ ] **Dado** que altero a capacidade, **quando** a solicitação é validada, **então** o novo valor deve ser inteiro e maior que zero.
- [ ] **Dado** que há reservas ativas para a mesa, **quando** tento reduzir sua capacidade abaixo da quantidade de pessoas de qualquer uma delas, **então** a atualização é rejeitada, inclusive se o término previsto da reserva já passou.
- [ ] **Dado** que existem apenas reservas canceladas ou concluídas, **quando** reduzo a capacidade para outro valor válido, **então** esse histórico não impede a alteração.
- [ ] **Dado** uma mesa inexistente, falta de permissão ou dados inválidos, **quando** tento atualizar, **então** recebo uma mensagem de erro sem alteração parcial dos dados.

**Regras relacionadas:** [RN04](#rn04), [RN05](#rn05), [RN13](#rn13).
**Dependências funcionais:** [US-04](#us-04).

---

<a id="us-06"></a>

### US-06 — Desativar mesa · `Should Have` · Status: `Ready`

**Como** administrador, **quero** desativar uma mesa **para** impedir novas reservas, preservando seu histórico.

**Critérios de aceite:**

- [ ] **Dado** que sou administrador autenticado e a mesa não possui reservas ativas, **quando** a desativo, **então** seu status passa para inativa e seu cadastro e histórico são preservados.
- [ ] **Dado** que a mesa possui qualquer reserva ativa, **quando** tento desativá-la, **então** a operação é rejeitada sem mudar a mesa nem cancelar reservas, mesmo que o término previsto da reserva já tenha passado.
- [ ] **Dado** uma mesa inativa, **quando** uma nova reserva é solicitada, **então** a criação da reserva é rejeitada.
- [ ] **Dado** uma mesa inexistente ou um usuário sem permissão administrativa, **quando** solicito desativação, **então** recebo uma mensagem de erro sem alteração dos dados.

**Regras relacionadas:** [RN04](#rn04), [RN06](#rn06), [RN07](#rn07), [RN13](#rn13).
**Dependências funcionais:** [US-04](#us-04).

---

<a id="us-07"></a>

### US-07 — Criar reserva · `Must Have` · Status: `Ready`

**Como** cliente autenticado, **quero** reservar uma mesa **para** determinada quantidade de pessoas e horário para planejar minha visita ao restaurante.

**Critérios de aceite:**

- [ ] **Dado** que estou autenticado e informo mesa, quantidade de pessoas e data e horário de início válidos, **quando** solicito a reserva, **então** ela é criada como ativa e vinculada à minha identidade autenticada.
- [ ] **Dado** uma mesa inexistente ou inativa, **quando** tento reservar, **então** a operação é rejeitada sem criar reserva.
- [ ] **Dado** a quantidade de pessoas, **quando** solicito a reserva, **então** ela deve ser obrigatória, inteira, maior que zero e menor ou igual à capacidade da mesa.
- [ ] **Dado** um início informado, **quando** a reserva é validada, **então** ele deve ser futuro e o término é calculado automaticamente duas horas depois; o cliente não escolhe o término.
- [ ] **Dado** o funcionamento diário das 18h às 23h no fuso America/Sao_Paulo, **quando** solicito uma reserva, **então** o início deve estar entre 18h e 21h, inclusive, e o término deve caber até as 23h.
- [ ] **Dado** uma reserva ativa da mesma mesa, **quando** o novo intervalo se sobrepõe ao dela, **então** a solicitação é rejeitada; começar exatamente no término da anterior é permitido.
- [ ] **Dado** solicitações simultâneas para a mesma mesa e intervalos incompatíveis, **quando** são processadas, **então** não são confirmadas reservas sobrepostas.
- [ ] **Dado** uma reserva confirmada, **quando** a agenda é consultada, **então** apenas seu intervalo fica bloqueado e o status cadastral da mesa permanece ativa.
- [ ] **Dado** dados inválidos, conflito ou falha na operação, **quando** a criação é rejeitada, **então** não há reserva nem alterações parciais persistidas.

**Regras relacionadas:** [RN04](#rn04), [RN06](#rn06), [RN08](#rn08), [RN09](#rn09), [RN10](#rn10).
**Dependências funcionais:** [US-02](#us-02), [US-04](#us-04).

---

<a id="us-08"></a>

### US-08 — Consultar reservas · `Must Have` · Status: `Ready`

**Como** usuário autenticado, **quero** consultar reservas **para** acompanhar os agendamentos e seus estados.

**Critérios de aceite:**

- [ ] **Dado** que sou cliente autenticado, **quando** consulto reservas, **então** recebo apenas as minhas, incluindo ativas, canceladas e concluídas, sem acesso às de outros titulares.
- [ ] **Dado** que sou administrador autenticado, **quando** consulto reservas, **então** posso visualizar todas as reservas do restaurante, nos três estados.
- [ ] **Dado** uma reserva visível, **quando** a consulta é retornada, **então** ela contém identificador da reserva, número da mesa, quantidade de pessoas, data e horário de início e término e status.
- [ ] **Dado** uma consulta administrativa, **quando** os dados são retornados, **então** cada reserva também informa identificador e nome completo do titular.
- [ ] **Dado** reservas visíveis para meu perfil, **quando** a listagem é retornada, **então** ela é ordenada pela data e pelo horário de início do mais recente para o mais antigo.
- [ ] **Dado** que não há reservas visíveis para meu perfil, **quando** consulto a listagem, **então** recebo uma lista vazia; sem autenticação válida, o acesso é rejeitado.

**Regras relacionadas:** [RN04](#rn04), [RN11](#rn11).
**Dependências funcionais:** [US-07](#us-07).

---

<a id="us-09"></a>

### US-09 — Cancelar reserva · `Must Have` · Status: `Ready`

**Como** cliente, **quero** cancelar uma reserva minha **para** liberar o horário quando não puder comparecer.

**Critérios de aceite:**

- [ ] **Dado** que sou o titular autenticado de uma reserva ativa e ainda é antes do início, **quando** solicito cancelamento, **então** o status passa para cancelada e o histórico é preservado.
- [ ] **Dado** que não sou o titular, **quando** tento cancelar uma reserva, **então** o acesso é rejeitado, mesmo que meu perfil seja administrador.
- [ ] **Dado** que o início ainda não chegou, **quando** solicito cancelamento, **então** não há antecedência mínima adicional; no instante de início ou depois dele, a operação é rejeitada.
- [ ] **Dado** uma reserva cancelada ou concluída, **quando** tento cancelá-la novamente, **então** a operação é rejeitada.
- [ ] **Dado** um cancelamento realizado, **quando** a disponibilidade é consultada, **então** aquele intervalo deixa de ser bloqueado por essa reserva, o status cadastral da mesa permanece inalterado e novas reservas seguem as regras de criação.
- [ ] **Dado** uma reserva inexistente ou um cancelamento não permitido, **quando** faço a solicitação, **então** recebo uma mensagem de erro sem alteração da reserva.

**Regras relacionadas:** [RN04](#rn04), [RN10](#rn10), [RN12](#rn12).
**Dependências funcionais:** [US-07](#us-07).

---

<a id="us-10"></a>

### US-10 — Concluir reserva · `Must Have` · Status: `Ready`

**Como** administrador, **quero** concluir uma reserva **para** registrar o encerramento do atendimento.

**Critérios de aceite:**

- [ ] **Dado** que sou administrador autenticado e uma reserva ativa já atingiu seu início, **quando** concluo o atendimento, **então** o status passa para concluída e o histórico é preservado.
- [ ] **Dado** que o atendimento terminou antes do término previsto, **quando** concluo a reserva após seu início, **então** a conclusão antecipada é permitida.
- [ ] **Dado** uma reserva que ainda não começou, **quando** tento concluí-la, **então** a operação é rejeitada.
- [ ] **Dado** que o término previsto chegou, **quando** nenhuma conclusão manual é realizada, **então** a reserva continua ativa, mas não bloqueia horários posteriores ao seu intervalo.
- [ ] **Dado** uma conclusão realizada, **quando** a disponibilidade é consultada, **então** a reserva deixa de bloquear inclusive o restante do intervalo previsto, e o status cadastral da mesa permanece inalterado.
- [ ] **Dado** uma reserva cancelada ou concluída, uma reserva inexistente ou um usuário sem permissão administrativa, **quando** a conclusão é solicitada, **então** recebo uma mensagem de erro sem alteração da reserva.

**Regras relacionadas:** [RN04](#rn04), [RN06](#rn06), [RN10](#rn10), [RN13](#rn13).
**Dependências funcionais:** [US-07](#us-07).

---

## 🛡️ 5. Regras de Negócio (Constraints)

| ID | Regra |
| --- | --- |
| <a id="rn01"></a>**RN01** | **Perfis e cadastro:** O cadastro público cria apenas clientes, sem login automático. O primeiro administrador é criado por procedimento separado de preparação do sistema. |
| <a id="rn02"></a>**RN02** | **Identificação da conta:** Nome completo em campo único, de 2 a 100 caracteres após remover espaços nas extremidades; permite acentos, espaços, hífens e apóstrofos. E-mail válido e único é obrigatório. |
| <a id="rn03"></a>**RN03** | **Senha:** Mínimo de 15 caracteres e máximo de 72 bytes em UTF-8; aceita espaços e Unicode sem regras de composição. O valor é preservado integralmente, sem corte, protegido por hash e omitido das respostas. |
| <a id="rn04"></a>**RN04** | **Acesso e sessão:** Consultas e operações de mesas e reservas exigem autenticação e respeito ao perfil e à titularidade. Token válido por uma hora, sem renovação automática. |
| <a id="rn05"></a>**RN05** | **Cadastro e capacidade da mesa:** Número único e capacidade inteira positiva. A redução de capacidade não pode tornar incompatível qualquer reserva ativa; reservas canceladas ou concluídas não restringem a redução. |
| <a id="rn06"></a>**RN06** | **Situação e disponibilidade:** Mesa é ativa ou inativa. Disponibilidade é calculada por intervalo para mesas ativas: disponível sem reserva ativa sobreposta, reservada com sobreposição. Criar, cancelar ou concluir uma reserva não muda o status cadastral da mesa. |
| <a id="rn07"></a>**RN07** | **Desativação:** Apenas administradores desativam mesas, preservando cadastro e histórico. Qualquer reserva ativa impede a desativação. Mesa inativa não recebe novas reservas. |
| <a id="rn08"></a>**RN08** | **Agenda:** Todos os dias, das 18h às 23h, no fuso America/Sao_Paulo. Reserva dura duas horas, com início futuro entre 18h e 21h, inclusive, e término calculado pelo sistema até as 23h. |
| <a id="rn09"></a>**RN09** | **Titular e ocupação:** A reserva pertence à identidade autenticada da solicitação. Quantidade de pessoas obrigatória, inteira, positiva e limitada à capacidade de uma mesa existente e ativa. Reserva confirmada nasce ativa. |
| <a id="rn10"></a>**RN10** | **Conflitos e integridade:** Reservas ativas da mesma mesa não podem se sobrepor, inclusive sob concorrência; intervalos consecutivos são permitidos. A disponibilidade consultada não garante a reserva: a criação deve assegurar a regra atomicamente. Falhas não deixam alterações parciais. |
| <a id="rn11"></a>**RN11** | **Visibilidade:** Cliente consulta apenas suas reservas; administrador consulta todas, com identificação do titular. Ambas as consultas incluem ativas, canceladas e concluídas, ordenadas pelo início decrescente, com lista vazia quando não houver resultados. |
| <a id="rn12"></a>**RN12** | **Cancelamento:** Somente o titular pode cancelar uma reserva ativa, estritamente antes do início, sem antecedência mínima adicional. O cancelamento preserva histórico e libera o intervalo; administrador não cancela reservas de terceiros. |
| <a id="rn13"></a>**RN13** | **Conclusão manual:** Somente administrador conclui reserva ativa a partir do início, inclusive antecipadamente. O término previsto não conclui automaticamente. Até a conclusão, a reserva protege capacidade e desativação, mas não bloqueia horários posteriores ao intervalo previsto. Concluída, deixa de bloquear também o restante do intervalo. |

### Limites entre horários e estados

Uma reserva das 19h às 21h impede outra das 20h às 22h, mas permite outra começando às 21h. Se o atendimento terminar às 20h e a reserva for concluída manualmente, ela deixa de bloquear o restante do intervalo. Novas reservas continuam exigindo início futuro, capacidade e funcionamento válidos.

Se chegar às 21h sem conclusão manual, a reserva continua ativa para as restrições de alteração de capacidade e desativação, mas não bloqueia horários posteriores às 21h. As datas previstas fazem parte do histórico do agendamento.

---

## 🚫 6. Fora de Escopo (Non-goals)

- Frontend e aplicativos móveis.
- Pagamentos, notificações e integrações externas.
- Múltiplos restaurantes ou unidades.
- Recuperação de senha, confirmação de e-mail e renovação automática de sessão.
- Alteração de reservas e reservas em nome de terceiros.
- Cancelamento administrativo de reservas alheias.
- Exclusão física ou reativação de mesas e exclusão do histórico de reservas.
- Conclusão automática, lista de espera e classificação de ausência.

Esses itens não geram novas histórias ou compromisso de entrega nesta versão. Implantação em produção será planejada separadamente.

---

## ⚙️ 7. Requisitos Não Funcionais (Qualidade)

| ID | Requisito | Evidência esperada |
| --- | --- | --- |
| RNF01 | Segurança e privacidade | Autenticação, perfil e titularidade verificados; senhas, hashes e tokens omitidos dos logs; respostas sem senha ou hash e sem detalhes internos de falha |
| RNF02 | Integridade | Sem reservas sobrepostas ou alterações parciais; regras preservadas também quando criação, alteração de capacidade e desativação disputarem a mesma mesa |
| RNF03 | Validação e respostas | Dados inválidos, recursos inexistentes, falta de autenticação, falta de permissão e conflitos recebem respostas consistentes e distinguíveis |
| RNF04 | Testes verificáveis | Cenários positivos e negativos dos critérios, limites de horário, isolamento entre contas e concorrência cobertos por testes aplicáveis |
| RNF05 | Ambiente reproduzível | Instruções de execução, preparação do banco e testes conferidas em ambiente novo, sem segredos versionados |

Não há metas numéricas de cobertura, carga ou latência nesta versão. As escolhas de ferramentas ficam em [architecture.md](architecture.md).

---

## 🛠️ 8. Histórico

| Data | Versão | O que mudou |
| --- | --- | --- |
| 2026-12-22 | 1.0.0 | Consolidação das dez histórias e regras em PRD, com critérios Dado/Quando/Então, prioridades MoSCoW e vínculos com as issues |

### Organização no GitHub

Cada história corresponde a uma issue com o mesmo identificador, critérios e referências às regras. Labels separam tipo, prioridade, estado e área:

- Tipo: `type:user-story`.
- Prioridade: `priority:must-have`, `priority:should-have`, `priority:could-have`, `priority:wont-have`.
- Estado: `status:ready`, `status:in-progress`, `status:done`.
- Área: `area:auth`, `area:tables`, `area:reservations`.
- Revisão de prioridade: `priority:review`, disponível para futuras histórias cuja classificação ainda precise de revisão.

Uma issue deve ter uma prioridade MoSCoW e um estado por vez. `priority:review` é um marcador complementar. Fechar a issue e marcar Done exige verificar os critérios; escrever o PRD ou criar a issue não conclui a história. As classificações de prioridade devem permanecer alinhadas entre o PRD e as issues.

As dez histórias estão priorizadas e aguardam implementação. Atualizar e desativar mesas permanecem Should Have nesta entrega.

