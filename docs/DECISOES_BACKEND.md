# Pako — Decisões do backend

**Versão:** 1.0  
**Aprovação:** 31/12/2026  
**Período de execução:** 01/01/2027 a 17/02/2027  
**Estado:** planejamento aprovado; implementação ainda não iniciada.

Este documento consolida as decisões técnicas, funcionais e de escopo aprovadas para o backend do Pako. A sequência de execução está em [PLANO_BACKEND.md](PLANO_BACKEND.md).

## 1. Fontes e precedência

- `CONTEXTO_BACKEND.md`: diagnóstico da base existente, elaborado a partir de `main` em `c0cb21b`, com análise estática da interface do vendedor e dos documentos do projeto.
- `README.md`, `docs/DECISOES_PROJETO.md`, `docs/PLANO_FRONTEND.md`, `docs/DIARIO.md` e `docs/PENDENCIAS.md`: referências identificadas no diagnóstico.
- Definições e revisões de escopo aprovadas nas conversas de planejamento do backend em 31/12/2026.

Quando houver divergência entre os documentos anteriores e este registro, prevalecem as decisões mais recentes aqui consolidadas para a entrega de janeiro/fevereiro de 2027. O diagnóstico identifica uma interface Angular parcial e não comprova execução, build, testes ou funcionamento do backend. Sua análise deve ser retomada no repositório no primeiro dia de desenvolvimento.

## 2. Objetivos, entregas e disponibilidade

O Pako é um projeto pessoal de curso, conduzido por um único desenvolvedor. O propósito é aprender a construir uma aplicação integrada e demonstrar seu funcionamento de ponta a ponta.

| Item | Definição aprovada |
|---|---|
| Início | 01/01/2027 |
| Primeiro marco | 31/01/2027 — backend funcional para o escopo aprovado |
| Meta final | 17/02/2027 — backend, frontend, Telegram e painel administrativo integrados e hospedados |
| Disponibilidade | Todos os dias, média de 5 horas diárias, com flexibilidade |
| Capacidade | 48 dias × 5 h = 240 h |
| Esforço planejado | 206 h de estudo, implementação, revisão e validação |
| Reserva | 34 h para dificuldades e correções |
| Apresentações intermediárias | Nenhuma obrigatória no cronograma |
| Validações | Prioritariamente manuais; não reservar uma fase extensa de testes formais |
| Estratégia educacional | Entender a fundação técnica antes de aumentar a participação da IA no desenvolvimento |

O primeiro marco não exige que todas as telas Angular estejam integradas. O Swagger e o Telegram servem para validar a API até a integração final. Não iniciar a implementação antes da aprovação destes documentos; a aprovação do planejamento já foi registrada, e a execução começa na data acordada.

## 3. Recorte funcional aprovado

### 3.1 Funcionalidades a entregar

| Área | Escopo até 17/02 |
|---|---|
| Vendedor | Cadastro, confirmação de e-mail, login, recuperação e alteração de senha, perfil, encomendas, embalagens, frete, pagamento demonstrativo, acompanhamento, cancelamento, avaliação e dashboard |
| Cliente | Identidade Telegram, cadastro e perfil, endereço, convite, agendamento, acompanhamento, notificações, PIN e avaliação |
| Backend | API própria, persistência MySQL, regras de negócio, autenticação, autorização, histórico, proteção de dados e documentação |
| Administração | Endpoints e área autenticada dentro do mesmo Angular para demonstrar a execução da entrega |
| Frontend | Integração completa das telas e dos fluxos previstos, incluindo pagamento simulado e painel administrativo |
| Hospedagem | Publicação do Angular, API, banco persistente e bot com webhook HTTPS |
| Mapas | Integração real para distância e duração da rota, frete e compatibilidade de veículos |
| Pagamentos | Simulação interna, persistente e claramente identificada, sem movimentação de dinheiro |
| Execução logística | Simulação administrativa de coleta e conclusão, com PIN real no fluxo demonstrativo |

### 3.2 Funcionalidades fora da entrega

- Aplicativo mobile do entregador; escolha de tecnologia mobile, telas, cadastro e autenticação de entregadores.
- Veículos associados a profissionais, disponibilidade de entregadores, GPS, rastreamento contínuo e localização em tempo real.
- Distribuição automática de oportunidades, aceite, desistência e redistribuição de entregas reais.
- Reputação, prioridade por proximidade/reputação, cálculo de remuneração e repasse aos entregadores.
- Integração com gateway de pagamento real (incluindo Asaas), Pix real, split, conciliação de cobranças externas, multas, estornos e transferências reais.
- Verificação de telefone por SMS, inclusive para clientes.
- Integração com lojas virtuais e outros canais não previstos.
- Funcionalidades complementares sem especificação aprovada, como contestação, remarcação complexa ou edição de pedidos após a criação.

A arquitetura deve permitir evolução futura, sem implementar módulos não utilizados apenas para antecipar funcionalidades adiadas. As regras anteriores de 10% de comissão, 20% de cancelamento após aceite, pesos de reputação e prioridade de distribuição ficam como referências futuras, não como comportamento exigido neste recorte.

## 4. Arquitetura e tecnologias

| Área | Decisão |
|---|---|
| Linguagem e API | Python e FastAPI |
| Arquitetura | Monólito modular, com responsabilidades separadas por domínio |
| Banco | MySQL |
| ORM | SQLAlchemy |
| Evolução do esquema | Alembic |
| Ambiente | Docker e Docker Compose para API e MySQL |
| Contratos e validação | Schemas da API e validações do servidor (Pydantic) |
| Autenticação | JWT com access e refresh tokens |
| Identidade | Usuários em base comum, com perfis e permissões conforme o papel; cliente vinculado ao identificador do Telegram |
| Frontend | Projeto Angular já existente; reaproveitar componentes, estilos e estrutura |
| Administração | Mesmo projeto Angular, com rotas, layout e permissões administrativas separados |
| Telegram | python-telegram-bot; webhook HTTPS no ambiente hospedado |
| E-mail | Envio real por SMTP, com confirmação e recuperação de senha |
| Mapa | Google Maps Platform, por rota real |
| CEP | Consulta auxiliar do endereço (ViaCEP já identificado no frontend), permitindo correção manual |
| Infraestrutura | API, banco e site em nuvem; provedor e configuração exata a selecionar |
| Documentação | OpenAPI/Swagger, README de execução, decisões e plano |

Não criar microsserviços, filas, caches, módulos ou dependências adicionais sem necessidade demonstrada. Verificar as versões e a estrutura efetiva do repositório antes de escolher versões de dependências. Configuração por ambiente; segredos fora do repositório; não armazenar credenciais reais em exemplos ou logs.

### 4.1 Domínio e responsabilidades

Entidades conceituais previstas: usuário, perfil vendedor, perfil cliente, endereço, encomenda/pacote, modelo de embalagem, convite, agendamento, cotação/frete, pagamento demonstrativo, eventos de status, desafio PIN, avaliação e notificações.

O esquema físico será definido nos dias previstos para modelagem. Os nomes de tabelas e rotas são indicativos, não um contrato fechado. Aplicar integridade referencial, unicidade, transações e índices necessários. Não apresentar dados privados do cliente nas respostas do vendedor.

## 5. Usuários e autenticação

### 5.1 Vendedor

- Cadastro em três etapas na interface: identificação, endereço de coleta e dados de acesso.
- PF: CPF e nome completo obrigatórios; nome comercial opcional. PJ: CNPJ e nome fantasia obrigatórios. Validar os campos do tipo selecionado e desconsiderar os incompatíveis.
- Telefone com DDD obrigatório, sem SMS. Um endereço fixo de coleta no perfil, com CEP e preenchimento auxiliar editável.
- E-mail obrigatório e único; confirmar sua posse antes do primeiro acesso.
- **Login somente por e-mail e senha**, substituindo a definição antiga de login por CPF/CNPJ.
- Senha: mínimo de oito caracteres, incluindo maiúscula, minúscula, número e símbolo; confirmação de cadastro compatível. Aplicar a política no servidor, além da validação visual.
- Confirmação de e-mail e recuperação de senha reais, com validade, uso único, reenvio, limites de tentativa e tratamento de falhas.
- Perfil consultável e editável, alteração de senha mediante verificação da senha atual e logout com confirmação na interface.
- Permissões por papel e por recurso; cada vendedor acessa somente suas encomendas, modelos, avaliações e indicadores.
- Não incluir a opção “Manter conectado”. Não persistir senha no cliente.

### 5.2 Cliente

- Cadastro pelo Telegram no primeiro acesso pertinente ao convite; usar identificador do usuário Telegram para vincular a identidade.
- Nome completo, telefone e endereço necessários para a entrega. Telefone informado, **não verificado por SMS**. Não presumir que a identidade Telegram prova a posse de um número informado separadamente.
- O cliente visualiza seus próprios pedidos, escolhe a janela, recebe informações e PIN e envia avaliação após a conclusão.
- O menu e os fluxos essenciais contemplam Minhas entregas, Meu perfil e Ajuda conforme a necessidade do recorte; priorizar o fluxo de convite, agendamento, acompanhamento e avaliação.
- Proteger convite individual contra reutilização indevida; associação ao cliente e validade devem ser verificadas no servidor. Não usar código sequencial como credencial.
- O vendedor visualiza o nome do cliente e os horários/status pertinentes, nunca o endereço completo do destinatário, inclusive em respostas detalhadas, logs ou mensagens de erro.

### 5.3 Administrador

- Autenticação administrativa separada por papel; não permitir cadastro público de administrador.
- Painel dentro do projeto Angular, com layout e rotas próprios.
- Consultar somente dados necessários à operação demonstrativa, confirmar coleta, inserir PIN e consultar histórico.
- Permissões verificadas na API; o guard do Angular não substitui a autorização do servidor.
- Não exibir o PIN no painel, nem permitir marcar uma entrega concluída sem PIN válido.
- Toda ação de execução administrativa será identificada como demonstração, com autoria, instante e histórico.

## 6. Encomendas e biblioteca de embalagens

### 6.1 Encomenda

- Uma encomenda contém um único pacote, mesmo se houver vários produtos.
- Identificador interno UUID; código de exibição sequencial por vendedor (0001, 0002 etc.), com unicidade e controle concorrente no servidor.
- Campos obrigatórios: altura, largura, comprimento em centímetros e peso em quilogramas, com números positivos e finitos.
- Cuidados opcionais combináveis: frágil, manter na posição **vertical** e perecível. Esta definição prevalece sobre o campo horizontal encontrado no diagnóstico.
- Não solicitar valor comercial dos produtos, endereço final ou dados do remetente novamente na criação.
- Obter origem do vendedor; manter informação operacional consistente mesmo diante de alteração posterior de perfil (decidir política de preservação no modelo em 03–05/01).
- Ao criar: persistir o pedido, retornar código e convite utilizável pelo Telegram, abrir modal para copiar o link e navegar a Entregas agendadas após fechar.
- Convite consultável pelo vendedor enquanto a encomenda aguarda o cliente. O endereço do destinatário não é devolvido.
- A simulação de frete é independente e não cria uma encomenda automaticamente.

### 6.2 Biblioteca persistente

| Modelo padrão | Altura × largura × comprimento |
|---|---|
| Caixa pequena | 10 × 15 × 20 cm |
| Caixa média | 20 × 30 × 40 cm |
| Caixa grande | 30 × 40 × 50 cm |

- Três modelos padrão disponíveis a todos os vendedores.
- Cada vendedor cria, lista e exclui seus próprios modelos personalizados.
- Não incluir edição de modelos nesta etapa. Modelos padrão não são excluíveis pelo vendedor.
- Modelo contém nome e dimensões; o peso do pacote permanece um dado obrigatório da encomenda.
- Selecionar modelo preenche dimensões no formulário, que podem ser ajustadas na encomenda.
- Excluir um modelo não altera as dimensões já registradas em pedidos anteriores.
- Preservar a visualização de caixa e organização visual planejada, sem substituir dados por simuladores de backend.

## 7. Frete, veículos, regiões e calendário

### 7.1 Cálculo

- Simulação independente: CEP de destino, dimensões e peso; origem obtida do perfil autenticado.
- Resposta: valor estimado em reais e prazo estimado com unidade clara; indicar indisponibilidade sem retornar preço zero como erro.
- Google Maps Platform para distância/duração reais; distinguir estimativa aproximada baseada no CEP do cálculo definitivo com o endereço completo informado pelo cliente.
- Cotação operacional calculada após confirmação dos dados do destinatário, associada à encomenda e apresentada ao vendedor antes da confirmação do pagamento simulado.
- Utilizar as categorias bicicleta, moto, carro e utilitário como categorias de compatibilidade, sem cadastro ou atribuição de entregadores reais.
- **Valores e limites de veículos fixos no backend**, sem interface de edição de tarifas pela administração nesta etapa.
- Fórmula, valores, faixas de peso/dimensões, arredondamento, critérios para cuidados especiais, margens de prazo e regiões atendidas iniciais serão definidos antes da implementação do cálculo, no dia 15/01. Não foram aprovados valores numéricos específicos. Indicar as tarifas como demonstrativas quando aplicável.

### 7.2 Agendamento

- Recebimento de segunda a sábado, 08h–20h.
- Janelas de duas horas, com antecedência mínima de 24 horas e horizonte de 7 dias.
- Cliente escolhe uma janela válida pelo Telegram; revalidar os dados e a disponibilidade no momento da confirmação.
- Estimar coleta pela distância/duração da rota com margem; separar horários previstos e efetivos.
- Definir fuso e fronteiras de datas no modelo; adotar o calendário operacional brasileiro de forma consistente entre API, Angular e Telegram.
- A operação real dos entregadores não existe nesta etapa: a previsão é uma estimativa para a demonstração e não uma promessa de atendimento comercial.

## 8. Ciclo da encomenda, pagamento e execução

| Evento | Quem realiza | Efeito esperado |
|---|---|---|
| Criar | Vendedor autenticado | Aguardando cliente, pacote e convite persistidos |
| Completar cadastro e agendar | Cliente pelo Telegram | Cliente e janela associados; frete definitivo disponível; pagamento demonstrativo pendente |
| Confirmar pagamento simulado | Vendedor pelo Angular (ou Swagger até integrar) | Registro financeiro demonstrativo confirmado, libera para coleta |
| Confirmar coleta | Administrador | Aguardando coleta → Em transporte; horário e autor registrados; PIN gerado e enviado ao cliente |
| Confirmar entrega | Administrador informa PIN recebido do cliente | PIN válido e de uso único: Em transporte → Concluída; registro efetivo e avaliações liberadas |
| Cancelar antes da coleta | Vendedor | Cancelada; confirmação, motivo e data; convite/ações pendentes invalidados conforme estado |
| Avaliar após conclusão | Vendedor e cliente | Duas avaliações possíveis, independentes, vinculadas à entrega |

Os rótulos públicos já definidos são Aguardando cliente, Aguardando coleta, Em transporte, Concluída e Cancelada. Representar separadamente a pendência de pagamento após agendamento, sem confundi-la com coleta liberada; alinhar sua apresentação nos detalhes/indicadores durante a integração, pois não foi aprovado um novo rótulo público obrigatório.

### 8.1 Pagamento demonstrativo

- Simulação interna, não utilizar gateway real nem realizar Pix, cobranças ou movimentações monetárias.
- Confirmado **pelo vendedor**, pela interface de pagamento identificada como demonstrativa.
- Preço calculado no servidor, registro do estado e instante da ação; não confiar em valor fornecido pelo cliente da API.
- Impedir confirmações duplicadas; respeitar encomenda, proprietário e estado.
- Cancelar antes da coleta, inclusive após pagamento simulado: **apenas cancelar a encomenda**, sem estorno simulado, multa ou repasse. Preservar as informações históricas já registradas.
- Ações financeiras reais, estornos e receita do Pako ficam para a etapa futura.

### 8.2 PIN e histórico

- Gerar PIN ao confirmar coleta e enviá-lo ao cliente pelo Telegram.
- O cliente fornece o PIN ao administrador na demonstração; o administrador insere o código, sem acesso direto ao seu conteúdo no painel.
- Apenas PIN válido, vinculado à encomenda, não consumido e dentro das condições de validade autoriza conclusão.
- Implementar validade, limitação de tentativas, proteção do código armazenado, tratamento de reenvio e consumo atômico; não registrar PIN em logs.
- Registrar transições, autoria, instante e eventos, inclusive quando pagamento ou entrega são simulados.
- Impedir transições inválidas, conclusões duplicadas e cancelamento após a coleta; tratar concorrência e repetição de comandos.

## 9. Avaliações e notificações

- Após conclusão, vendedor (Angular) e cliente (Telegram) podem avaliar independentemente.
- Uma avaliação por participante por entrega, nota inteira de 1 a 5 e comentário opcional.
- Prazo de 24 horas após conclusão, sem edição depois do envio. Após avaliar, vendedor pode consultar a avaliação registrada.
- Persistir autoria, nota, comentário e data; não confundir ausência de avaliação com nota zero.
- Não calcular reputação de entregador nesta etapa; o objeto da avaliação demonstrativa é a experiência de entrega.
- Notificações automáticas relevantes via Telegram: agendamento, confirmação do pagamento demonstrativo, coleta (incluindo PIN) e conclusão; considerar lembretes conforme implementação e cronograma, sem incluir etapas inexistentes de aceite.
- Falha no envio de notificação não deve recriar pedido, pagamento ou transição. Registrar falha e prever nova tentativa segura.

## 10. Consultas e integração Angular

Preservar interface visual existente: identidade Pako, verde #174B35, fundo #F5F7F5, componentes claros e reutilizáveis; não usar ícone de caixa ao lado de títulos. Não substituir funcionalidades reais por estado fictício na branch operacional.

- Telas: Login, Cadastro, Recuperação de senha, Dashboard, Meu perfil, Nova encomenda, Simular frete, Entregas agendadas e Entregas concluídas (incluindo aba Canceladas), mais fluxos auxiliares existentes.
- Adicionar interface de pagamento demonstrativo e área administrativa separada; o botão Sair permanece na sidebar do vendedor.
- Corrigir lacunas identificadas no diagnóstico (provedor HttpClient, CEP, link fixo, tabelas sem dados, serviços compartilhados, autenticação, guards e interceptação de requisições).
- Pesquisa automática por código ou nome, filtros combinados e ordenação por seletor, 20 registros por página e ordenação estável.
- Agendadas: Pedido, Cliente, Status, Recebimento, Coleta prevista; exibir a pendência de pagamento de forma inequívoca e disponibilizar ações no detalhe. Mobile mantém informações essenciais: código, cliente e status.
- Concluídas: código, cliente, data de entrega, avaliação e ação; mais recentes primeiro; filtros por período e avaliação. Canceladas em aba separada, com data, motivo e consulta dos detalhes.
- Dashboard: contadores, concluídas no mês, série mensal por ano e diária por mês/ano, excluindo canceladas e preenchendo períodos sem dados com zero conforme contrato; atalho de aguardando coleta.
- Status, consultas, históricos, avaliações e indicadores devem refletir os mesmos dados persistidos.
- Estados de carregamento, vazio e erro devem ser distinguíveis. Notificações visuais temporárias de oito segundos, com fechamento manual, para ações e erros.
- Validações de formulário no servidor além das do cliente; erros por campo, modais de confirmação/descarte e revisão responsiva.

## 11. Segurança, validação e publicação

- Hash apropriado de senhas, expiração de tokens, renovação e revogação de sessão; proteger códigos de confirmação, convites e PINs.
- Separar respostas por papel e propriedade, impedir acesso horizontal a pedidos e modelos, limitar tentativas e proteger credenciais.
- Validar estados, unidades, intervalos, datas, tipos e campos; usar transações em operações críticas.
- Usar HTTPS na publicação, configurar CORS conforme origens autorizadas, validar a autenticidade das interações/webhooks e segredos de ambiente.
- Persistência da base, migrações, configuração de backup/restauração e documentação de execução; não publicar credenciais em Git.
- A demonstração hospedada deve usar dados de teste/consentidos; deixar explícita a ausência de transações ou entregas reais.
- Realizar validações manuais durante cada entrega: cadastros e login, recuperação, isolamento de dados, privacidade do endereço, convites, agendamento, cotação, cancelamento, pagamento duplicado, estados inválidos, PIN incorreto/reutilizado, avaliações duplicadas, gráficos/histórico e erros externos.
- Não criar uma fase longa de testes formais, mas eliminar defeitos críticos antes da publicação.
- Manter commits descritivos e documentação atualizada; seguir o estilo já adotado pelo projeto, sem comentários de código desnecessários.

## 12. Pendências técnicas explicitamente não decididas

| Definição | Momento de resolução |
|---|---|
| Versões Python/MySQL e estrutura física definitiva | 01–06/01, após verificar o repositório e compatibilidade |
| Representação física de usuários, perfis, estados, origem do pedido e restrições | 03–06/01 |
| Validação documental completa, política de sessão, códigos, expiração e reenvios | 06–10/01, sem inventar valores como decisões anteriores |
| Provedor SMTP, remetente e credenciais | Verificar cedo; configurar 10/01 |
| Regras exatas de tarifa, limites de veículo, regiões e margens de estimativa | 15/01 |
| Convite: validade, reuso, retomada e vinculação segura | 12 e 20–21/01 |
| Serviços exatos Google Maps, quotas e credenciais | 03 e 16/01 |
| Política detalhada de segurança e reenvio do PIN | 26–27/01 |
| Provedor da hospedagem, custo, domínio e condições de uso | Levantar em 03/01; selecionar antes de 12/02 |

São decisões a resolver durante as tarefas previstas, não requisitos inventados ou contratos fechados. Se uma escolha ampliar substancialmente o esforço ou introduzir custos, discutir antes de mudar o escopo.

## 13. Estratégia de desenvolvimento com IA

O objetivo é compreender e manter o sistema, não escrever necessariamente todas as linhas à mão. No começo, estudar FastAPI, SQLAlchemy, Alembic, Docker, JWT e arquitetura, usando IA para ensino, exemplos e revisão. Aumentar a implementação assistida após a fundação; fornecer contexto e regras, pedir alterações pequenas, revisar, explicar os mecanismos e validar manualmente antes de aceitar.

O auxílio de IA é uma hipótese de produtividade considerada na estimativa de 206 horas, não uma garantia. Acompanhar horas reais e avanços para recalibrar o cronograma; usar a reserva de 34 horas com transparência. Não entregar código sem compreender as partes críticas.

## 14. Marcos de aceite

- **31/01/2027:** backend funcional do escopo aprovado, com API e Telegram demonstrando o ciclo persistente desde o cadastro até duas avaliações, incluindo pagamento sem transação real, administração por endpoints, PIN, histórico e dashboard.
- **17/02/2027:** sistema Angular, administração, API, MySQL e Telegram integrados e hospedados; operações demonstrativas identificadas; revisão funcional e documentação concluídas.

O plano diário aprovado está em [PLANO_BACKEND.md](PLANO_BACKEND.md).
