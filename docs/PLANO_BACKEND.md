# Pako — Plano de execução do backend

**Versão:** 1.0 — planejamento aprovado em 31/12/2026  
**Período:** 01/01/2027 a 17/02/2027 (48 dias corridos)  
**Marco de backend:** 31/01/2027  
**Entrega final:** 17/02/2027  
**Equipe:** um desenvolvedor; projeto pessoal de curso.

Este plano formaliza o cronograma diário aprovado. As regras de negócio, tecnologias, restrições e pendências estão em [DECISOES_BACKEND.md](DECISOES_BACKEND.md). Seu diagnóstico de entrada é o `CONTEXTO_BACKEND.md`. O planejamento não constitui implementação do backend.

## 1. Objetivo e limites

Construir o backend funcional do vendedor e do cliente, com FastAPI, MySQL, SQLAlchemy, Alembic, Docker, JWT, SMTP, Google Maps e Telegram. Demonstrar o ciclo completo com pagamento interno simulado pelo vendedor e execução logística simulada pelo administrador, incluindo PIN recebido pelo cliente e avaliações independentes. Persistir modelos de embalagem e histórico.

Integrar toda a interface Angular prevista, adicionar painel administrativo com rotas/layout/permissões separados no mesmo projeto e publicar site, API, banco e bot. Não desenvolver aplicativo, cadastro, GPS, distribuição, remuneração ou reputação de entregadores, nem cobrança ou repasse real. Não exigir SMS.

## 2. Disponibilidade, esforço e viabilidade

| Período | Dias | Capacidade (5 h/dia) | Trabalho planejado | Reserva |
|---|---:|---:|---:|---:|
| 01/01–31/01 | 31 | 155 h | 139 h | 16 h |
| 01/02–17/02 | 17 | 85 h | 67 h | 18 h |
| **Total** | **48** | **240 h** | **206 h** | **34 h** |

A versão anterior estimava 203 h de trabalho; a opção de confirmação por PIN acrescentou 3 h, absorvidas pela reserva, que passou a 34 h. Os endpoints de dashboard foram antecipados para janeiro a fim de entregar o backend completo dentro do recorte aprovado.

Reserva de 34 h (14,2% da capacidade). A carga de cinco horas é uma média planejada, com flexibilidade; não existem apresentações intermediárias obrigatórias. O dia 17/02 é a meta final estabelecida, considerando o período provável das aulas.

### 2.1 Estimativa por etapa

| Etapa | Esforço de trabalho |
|---|---:|
| Configuração do ambiente, arquitetura e Docker | 10 h |
| Modelagem, MySQL, SQLAlchemy e Alembic | 14 h |
| Cadastro, autenticação e gerenciamento de usuários | 23 h |
| Desenvolvimento de encomendas e consultas | 14 h |
| Biblioteca de embalagens persistente | 5 h |
| Frete, Google Maps e compatibilidade de veículos | 14 h |
| Telegram, cadastro de cliente e agendamento | 25 h |
| Pagamento simulado | 5 h |
| Ciclo da entrega, endpoints administrativos e PIN | 12 h |
| Avaliações | 7 h |
| Notificações | 5 h |
| Consultas e indicadores do dashboard | 5 h |
| Integração Angular | 36 h |
| Interface administrativa | 8 h |
| Hospedagem | 10 h |
| Revisão de segurança, validações e documentação | 13 h |
| **Subtotal** | **206 h** |
| **Reserva** | **34 h** |
| **Total** | **240 h** |

As estimativas por módulo são orçamentárias; a alocação diária combina tarefas e revisão. Trabalho previsto inclui aprendizado, implementação e validação, sem somar estudo novamente.

### 2.2 Cenários e riscos de prazo

| Cenário do escopo reduzido | Estimativa aproximada com margem | Média até 17/02 |
|---|---:|---:|
| Otimista | 195 h | 4,1 h/dia |
| Realista (estimativa antes da escolha do PIN) | 239 h | 5,0 h/dia |
| Plano aprovado, com PIN e reserva ajustada | 240 h | 5,0 h/dia |
| Conservador | 290 h | 6,0 h/dia |

Na disponibilidade de 4 h/dia haveria 192 h até 17/02; a 4,5 h/dia, 216 h; a 5 h/dia, 240 h. Portanto o prazo é potencialmente viável, mas depende do recorte funcional aprovado, uso efetivo da reserva, ganho de produtividade com IA e disponibilidade de serviços externos. As estimativas são previsões de planejamento, não produtividade medida nem garantia de conclusão. Não reduzir escopo novamente sem discutir.

## 3. Aprendizado e utilização de IA

### 3.1 Ponto de partida

| Tecnologia | Conhecimento declarado |
|---|---|
| Python | Intermediário |
| FastAPI | Básico |
| APIs REST e HTTP | Intermediário |
| MySQL e SQL | Intermediário |
| Modelagem de banco de dados | Intermediário |
| SQLAlchemy | Básico |
| Alembic | Básico |
| Docker e Docker Compose | Nenhum |
| JWT e autenticação | Nenhum |
| Git e GitHub | Intermediário |
| Integração com APIs externas | Básico |
| Bots Telegram | Nenhum |
| Integração Angular com backend | Básico |
| Hospedagem em nuvem | Nenhum |

### 3.2 Distribuição diária típica (orientativa)

| Atividade | Semanas 1–2 | Semanas 3–5 | Semanas 6–8 |
|---|---:|---:|---:|
| Estudo de conceitos | 2 h | 1 h | 0,5 h |
| Implementação direta e revisão | 1,5 h | 1,5 h | 1 h |
| Implementação assistida por IA | 1 h | 2 h | 2,5 h |
| Reserva | 0,5 h | 0,5 h | 1 h |
| Total típico | 5 h | 5 h | 5 h |

Em dias com trabalho planejado abaixo de 4,5 h em janeiro ou abaixo de 4 h em fevereiro, a reserva é maior. Usar os valores diários exatos no controle de tempo. Não é necessário usar toda a reserva se a tarefa estiver concluída.

- Fundação: IA para ensino, orientação e revisão; construir operações mínimas e compreender arquitetura, banco, Docker e autenticação.
- Núcleo: aumentar gradualmente a geração assistida de modelos, schemas, CRUDs, consultas e integrações.
- Integração: usar IA intensivamente para tipos, serviços Angular, handlers, tratamento de respostas, refatoração e documentação, sempre revisando.
- Para cada trecho: explicar objetivo, transmitir contexto, pedir alterações limitadas, revisar dependências e regras, executar manualmente e registrar o resultado. Não entregar código que o desenvolvedor não consiga explicar nas partes críticas.
- Evitar enviar segredos, credenciais ou dados privados a serviços de IA. Manter estilo do projeto; priorizar reaproveitamento e evitar simulações de backend fora das operações demonstrativas aprovadas.

## 4. Visão semanal

| Semana | Período | Foco | Trabalho | Reserva | Avanço acumulado estimado |
|---|---|---|---:|---:|---:|
| Semana 1 | 01/01–03/01 | Fundação técnica | 13,5 h | 1,5 h | 6,6% |
| Semana 2 | 04/01–10/01 | Banco de dados e autenticação | 31,5 h | 3,5 h | 21,8% |
| Semana 3 | 11/01–17/01 | Encomendas, embalagens e frete | 31,5 h | 3,5 h | 37,1% |
| Semana 4 | 18/01–24/01 | Telegram, cliente e agendamento | 31,5 h | 3,5 h | 52,4% |
| Semana 5 | 25/01–31/01 | Ciclo demonstrativo, avaliações e dashboard | 31 h | 4 h | 67,5% |
| Semana 6 | 01/02–07/02 | Integração Angular | 28 h | 7 h | 81,1% |
| Semana 7 | 08/02–14/02 | Conclusão do frontend, administração e hospedagem | 28 h | 7 h | 94,7% |
| Semana 8 | 15/02–17/02 | Segurança, validação e entrega final | 11 h | 4 h | 100,0% |

O percentual acumulado é calculado pelo peso do esforço planejado concluído: horas das tarefas consideradas prontas ÷ 206 × 100. O percentual não avança automaticamente pela passagem do tempo. Se houver trabalho parcialmente concluído, estimar avanço pelas subtarefas verificadas e registrar a diferença em relação ao plano. Reservas não aumentam o percentual por si só.

## 5. Cronograma diário detalhado

As horas de cada dia somam 5 h, divididas entre trabalho planejado e reserva. A ordem das tarefas representa a sequência de execução dentro do dia. Todos os dias possuem critérios verificáveis; utilizar validação manual após a implementação correspondente.

### Semana 1 — Fundação técnica (01/01–03/01)

**Carga:** 13,5 h planejadas + 1,5 h de reserva.  
**Abordagem de aprendizado e IA:** Docker, FastAPI e arquitetura modular; IA como tutora, não como substituta da compreensão.

#### Dia 1 — 01/01/2027 — Configurar a fundação técnica

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 2,2%.

**Estudar:** FastAPI, ambientes Python, Git, monólito modular.

**Dependências:** Repositório e documentos disponíveis; verificar estrutura e branch atuais.

**Tarefas em ordem:**
1. [ ] Revisar repositório e documentação.
2. [ ] Preparar dependências e estrutura inicial.
3. [ ] Criar aplicação FastAPI mínima.
4. [ ] Verificar execução local e registrar a arquitetura.

**Resultado esperado:** API inicial; estrutura de diretórios.

**Critério de conclusão:** A aplicação inicia localmente, responde a uma requisição simples e a estrutura é explicável pelo desenvolvedor.

#### Dia 2 — 02/01/2027 — Criar ambiente em containers

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 4,4%.

**Estudar:** Docker, imagens, containers, redes e volumes.

**Dependências:** 01/01: aplicação mínima.

**Tarefas em ordem:**
1. [ ] Estudar os conceitos e comandos.
2. [ ] Criar Dockerfile e Docker Compose.
3. [ ] Configurar serviços API/MySQL.
4. [ ] Validar comunicação e persistência após reiniciar.

**Resultado esperado:** API e banco executáveis em containers.

**Critério de conclusão:** Os serviços sobem pelo Compose, a API alcança o MySQL e os dados não somem ao reiniciar.

#### Dia 3 — 03/01/2027 — Organizar configurações e iniciar modelagem

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 6,6%.

**Estudar:** Variáveis de ambiente, modelo relacional, cardinalidade e restrições.

**Dependências:** 01–02/01: ambiente funcional.

**Tarefas em ordem:**
1. [ ] Finalizar variáveis de ambiente e exemplo sem segredos.
2. [ ] Elaborar diagrama conceitual de entidades.
3. [ ] Identificar relações e restrições.
4. [ ] Levantar contas, serviços externos e opções de hospedagem.

**Resultado esperado:** Primeira modelagem conceitual e lista de dependências externas.

**Critério de conclusão:** Configuração separada do código, entidades e relacionamentos principais documentados, dependências externas identificadas.

### Semana 2 — Banco de dados e autenticação (04/01–10/01)

**Carga:** 31,5 h planejadas + 3,5 h de reserva.  
**Abordagem de aprendizado e IA:** Entender ORM, Alembic, JWT e SMTP; IA auxilia modelos e schemas, com revisão rigorosa de autenticação.

#### Dia 4 — 04/01/2027 — Implementar a base de persistência dos usuários

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 8,7%.

**Estudar:** SQLAlchemy, sessão, modelos ORM, relacionamentos.

**Dependências:** 03/01: modelo conceitual e MySQL ativo.

**Tarefas em ordem:**
1. [ ] Configurar conexão e ciclo de sessão.
2. [ ] Estudar os modelos ORM.
3. [ ] Modelar usuário, vendedor, cliente e endereço.
4. [ ] Revisar relações, chaves e restrições.

**Resultado esperado:** Modelos iniciais e conexão com o banco.

**Critério de conclusão:** Modelos relacionados corretamente, conexão e sessões funcionam; o desenvolvedor entende como o ORM representa tabelas.

#### Dia 5 — 05/01/2027 — Modelar o restante do domínio

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 10,9%.

**Estudar:** Integridade referencial, enums, estados, transações.

**Dependências:** 04/01: identidade e endereços estruturados.

**Tarefas em ordem:**
1. [ ] Modelar encomenda, pacote, convites, embalagens e pagamento demonstrativo.
2. [ ] Modelar agendamento, histórico, avaliações e PIN.
3. [ ] Definir unicidade, relações e restrições.
4. [ ] Revisar preservação da origem e separação de dados por papel.

**Resultado esperado:** Modelo de domínio inicial completo.

**Critério de conclusão:** Entidades do recorte aprovado representadas sem dependência de entregador real e com regras de integridade previstas.

#### Dia 6 — 06/01/2027 — Criar primeira migração e schemas iniciais

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 13,1%.

**Estudar:** Alembic, Pydantic e proteção de senhas.

**Dependências:** 04–05/01: modelos iniciais.

**Tarefas em ordem:**
1. [ ] Configurar Alembic e gerar primeira migração.
2. [ ] Validar criação do esquema em banco de desenvolvimento.
3. [ ] Criar schemas iniciais de usuário.
4. [ ] Configurar hash de senha e validações.

**Resultado esperado:** Migração inicial e schemas de cadastro.

**Critério de conclusão:** Banco pode ser criado pela migração; senhas não são persistidas em texto puro; schemas validam entradas básicas.

#### Dia 7 — 07/01/2027 — Implementar cadastro de vendedor

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 15,3%.

**Estudar:** Schemas condicionais PF/PJ, validações, transações.

**Dependências:** 06/01: tabelas, schemas e proteção de credenciais.

**Tarefas em ordem:**
1. [ ] Implementar cadastro PF/PJ.
2. [ ] Validar documentos, telefone, senha e campos obrigatórios.
3. [ ] Tratar duplicidades sem persistir campos incompatíveis.
4. [ ] Persistir endereço de coleta e situação da confirmação de e-mail.

**Resultado esperado:** Cadastro persistente de vendedor.

**Critério de conclusão:** PF/PJ válidos são cadastrados, duplicidades e entradas inválidas são rejeitadas, conta aguarda confirmação.

#### Dia 8 — 08/01/2027 — Implementar login e access token

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 17,5%.

**Estudar:** JWT, autenticação, dependências FastAPI.

**Dependências:** 07/01: contas persistidas.

**Tarefas em ordem:**
1. [ ] Estudar credenciais, claims e expiração.
2. [ ] Implementar login somente por e-mail e senha.
3. [ ] Gerar access token.
4. [ ] Proteger endpoints e bloquear conta não confirmada.

**Resultado esperado:** Autenticação inicial da API.

**Critério de conclusão:** Conta confirmada entra com credenciais válidas; senha incorreta, token inválido ou conta não confirmada não autorizam acesso.

#### Dia 9 — 09/01/2027 — Renovar sessões e separar acessos

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 19,7%.

**Estudar:** Refresh token, revogação, RBAC, propriedade.

**Dependências:** 08/01: autenticação inicial.

**Tarefas em ordem:**
1. [ ] Implementar renovação e encerramento de sessão.
2. [ ] Criar permissões por papel e proprietário.
3. [ ] Preparar criação segura do administrador inicial.
4. [ ] Validar acessos incompatíveis e revogação.

**Resultado esperado:** Sessões e autorização administrativa.

**Critério de conclusão:** Vendedor e administrador possuem acessos distintos; tokens revogados não renovam sessão; não há cadastro público de administrador.

#### Dia 10 — 10/01/2027 — Integrar confirmação de e-mail

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 21,8%.

**Estudar:** SMTP, desafio temporário, expiração, reenvio.

**Dependências:** 07–09/01: cadastro e autenticação; conta SMTP preparada.

**Tarefas em ordem:**
1. [ ] Configurar e validar envio de e-mail.
2. [ ] Implementar confirmação de cadastro.
3. [ ] Criar validade, uso único e reenvio controlado.
4. [ ] Iniciar solicitação de recuperação de senha.

**Resultado esperado:** Confirmação real de e-mail; recuperação iniciada.

**Critério de conclusão:** Código/prova recebida confirma a conta uma única vez; reenvio e erros são tratados; solicitação de recuperação encaminhada.

### Semana 3 — Encomendas, embalagens e frete (11/01–17/01)

**Carga:** 31,5 h planejadas + 3,5 h de reserva.  
**Abordagem de aprendizado e IA:** IA ganha participação em CRUDs, consultas, validações e integração externa.

#### Dia 11 — 11/01/2027 — Concluir gerenciamento da conta e iniciar encomendas

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 24,0%.

**Estudar:** Recuperação de senha, atualização de perfil, serviços.

**Dependências:** 07–10/01: usuários e desafios.

**Tarefas em ordem:**
1. [ ] Finalizar recuperação e alteração de senha.
2. [ ] Implementar consulta e edição de perfil/origem.
3. [ ] Validar autorização e eventual reconfirmação de e-mail.
4. [ ] Preparar serviços de encomendas.

**Resultado esperado:** Fluxos principais de conta; serviço de encomendas iniciado.

**Critério de conclusão:** Perfil, alterações e recuperação funcionam; troca de senha exige verificação adequada; rotas não expõem credencial.

#### Dia 12 — 12/01/2027 — Criar encomenda e convite

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 26,2%.

**Estudar:** UUID, sequência por vendedor, transações, convite opaco.

**Dependências:** 05–06/01: esquema; 08–11/01: vendedor autenticado.

**Tarefas em ordem:**
1. [ ] Implementar criação de encomenda.
2. [ ] Gerar UUID e código sequencial único por vendedor.
3. [ ] Validar dimensões, peso e cuidados.
4. [ ] Gerar convite individual vinculado ao pedido.

**Resultado esperado:** Encomenda persistida com código e convite.

**Critério de conclusão:** Pedido válido pertence ao vendedor correto, fica em Aguardando cliente e retorna convite sem expor endereço do cliente.

#### Dia 13 — 13/01/2027 — Consultar encomendas

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 28,4%.

**Estudar:** SQLAlchemy, paginação, filtros e ordenação estável.

**Dependências:** 12/01: encomendas persistidas.

**Tarefas em ordem:**
1. [ ] Implementar listagem.
2. [ ] Adicionar pesquisa, filtros, ordenação e total.
3. [ ] Criar endpoint de detalhes.
4. [ ] Restringir propriedade e informações por papel.

**Resultado esperado:** Listagem e detalhe funcionais.

**Critério de conclusão:** Paginação de 20 registros e filtros combinados funcionam; um vendedor não lê pedido de outro nem endereço do cliente.

#### Dia 14 — 14/01/2027 — Cancelar pedidos e iniciar biblioteca

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 30,6%.

**Estudar:** Máquina de estados, histórico e persistência de modelos.

**Dependências:** 12–13/01: pedidos e consultas.

**Tarefas em ordem:**
1. [ ] Implementar cancelamento com motivo obrigatório.
2. [ ] Registrar data e autoria e bloquear ações incompatíveis.
3. [ ] Preparar endpoints da biblioteca de embalagens.
4. [ ] Revisar dados necessários ao detalhe.

**Resultado esperado:** Cancelamento persistido; biblioteca iniciada.

**Critério de conclusão:** Pedido cancelado não retorna à lista ativa, motivo está no histórico e proprietário/estado são validados.

#### Dia 15 — 15/01/2027 — Concluir biblioteca e definir parâmetros de frete

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 32,8%.

**Estudar:** Dados padrão, escopo por vendedor, regras de tarifa e limites.

**Dependências:** 14/01: modelos iniciados; 05/01: categorias previstas.

**Tarefas em ordem:**
1. [ ] Finalizar criação, listagem e exclusão de modelos personalizados.
2. [ ] Disponibilizar três modelos padrão 10×15×20, 20×30×40 e 30×40×50 cm.
3. [ ] Definir fórmula, tarifas demonstrativas, veículos, limites fixos e regiões iniciais.
4. [ ] Documentar margens e unidades da cotação.

**Resultado esperado:** Biblioteca persistente e valores/limites aprovados para o cálculo.

**Critério de conclusão:** Padrões estão disponíveis e não são excluíveis; personalizados são isolados por vendedor; fórmula e números ficam registrados antes de implementar o cálculo.

#### Dia 16 — 16/01/2027 — Integrar Google Maps

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 35,0%.

**Estudar:** APIs externas, geocodificação, rotas e falhas.

**Dependências:** 15/01: regras; 03/01: credenciais/serviços levantados.

**Tarefas em ordem:**
1. [ ] Configurar serviços e restrições da chave.
2. [ ] Consultar origem e CEP/endereço de destino.
3. [ ] Obter distância e duração da rota.
4. [ ] Tratar falha, timeout e resultados indisponíveis.

**Resultado esperado:** Integração capaz de obter rota.

**Critério de conclusão:** Distância/duração são obtidas de uma rota de teste; falha externa não resulta em preço zero ou rota falsa.

#### Dia 17 — 17/01/2027 — Implementar simulação de frete

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 37,1%.

**Estudar:** Valores monetários, compatibilidade, unidades e cotação.

**Dependências:** 15–16/01: regras e mapas.

**Tarefas em ordem:**
1. [ ] Aplicar fórmula definida.
2. [ ] Filtrar veículos compatíveis com dimensões, peso e cuidados.
3. [ ] Criar endpoint de simulação independente.
4. [ ] Validar casos de destino/volume incompatível.

**Resultado esperado:** Simulação de frete funcional.

**Critério de conclusão:** Resposta apresenta valor e prazo estimados ou indisponibilidade corretamente; nenhuma encomenda é criada pela simulação.

### Semana 4 — Telegram, cliente e agendamento (18/01–24/01)

**Carga:** 31,5 h planejadas + 3,5 h de reserva.  
**Abordagem de aprendizado e IA:** Geração assistida de handlers e serviços, preservando o controle sobre conversas e identidade.

#### Dia 18 — 18/01/2027 — Finalizar frete e preparar o Telegram

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 39,3%.

**Estudar:** Prazo, margem de rota e fundamentos de bots.

**Dependências:** 17/01: simulação; 03/01: dependências externas.

**Tarefas em ordem:**
1. [ ] Finalizar regras de prazo e compatibilidade.
2. [ ] Criar o bot.
3. [ ] Configurar credenciais e dependências.
4. [ ] Preparar entrada segura para o ambiente local.

**Resultado esperado:** Frete concluído e bot configurado.

**Critério de conclusão:** Serviço de frete validado; bot de desenvolvimento inicia com credencial protegida.

#### Dia 19 — 19/01/2027 — Estruturar o bot

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 41,5%.

**Estudar:** python-telegram-bot, comandos, handlers, identidade.

**Dependências:** 18/01: bot configurado.

**Tarefas em ordem:**
1. [ ] Configurar aplicação do bot.
2. [ ] Implementar comando inicial.
3. [ ] Identificar usuário pelo ID Telegram.
4. [ ] Criar estrutura de conversa e menus essenciais.

**Resultado esperado:** Bot acessível e identificado.

**Critério de conclusão:** Bot responde ao usuário correto; identidade da conversa não é confundida com a de outro usuário.

#### Dia 20 — 20/01/2027 — Receber convite e cadastrar cliente

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 43,7%.

**Estudar:** Deep link, autenticação por vínculo, retomada de cadastro.

**Dependências:** 12/01: convite; 19/01: bot inicial.

**Tarefas em ordem:**
1. [ ] Interpretar link individual do pedido.
2. [ ] Validar convite, validade e disponibilidade.
3. [ ] Associar pedido ao cliente identificado.
4. [ ] Solicitar nome e telefone não verificado por SMS.

**Resultado esperado:** Fluxo de identificação por convite.

**Critério de conclusão:** Cliente acessa somente o pedido adequado ao convite; convite inválido ou expirado é rejeitado.

#### Dia 21 — 21/01/2027 — Persistir dados e perfil do cliente

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 45,9%.

**Estudar:** Estado de conversa, endereço, privacidade.

**Dependências:** 20/01: identidade e cadastro iniciados.

**Tarefas em ordem:**
1. [ ] Solicitar e validar endereço.
2. [ ] Persistir dados do cliente.
3. [ ] Implementar retomada de cadastro interrompido.
4. [ ] Disponibilizar consulta/edição essencial do perfil.

**Resultado esperado:** Cliente cadastrado de forma persistente.

**Critério de conclusão:** Dados são retomados sem perda indevida, pertencem ao cliente correto e o endereço não é exposto ao vendedor.

#### Dia 22 — 22/01/2027 — Gerar janelas de recebimento

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 48,1%.

**Estudar:** Datas, fusos, fronteiras de calendário e regras de disponibilidade.

**Dependências:** 21/01: cliente e endereço.

**Tarefas em ordem:**
1. [ ] Gerar janelas de 2 h.
2. [ ] Aplicar horário 08h–20h de segunda a sábado.
3. [ ] Respeitar antecedência de 24 h e horizonte de 7 dias.
4. [ ] Validar seleção.

**Resultado esperado:** Opções válidas de janela.

**Critério de conclusão:** Bot só aceita janelas que atendem todas as regras; datas inconsistentes são rejeitadas e exibidas de modo claro.

#### Dia 23 — 23/01/2027 — Confirmar agendamento

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 50,2%.

**Estudar:** Integridade transacional, previsão e cálculo definitivo.

**Dependências:** 16–17/01: mapa/frete; 22/01: janelas.

**Tarefas em ordem:**
1. [ ] Revalidar janela ao confirmar.
2. [ ] Registrar agendamento e datas previstas.
3. [ ] Calcular frete definitivo a partir do destino real.
4. [ ] Calcular previsão e registrar a pendência de pagamento.

**Resultado esperado:** Agendamento e cotação persistidos.

**Critério de conclusão:** Cliente confirma janela válida; vendedor vê nome, horários e valor necessários, sem endereço privado; coleta ainda não liberada.

#### Dia 24 — 24/01/2027 — Integrar agendamento e pagamento demonstrativo

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 52,4%.

**Estudar:** Orquestração de serviços, valor em servidor, simulação.

**Dependências:** 23/01: agendamento/cotação.

**Tarefas em ordem:**
1. [ ] Finalizar fluxo de convite ao agendamento.
2. [ ] Criar registro financeiro demonstrativo.
3. [ ] Preparar confirmação simulada vinculada ao vendedor.
4. [ ] Revisar fluxo sem gateway ou dinheiro real.

**Resultado esperado:** Registro demonstrativo iniciado.

**Critério de conclusão:** Cotação associada à encomenda; ação de pagamento não movimenta dinheiro e depende de proprietário/estado válidos.

### Semana 5 — Ciclo demonstrativo, avaliações e dashboard (25/01–31/01)

**Carga:** 31 h planejadas + 4 h de reserva.  
**Abordagem de aprendizado e IA:** IA auxilia endpoints e transições com revisão do PIN, autoria, privacidade e consistência.

#### Dia 25 — 25/01/2027 — Finalizar pagamento e preparar operação administrativa

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 54,6%.

**Estudar:** Idempotência, máquina de estados e autorização por papel.

**Dependências:** 24/01: registro demonstrativo; 09/01: admin.

**Tarefas em ordem:**
1. [ ] Finalizar confirmação do pagamento pelo vendedor.
2. [ ] Impedir duplicidade e valor adulterado.
3. [ ] Definir e validar transições permitidas.
4. [ ] Preparar endpoints administrativos.

**Resultado esperado:** Pagamento confirma e libera coleta.

**Critério de conclusão:** Pagamento demonstrativo aprovado uma única vez; coleta não é permitida antes de confirmação; ações administrativas são restritas.

#### Dia 26 — 26/01/2027 — Registrar coleta e gerar PIN

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 56,8%.

**Estudar:** Eventos de estado, desafio de confirmação e Telegram.

**Dependências:** 25/01: coleta liberada; 19–21/01: bot/cliente.

**Tarefas em ordem:**
1. [ ] Implementar consulta administrativa de encomendas.
2. [ ] Confirmar coleta e registrar autoria/horário.
3. [ ] Atualizar estado para Em transporte.
4. [ ] Gerar PIN protegido e enviá-lo ao cliente pelo Telegram.

**Resultado esperado:** Coleta demonstrativa e envio de PIN.

**Critério de conclusão:** Administrador autorizado registra coleta; cliente recebe o PIN; painel/API administrativa não devolve seu valor.

#### Dia 27 — 27/01/2027 — Validar PIN e concluir entrega

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 59,0%.

**Estudar:** Validade, tentativas, consumo único e transações.

**Dependências:** 26/01: coleta e PIN emitido.

**Tarefas em ordem:**
1. [ ] Validar PIN vinculado à encomenda.
2. [ ] Aplicar validade, limitação de tentativas, consumo e reenvio controlado.
3. [ ] Concluir entrega e registrar instante.
4. [ ] Bloquear cancelamento após coleta e operações duplicadas.

**Resultado esperado:** Conclusão segura da entrega demonstrativa.

**Critério de conclusão:** Somente PIN válido permite conclusão; PIN inválido/reutilizado falha; histórico registra a mudança sem expor o código.

#### Dia 28 — 28/01/2027 — Implementar avaliação do vendedor

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 61,2%.

**Estudar:** Autoria, unicidade e prazo de avaliação.

**Dependências:** 27/01: conclusão e horários efetivos.

**Tarefas em ordem:**
1. [ ] Revisar transições e dados necessários.
2. [ ] Criar serviço de avaliações.
3. [ ] Validar nota inteira 1–5, comentário opcional, autor e prazo de 24 h.
4. [ ] Implementar endpoints do vendedor.

**Resultado esperado:** Avaliação do vendedor persistida.

**Critério de conclusão:** Vendedor avalia entrega própria concluída uma vez, sem edição; nota inválida ou fora do prazo é rejeitada.

#### Dia 29 — 29/01/2027 — Integrar avaliação do cliente

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 63,3%.

**Estudar:** Handlers de avaliação e eventos de domínio.

**Dependências:** 28/01: serviço de avaliação; 19–21/01: bot.

**Tarefas em ordem:**
1. [ ] Implementar avaliação no Telegram.
2. [ ] Impedir duplicidade do mesmo autor sem bloquear o outro.
3. [ ] Disponibilizar consulta da avaliação permitida.
4. [ ] Preparar notificações associadas a eventos.

**Resultado esperado:** Duas avaliações independentes persistidas.

**Critério de conclusão:** Cliente e vendedor avaliam separadamente e consultam seus registros autorizados; reputação não é calculada.

#### Dia 30 — 30/01/2027 — Concluir notificações e iniciar dashboard

**Horas:** 4,5 h de trabalho + 0,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 65,5%.

**Estudar:** Eventos, falha de envio e agregações SQL.

**Dependências:** 23–29/01: eventos do ciclo.

**Tarefas em ordem:**
1. [ ] Finalizar avisos de agendamento, pagamento, coleta e conclusão.
2. [ ] Tratar falha e repetição de envios sem duplicar a operação.
3. [ ] Revisar eventos e histórico.
4. [ ] Iniciar consultas de indicadores.

**Resultado esperado:** Notificações e consultas iniciais.

**Critério de conclusão:** Mudanças persistidas disparam avisos relevantes; falha no envio é rastreável; indicadores não incluem dados de outro vendedor.

#### Dia 31 — 31/01/2027 — Encerrar backend e validar marco

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 67,5%.

**Estudar:** Contadores, séries temporais, integração manual.

**Dependências:** 01–30/01: módulos do backend construídos.

**Tarefas em ordem:**
1. [ ] Finalizar contadores e séries do dashboard.
2. [ ] Revisar consultas de concluídas e canceladas.
3. [ ] Executar fluxo completo com API/Swagger e Telegram.
4. [ ] Registrar pendências e confirmar marco de entrega.

**Resultado esperado:** Backend funcional do escopo aprovado.

**Critério de conclusão:** Cadastro, convite, agendamento, pagamento simulado, coleta, PIN, conclusão e avaliações funcionam com persistência; endpoints para o frontend disponíveis.

**Marco de 31/01 — Backend funcional.** Entregar API, banco, autenticação, perfis, biblioteca, encomendas, cálculo de frete, Telegram, agendamento, pagamento demonstrativo, ciclo administrativo por endpoints, PIN, avaliações, notificações e dashboard. O Swagger e o Telegram são suficientes para demonstrar o ciclo antes da integração completa das telas. Registrar eventual pendência; não declarar concluída uma funcionalidade ainda não validada.

### Semana 6 — Integração Angular (01/02–07/02)

**Carga:** 28 h planejadas + 7 h de reserva.  
**Abordagem de aprendizado e IA:** IA participa intensamente da geração de serviços, tipos e integrações reativas, reaproveitando a estrutura existente.

#### Dia 32 — 01/02/2027 — Configurar integração Angular

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 69,4%.

**Estudar:** HttpClient, interceptadores, guards e contexto de sessão.

**Dependências:** 31/01: API pronta; frontend existente.

**Tarefas em ordem:**
1. [ ] Configurar URL e ambientes.
2. [ ] Criar serviços e tipos compartilhados.
3. [ ] Implementar sessão e renovação com tratamento de falhas.
4. [ ] Proteger rotas e corrigir provedor de HttpClient.

**Resultado esperado:** Base Angular integrada.

**Critério de conclusão:** Frontend faz requisições reais, sessão é tratada e rotas privadas são protegidas; API também verifica autorização.

#### Dia 33 — 02/02/2027 — Integrar cadastro, confirmação e login

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 71,4%.

**Estudar:** Reactive Forms, contratos HTTP e erros por campo.

**Dependências:** 01/02: base de comunicação; endpoints de conta.

**Tarefas em ordem:**
1. [ ] Integrar cadastro multietapas e CEP.
2. [ ] Integrar confirmação de e-mail.
3. [ ] Integrar login por e-mail e senha.
4. [ ] Tratar respostas e erros reais.

**Resultado esperado:** Cadastro e login web funcionais.

**Critério de conclusão:** Vendedor cadastra, confirma e-mail e acessa o dashboard; erros aparecem de forma adequada.

#### Dia 34 — 03/02/2027 — Integrar perfil e recuperação

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 73,3%.

**Estudar:** Estado do formulário, sessão e fluxos de conta.

**Dependências:** 02/02: conta e sessão.

**Tarefas em ordem:**
1. [ ] Integrar recuperação de senha.
2. [ ] Carregar dados reais do perfil.
3. [ ] Integrar edição, alteração de senha e descarte.
4. [ ] Finalizar logout pela sidebar.

**Resultado esperado:** Gerenciamento de conta integrado.

**Critério de conclusão:** Alterações são persistidas e recuperáveis, descarte não sobrescreve dados; saída encerra sessão.

#### Dia 35 — 04/02/2027 — Integrar biblioteca e criação de encomenda

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 75,2%.

**Estudar:** Serviços Angular, modelos e estado do formulário.

**Dependências:** 01–03/02: autenticação; endpoints de encomendas/embalagens.

**Tarefas em ordem:**
1. [ ] Integrar modelos padrão e personalizados.
2. [ ] Permitir criar e excluir próprios modelos.
3. [ ] Integrar criação com campos obrigatórios e visualização do pacote.
4. [ ] Substituir link fixo por convite real e ação copiar.

**Resultado esperado:** Cadastro de encomenda web funcional.

**Critério de conclusão:** Modelo selecionado preenche dimensões, pedido é persistido, convite real pode ser copiado e fluxo leva a Agendadas.

#### Dia 36 — 05/02/2027 — Integrar simulador de frete

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 77,2%.

**Estudar:** Consultas assíncronas, estados de erro e carregamento.

**Dependências:** 01/02: serviços; 17/01: frete.

**Tarefas em ordem:**
1. [ ] Integrar formulário ao endpoint de simulação.
2. [ ] Exibir preço, prazo e unidade.
3. [ ] Permitir limpar/editar e simular novamente.
4. [ ] Tratar CEP/região incompatível ou indisponibilidade.

**Resultado esperado:** Simulação real na interface.

**Critério de conclusão:** Resultado usa resposta da API, não cria pedido, e falhas não aparecem como preço válido.

#### Dia 37 — 06/02/2027 — Integrar Entregas agendadas

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 79,1%.

**Estudar:** Filtros reativos, paginação e atualização de dados.

**Dependências:** 04/02: criação; endpoints de consulta e cancelamento.

**Tarefas em ordem:**
1. [ ] Integrar tabela Agendadas.
2. [ ] Aplicar pesquisa, filtros, ordenação e paginação.
3. [ ] Integrar detalhe, novo acesso ao convite e cancelamento com motivo.
4. [ ] Atualizar status e página após ações.

**Resultado esperado:** Gerenciamento de encomendas reais.

**Critério de conclusão:** Tabela reflete banco, mantém critérios de consulta e respeita privacidade; cancelamento remove pedido da lista ativa.

#### Dia 38 — 07/02/2027 — Criar interface de pagamento demonstrativo

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 81,1%.

**Estudar:** Estado de pagamento e confirmação de ação.

**Dependências:** 06/02: consulta; endpoints de pagamento.

**Tarefas em ordem:**
1. [ ] Apresentar valor do frete confirmado.
2. [ ] Criar ação claramente identificada de pagamento simulado pelo vendedor.
3. [ ] Exibir situação após confirmação.
4. [ ] Atualizar lista e detalhes para coleta liberada.

**Resultado esperado:** Pagamento demonstrativo na área web.

**Critério de conclusão:** Vendedor confirma uma vez, sem transação real; valor vem do servidor e estado é atualizado.

### Semana 7 — Conclusão do frontend, administração e hospedagem (08/02–14/02)

**Carga:** 28 h planejadas + 7 h de reserva.  
**Abordagem de aprendizado e IA:** IA auxilia integração e configuração; validar manualmente permissões, webhook e deploy.

#### Dia 39 — 08/02/2027 — Integrar concluídas, canceladas e avaliações

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 83,0%.

**Estudar:** Filtros por datas, histórico e modais.

**Dependências:** 06/02: consultas; endpoints de avaliação/histórico.

**Tarefas em ordem:**
1. [ ] Integrar abas Concluídas e Canceladas.
2. [ ] Aplicar pesquisa, período e filtro de avaliação.
3. [ ] Integrar modal de avaliação do vendedor.
4. [ ] Disponibilizar consulta da avaliação e motivo de cancelamento.

**Resultado esperado:** Histórico e avaliações pela interface.

**Critério de conclusão:** Histórico mostra dados persistidos; avaliação só é permitida nas condições do servidor; canceladas não contam como concluídas.

#### Dia 40 — 09/02/2027 — Integrar e revisar dashboard e estados visuais

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 85,0%.

**Estudar:** Agregações, gráficos, loading, vazio e erro.

**Dependências:** 06–08/02: listas; 31/01: dashboard.

**Tarefas em ordem:**
1. [ ] Integrar indicadores e gráficos com filtros independentes.
2. [ ] Configurar atalho para Aguardando coleta.
3. [ ] Revisar notificações de 8 s, estados de carregamento/vazio/erro.
4. [ ] Verificar responsividade e consistência das páginas.

**Resultado esperado:** Páginas principais integradas.

**Critério de conclusão:** Dashboard reflete histórico real, canceladas excluídas e períodos vazios corretos; páginas mantêm padrão visual e navegação.

#### Dia 41 — 10/02/2027 — Criar área administrativa Angular

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 86,9%.

**Estudar:** Rotas, roles, layout separado e autorização.

**Dependências:** 09/01: admin API; 01/02: guards; 09/02: frontend principal.

**Tarefas em ordem:**
1. [ ] Criar layout/rotas administrativas no mesmo Angular.
2. [ ] Proteger por papel.
3. [ ] Integrar autenticação e listagem administrativa.
4. [ ] Exibir estados e ações permitidas.

**Resultado esperado:** Painel administrativo protegido.

**Critério de conclusão:** Admin autenticado acessa a área; vendedor não entra nem executa endpoints administrativos.

#### Dia 42 — 11/02/2027 — Integrar execução demonstrativa

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 88,8%.

**Estudar:** Controle de estado, formulário PIN e avisos.

**Dependências:** 10/02: painel; 25–27/01: ciclo/PIN.

**Tarefas em ordem:**
1. [ ] Integrar confirmação de coleta.
2. [ ] Criar entrada do PIN sem mostrar seu valor armazenado.
3. [ ] Integrar conclusão e tratamento de tentativas inválidas.
4. [ ] Exibir histórico e identificação de simulação.

**Resultado esperado:** Painel de operação demonstrativa.

**Critério de conclusão:** Administrador confirma coleta e conclui somente com PIN do cliente; atualizações aparecem ao vendedor e Telegram.

#### Dia 43 — 12/02/2027 — Hospedar API e banco

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 90,8%.

**Estudar:** Infraestrutura, variáveis seguras, MySQL persistente e migrações.

**Dependências:** 31/01: backend; provedor escolhido antes desta data.

**Tarefas em ordem:**
1. [ ] Preparar ambiente do provedor.
2. [ ] Configurar banco e persistência.
3. [ ] Publicar API e executar migrações.
4. [ ] Configurar segredos e acesso restrito.

**Resultado esperado:** API e banco hospedados.

**Critério de conclusão:** API remota funciona com banco persistente; credenciais são mantidas fora do Git; conexão protegida conforme ambiente.

#### Dia 44 — 13/02/2027 — Publicar Angular e Telegram

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 92,7%.

**Estudar:** HTTPS, CORS, roteamento SPA e webhook.

**Dependências:** 11/02: interfaces; 12/02: API hospedada.

**Tarefas em ordem:**
1. [ ] Publicar Angular com URL de API correta.
2. [ ] Configurar HTTPS e origens permitidas.
3. [ ] Configurar webhook Telegram autenticado.
4. [ ] Verificar roteamento e URLs públicas.

**Resultado esperado:** Site e bot integrados remotamente.

**Critério de conclusão:** Site, API e bot comunicam-se no ambiente hospedado; rotas privadas e webhook mantêm controles de acesso.

#### Dia 45 — 14/02/2027 — Validar ambiente remoto

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 94,7%.

**Estudar:** Persistência, configuração e observabilidade básica.

**Dependências:** 12–13/02: API, banco, site e webhook.

**Tarefas em ordem:**
1. [ ] Verificar dados após reinício.
2. [ ] Revisar configurações e segredos.
3. [ ] Executar fluxo demonstrativo completo por Angular/Telegram/admin.
4. [ ] Registrar defeitos e bloqueios.

**Resultado esperado:** Sistema publicado com fluxo principal executável.

**Critério de conclusão:** Cadastro, agendamento, pagamento simulado, coleta, PIN e avaliações ocorrem no ambiente remoto; falhas observadas são registradas.

### Semana 8 — Segurança, validação e entrega final (15/02–17/02)

**Carga:** 11 h planejadas + 4 h de reserva.  
**Abordagem de aprendizado e IA:** IA auxilia identificação de defeitos e documentação; o aceite depende de execução manual e evidências.

#### Dia 46 — 15/02/2027 — Revisar segurança e integridade

**Horas:** 4 h de trabalho + 1 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 96,6%.

**Estudar:** Permissões, isolamento, idempotência, falhas.

**Dependências:** 14/02: ambiente integrado.

**Tarefas em ordem:**
1. [ ] Validar papéis e isolamento entre vendedores.
2. [ ] Verificar privacidade do endereço e acesso a convites.
3. [ ] Testar manualmente PIN inválido/reutilizado, cancelamento tardio e ações duplicadas.
4. [ ] Corrigir inconsistências críticas e revalidar.

**Resultado esperado:** Fluxos críticos protegidos.

**Critério de conclusão:** Acesso indevido é rejeitado; sequência financeira e logística permanece consistente; nenhuma falha crítica conhecida impede a entrega.

#### Dia 47 — 16/02/2027 — Documentar e validar a demonstração

**Horas:** 3,5 h de trabalho + 1,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 98,3%.

**Estudar:** Documentação de execução, contratos e roteiro de aceite.

**Dependências:** 15/02: validações críticas.

**Tarefas em ordem:**
1. [ ] Atualizar README e instruções de ambiente.
2. [ ] Documentar contratos, limitações e simulações.
3. [ ] Registrar procedimento de backup e restauração.
4. [ ] Executar roteiro completo e anotar evidências.

**Resultado esperado:** Projeto documentado e reproduzível.

**Critério de conclusão:** Instruções permitem executar e demonstrar o sistema; limitações e credenciais necessárias estão explícitas, sem segredos publicados.

#### Dia 48 — 17/02/2027 — Concluir e registrar a entrega

**Horas:** 3,5 h de trabalho + 1,5 h de reserva (5 h disponíveis).  
**Avanço acumulado previsto:** 100,0%.

**Estudar:** Release, revisão final e continuidade.

**Dependências:** 16/02: documentação; ambiente publicado.

**Tarefas em ordem:**
1. [ ] Corrigir últimos problemas impeditivos.
2. [ ] Verificar publicação e backup.
3. [ ] Reexecutar fluxo ponta a ponta com dados de demonstração.
4. [ ] Registrar versão final no Git e pendências futuras.

**Resultado esperado:** Entrega final funcional e hospedada.

**Critério de conclusão:** Sistema acessível e demonstrável na versão registrada; critérios de aceite aprovados atendidos ou limitações explicitamente comunicadas.

**Marco de 17/02 — Sistema integrado e hospedado.** Angular do vendedor e painel administrativo, API, banco e Telegram integrados, ciclo demonstrativo completo, documentação e validação final. Nenhum pagamento ou transporte real é necessário ou prometido.

## 6. Acompanhamento e definição de pronto

Ao concluir uma tarefa, verificar que:

- [ ] A implementação funciona no ambiente de desenvolvimento e as mudanças não quebram os fluxos principais.
- [ ] O comportamento esperado foi validado manualmente com dados de teste válidos e inválidos.
- [ ] As permissões, propriedade e regras de negócio foram verificadas no servidor.
- [ ] Dados sensíveis e segredos não aparecem em respostas indevidas, logs ou commits.
- [ ] O resultado é persistido quando aplicável; falhas não são apresentadas como sucesso.
- [ ] O desenvolvedor consegue explicar o fluxo e revisar o código produzido, inclusive com IA.
- [ ] O trabalho foi registrado com commit descritivo e, quando necessário, documentação ou decisão atualizada.

**Registro diário:** data; horas reais de estudo, implementação direta/revisão, uso de IA e reserva; tarefas concluídas; validações executadas; dificuldades; decisões; próximo passo; percentual real estimado.

**Encerramento semanal** (sem apresentação obrigatória):

- [ ] Verificar funcionalidades concluídas e critérios de aceite.
- [ ] Executar validações manuais dos fluxos afetados.
- [ ] Revisar código gerado com auxílio de IA.
- [ ] Registrar horas efetivas e uso da reserva.
- [ ] Documentar dificuldades, decisões e dependências bloqueadas.
- [ ] Atualizar avanço real e compará-lo ao previsto.
- [ ] Registrar commits e pendências.
- [ ] Ajustar a próxima semana se necessário, discutindo alterações de escopo/prazo antes de fazê-las.

## 7. Riscos e contingências

| Risco / gargalo | Impacto | Ação prevista |
|---|---|---|
| Aprendizado de Docker, Alembic, JWT | Alto, especialmente no início | Construir a fundação progressivamente; não pular conceitos de segurança; usar reserva e IA orientada |
| Modelagem de dados inadequada | Alto, retrabalho em vários módulos | Revisar entidades, estados, privacidade e migrações antes de ampliar implementação |
| Credenciais/contas SMTP, Google Maps, Telegram e nuvem | Alto, dependências externas | Levantar cedo, validar acesso antes da etapa e manter credenciais protegidas; ajustar tarefas se bloqueado |
| Cotação com CEP e endereço completo | Médio/alto | Distinguir estimativa e cálculo definitivo; definir tarifas e limites fixos no dia 15/01 |
| Bot/convite e retomada de conversa | Alto | Validar vínculo seguro, persistência, repetição de mensagens e recuperação |
| Pagamento/PIN/transições duplicadas | Alto | Validação de estado, autorização, transações, uso único e testes manuais negativos |
| Ausência de entregador real | Controlado pelo escopo | Simulação explícita administrada, histórico persistido; sem prometer transporte ou transação reais |
| Integração Angular parcial e interfaces ausentes | Alto | Estabilizar contratos em janeiro; integrar telas e ações necessárias em fevereiro; revisar responsividade e estados |
| Hospedagem e webhook HTTPS | Alto | Escolher provedor antes do dia 12/02, publicar cedo o suficiente para validar o site, API e bot |
| IA produzir implementações inconsistentes ou inseguras | Alto | Pedir mudanças pequenas, revisar código, verificar documentação quando necessário e validar antes de integrar |
| Carga de cinco horas todos os dias | Médio/alto | Flexibilizar a distribuição, acompanhar esforço e respeitar disponibilidade; usar reserva apenas quando necessário |
| Ampliação de escopo ou consumo antecipado de reserva | Alto | Reavaliar cronograma e discutir explicitamente aumento de prazo, disponibilidade ou recorte; não cortar segurança ou ocultar limitações |

## 8. Roteiro de validação final

Executar com contas e dados demonstrativos, com os serviços hospedados:

1. Cadastrar vendedor válido, confirmar e-mail e entrar; tentar credenciais inválidas e recuperação.
2. Criar e excluir modelo personalizado; verificar acesso aos três modelos padrão e isolamento entre vendedores.
3. Simular frete com CEP, medidas e peso; testar incompatibilidade ou indisponibilidade de mapas.
4. Criar encomenda válida, copiar convite e consultar Agendadas; confirmar código sequencial por vendedor.
5. Abrir convite no Telegram, cadastrar cliente, selecionar janela válida e confirmar agendamento.
6. Confirmar pagamento demonstrativo pela interface do vendedor; verificar preço, status e ausência de transação real.
7. Acessar painel administrativo; verificar que um vendedor não tem permissão de execução.
8. Confirmar coleta; cliente recebe notificação e PIN; vendedor acompanha estado sem visualizar endereço do cliente.
9. Tentar PIN inválido, concluir com PIN válido e tentar reutilização; conferir registros históricos.
10. Avaliar pelo vendedor e pelo Telegram; verificar nota/comentário, limite de uma avaliação por autor, prazo e ausência de edição.
11. Em outra encomenda, testar cancelamento antes de coleta (inclusive após pagamento simulado), motivo obrigatório, ausência de estorno e bloqueio depois da coleta.
12. Conferir paginação, filtros, ordenação, dashboard, histórico de concluídas/canceladas, carregamento, mensagens de erro e responsividade.
13. Verificar HTTPS, configurações, persistência após reinício, documentação de instalação e procedimento de backup/restauração. Registrar evidência e versão Git final.

Se um serviço externo falhar no roteiro, registrar o bloqueio e seu impacto; nunca apresentar resultado simulado como integração real, exceto as duas simulações deliberadamente aprovadas.

## 9. Critérios de entrega e continuidade

O marco de janeiro deve proporcionar uma API utilizável pelo Swagger e integração Telegram, com o backend inteiro do recorte. A interface administrativa pode ser completada em fevereiro. A meta final exige Angular do vendedor integrado, painel administrativo autenticado, API, MySQL e bot publicados, além de documentação e verificações críticas.

Os pontos adiados (aplicativo, cadastro e distribuição de entregadores, GPS, reputação, pagamento e repasse reais) permanecem fora deste cronograma. Informar quaisquer limitações encontradas e atualizar [DECISOES_BACKEND.md](DECISOES_BACKEND.md) apenas se novas decisões forem aprovadas.

## 10. Aprovação e alterações

Cronograma integralmente aprovado em 31/12/2026. A execução começa em 01/01/2027. Mudanças futuras de requisito, prioridade ou data devem ser acordadas e registradas com motivo e impacto nas horas, nos marcos e no escopo. Não atribuir progresso a uma tarefa que apenas recebeu código sem cumprir seus critérios de conclusão.
