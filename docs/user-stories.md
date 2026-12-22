# Histórias de usuário e regras de negócio

Histórias de usuário, regras de negócio e tarefas de implementação do backend, com base no [desafio de Rafael Coelho](https://racoelho.com.br/listas/desafios/sistema-de-reservas-de-restaurante).

## Histórias de usuário

### US-01 — Cadastrar uma conta

**Status:** definida; implementação pendente.

Como visitante, quero cadastrar uma conta com nome completo, e-mail e senha para poder acessar o sistema e realizar reservas.

**Critérios de aceite**

- Nome completo, e-mail e senha são obrigatórios.
- O nome completo é informado em um único campo e deve ter entre 2 e 100 caracteres após remover espaços no início e no fim.
- O nome completo aceita acentos, espaços, hífens e apóstrofos.
- O e-mail precisa ter formato válido e ser único no sistema.
- A senha deve ter no mínimo 15 caracteres.
- A senha aceita espaços, acentos e caracteres especiais, sem exigir combinações de maiúsculas, números ou símbolos.
- A senha é preservada exatamente como informada, incluindo espaços no início e no fim.
- A senha é armazenada com hash e não aparece nas respostas da API.
- O cadastro público cria apenas contas de cliente, sem permitir escolher o papel de administrador.
- O sistema informa quando o cadastro é concluído ou quando os dados são inválidos, incluindo e-mail já utilizado.
- O cadastro cria a conta sem autenticar o usuário nem emitir um token. O usuário deve fazer login separadamente para receber o token de acesso.

**Restrição técnica:** como o projeto utiliza bcrypt, senhas acima de 72 bytes em UTF-8 devem ser rejeitadas com uma mensagem de validação, sem truncamento. Caracteres acentuados e outros caracteres Unicode podem ocupar mais de um byte.

### US-02 — Fazer login

**Status:** definida; implementação pendente.

Como cliente ou administrador, quero entrar com e-mail e senha para acessar as funcionalidades permitidas ao meu perfil.

**Critérios de aceite**

- E-mail e senha são obrigatórios.
- Credenciais corretas retornam um token JWT associado à identidade e ao perfil da conta.
- Credenciais incorretas retornam a mensagem "E-mail ou senha inválidos", sem indicar qual campo está errado.
- O token tem validade de uma hora a partir de sua emissão.
- O token não é renovado automaticamente. Após a expiração, é necessário fazer login novamente para receber outro token.
- Rotas protegidas rejeitam requisições sem token, com token inválido ou com token expirado.
- A autenticação não concede acesso a operações fora das permissões do perfil.
- A senha e seu hash não aparecem nas respostas da API.

### US-03 — Consultar mesas

**Status:** definida; implementação pendente.

Como cliente, quero consultar as mesas do restaurante e suas capacidades para escolher uma opção para minha reserva.

**Critérios de aceite**

- A consulta de mesas é permitida apenas para usuários autenticados, sejam clientes ou administradores.
- A listagem retorna identificador, número, capacidade e status (ativa ou inativa) de cada mesa.
- Clientes visualizam apenas mesas ativas; mesas inativas não aparecem para esse perfil.
- Administradores visualizam todas as mesas, incluindo as inativas.
- Sem informar um horário, a consulta retorna a situação cadastral da mesa, sem indicar disponibilidade para reserva.
- Ao informar a data e o horário de início desejados, a consulta também retorna a disponibilidade das mesas ativas para as duas horas seguintes, respeitando as regras de horário da US-07.
- Uma mesa ativa fica disponível para o intervalo consultado quando não há reserva ativa sobreposta; caso contrário, fica reservada naquele intervalo.
- Mesas inativas não são apresentadas como disponíveis para reserva, mesmo sem conflitos na agenda.
- Quando não houver mesas visíveis para o perfil, a consulta retorna uma lista vazia.

### US-04 — Cadastrar mesa

**Status:** definida; implementação pendente.

Como administrador, quero cadastrar uma mesa com número e capacidade para disponibilizá-la no restaurante.

**Critérios de aceite**

- Apenas administradores autenticados podem cadastrar mesas.
- Número e capacidade são obrigatórios.
- Cada mesa possui um número único no restaurante; números já utilizados são rejeitados.
- A capacidade deve ser um número inteiro maior que zero.
- A mesa é criada com status ativa.
- Dados inválidos são rejeitados sem cadastrar a mesa.

### US-05 — Atualizar mesa

**Status:** definida; implementação pendente.

Como administrador, quero atualizar o número e a capacidade de uma mesa para manter o cadastro correto.

**Critérios de aceite**

- Apenas administradores autenticados podem atualizar mesas.
- É possível alterar o número, a capacidade ou ambos, preservando os campos não informados.
- O número deve continuar único; manter o próprio número da mesa é permitido.
- A capacidade deve continuar sendo um número inteiro maior que zero.
- A capacidade não pode ser reduzida abaixo da quantidade de pessoas de qualquer reserva ativa da mesa.
- Reservas canceladas ou concluídas não impedem a redução da capacidade.
- Mesa inexistente retorna uma mensagem de erro.
- Uma atualização rejeitada não altera os dados da mesa.

### US-06 — Desativar mesa

**Status:** definida; implementação pendente.

Como administrador, quero desativar uma mesa para impedir novas reservas, preservando seu histórico.

**Critérios de aceite**

- Apenas administradores autenticados podem desativar mesas.
- A mesa só pode ser desativada quando não possuir nenhuma reserva ativa.
- Uma desativação permitida altera o status da mesa para inativa, mantendo seu cadastro e o histórico das reservas anteriores.
- Mesas inativas não podem receber novas reservas.
- A tentativa de desativar uma mesa com reserva ativa é rejeitada, sem alterar a mesa ou cancelar reservas automaticamente.
- Mesa inexistente retorna uma mensagem de erro.

### US-07 — Criar reserva

**Status:** definida; implementação pendente.

Como cliente autenticado, quero reservar uma mesa para determinada quantidade de pessoas e horário para planejar minha visita ao restaurante.

**Critérios de aceite**

- O titular da reserva é o usuário autenticado que faz a solicitação.
- A quantidade de pessoas é obrigatória, inteira, maior que zero e não pode ultrapassar a capacidade da mesa.
- A mesa precisa existir e estar ativa.
- O início da reserva precisa ser futuro e respeitar o funcionamento do restaurante.
- Uma reserva confirmada é criada com status ativa.
- Conflitos e dados inválidos são rejeitados sem criar a reserva.
- Cada reserva possui um horário de início e um horário de término, sendo o término posterior ao início.
- A duração de cada reserva é fixa em duas horas.
- O cliente informa a data e o horário de início; o sistema calcula automaticamente o término duas horas depois. O cliente não escolhe o horário de término.
- O restaurante funciona todos os dias, das 18h às 23h, no fuso `America/Sao_Paulo`.
- A reserva deve estar inteiramente dentro do período de funcionamento: o início pode ocorrer das 18h às 21h, inclusive, e o término não pode ultrapassar as 23h.
- Reservas ativas da mesma mesa não podem ter intervalos de horário sobrepostos.
- A regra de não sobreposição deve ser mantida mesmo quando houver solicitações simultâneas para a mesma mesa.
- Uma nova reserva pode começar exatamente no horário de término da anterior, sem intervalo obrigatório entre elas.
- A existência de uma reserva não bloqueia outros horários da mesma mesa que não se sobreponham ao intervalo reservado.
- Criar uma reserva não altera o status cadastral da mesa, que permanece ativa. A disponibilidade é calculada para cada intervalo consultado.

### US-08 — Consultar reservas

**Status:** definida; implementação pendente.

Como usuário autenticado, quero consultar reservas para acompanhar os agendamentos e seus estados.

**Critérios de aceite**

- Apenas usuários autenticados podem consultar reservas.
- Clientes consultam apenas suas próprias reservas, sem acesso às reservas de outros clientes.
- Administradores podem consultar todas as reservas do restaurante.
- A consulta inclui reservas ativas, canceladas e concluídas, respeitando a visibilidade de cada perfil.
- Cada reserva retorna seu identificador, número da mesa, quantidade de pessoas, data e horário de início e término e status.
- Para administradores, cada reserva também retorna o identificador e o nome completo do titular.
- A listagem é ordenada pela data e pelo horário de início, do mais recente para o mais antigo.
- Quando não houver reservas visíveis para o perfil, a consulta retorna uma lista vazia.

### US-09 — Cancelar reserva

**Status:** definida; implementação pendente.

Como cliente, quero cancelar uma reserva minha para liberar o horário quando não puder comparecer.

**Critérios de aceite**

- Apenas o titular autenticado pode cancelar a reserva. O perfil de administrador não permite cancelar reservas de outros titulares.
- A reserva precisa estar ativa.
- O cancelamento é permitido somente antes do horário de início, sem antecedência mínima adicional. No horário de início ou depois dele, a operação é rejeitada.
- O cancelamento altera o status para cancelada e preserva o histórico da reserva.
- O intervalo cancelado deixa de bloquear novas reservas, que continuam sujeitas às validações de criação.
- O status cadastral da mesa permanece inalterado.
- Reservas canceladas ou concluídas não podem ser canceladas novamente.
- Reserva inexistente ou cancelamento não permitido retorna uma mensagem de erro, sem alterar a reserva.

### US-10 — Concluir reserva

**Status:** definida; implementação pendente.

Como administrador, quero concluir uma reserva para registrar o encerramento do atendimento.

**Critérios de aceite**

- Apenas administradores autenticados podem concluir reservas.
- A conclusão é manual. A chegada do horário de término previsto não altera automaticamente o status: a reserva permanece ativa até o administrador concluir.
- Uma reserva ativa cujo término previsto já passou não bloqueia horários posteriores a esse término.
- A reserva precisa estar ativa e seu horário de início já deve ter sido atingido.
- A conclusão é permitida antes do término previsto quando o atendimento termina antecipadamente. Reservas que ainda não começaram não podem ser concluídas.
- A conclusão altera o status para concluída, preservando o histórico da reserva.
- A reserva concluída deixa de bloquear a disponibilidade, inclusive no restante do intervalo previsto em caso de conclusão antecipada. Novas reservas continuam sujeitas às validações de criação.
- O status cadastral da mesa permanece inalterado.
- Reservas canceladas ou concluídas não podem ser concluídas novamente.
- Reserva inexistente ou conclusão não permitida retorna uma mensagem de erro, sem alterar a reserva.

## Regras de negócio

### Contas e acesso

- O cadastro público cria apenas clientes.
- O primeiro administrador é criado por um procedimento separado de configuração do sistema. Os detalhes desse procedimento serão definidos posteriormente.

### Mesas e disponibilidade

- O status cadastral da mesa é ativa ou inativa.
- A disponibilidade de uma mesa ativa é calculada por intervalo: disponível quando não há reserva ativa sobreposta, ou reservada quando há conflito.
- Uma reserva não bloqueia a mesa fora de seu intervalo. Mesas inativas não recebem reservas.

### Encerramento de reservas

- Reservas não são concluídas automaticamente ao chegar ao término previsto.
- Até a conclusão manual, a reserva continua ativa para as regras de redução de capacidade e desativação da mesa, mas bloqueia disponibilidade apenas dentro do intervalo previsto.
