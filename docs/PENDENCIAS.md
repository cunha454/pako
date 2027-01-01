# Pako — Pendências visuais do frontend web

Checklist da interface do vendedor, baseado no [README](README.md), no [plano do frontend](docs/PLANO_FRONTEND.md) e na implementação Angular. Os itens de revisão indicam verificações a fazer no navegador. O escopo exclui integrações, cálculos, persistência e dados fictícios.

## Nova encomenda

- [ ] Repaginar o formulário. Agrupar medidas e peso, aproximar os cuidados especiais e manter a ação de criação visível ao final. Aproveitar a largura do desktop para exibir o pacote junto aos campos e empilhar os blocos no celular.
- [ ] Incorporar a biblioteca de embalagens à página. Organizar os modelos por nome e dimensões, destacar a seleção e distinguir a opção de medidas personalizadas. Prever uma mensagem para a biblioteca vazia.
- [ ] Integrar a visualização 3D às medidas digitadas. Preservar as proporções do pacote, identificar os três eixos em centímetros e ajustar o enquadramento ao espaço disponível. Orientar o preenchimento enquanto faltarem medidas válidas.
- [ ] Conferir a orientação do pacote antes de ajustar texto e ícone. O plano indica “Manter na posição vertical” e a tela apresenta “Manter na posição horizontal”.
- [ ] Refinar o modal de compartilhamento. Identificar o pedido quando houver código, rotular o campo de link e deixar “Copiar link” indisponível enquanto o campo estiver vazio.

## Simular frete

- [ ] Repaginar a página agrupando origem e CEP de destino em um bloco e medidas e peso em outro. Reservar espaço para a origem de coleta em modo de leitura, com indicação de indisponibilidade quando ausente.
- [ ] Distribuir formulário e resultado lado a lado em telas largas. No celular, posicionar o resultado logo após as ações, sem grandes espaços vazios.
- [ ] Substituir “R$ XX,XX” e “X,XX horas” por uma orientação inicial. Quando houver resultado, destacar o valor e o prazo com unidades legíveis e diferenciar a ausência de resultado da indisponibilidade da consulta.
- [ ] Diferenciar visualmente a ação principal de consultar novamente com os campos atuais da ação secundária de limpar o formulário.

## Entregas agendadas

- [ ] Completar a apresentação das linhas da tabela com código acessível como botão de detalhes, cliente, etiqueta de status, recebimento e coleta prevista. Distinguir informações ainda não disponíveis de datas preenchidas.
- [ ] Exibir um estado vazio com atalho para “Nova encomenda” quando não houver pedidos.
- [ ] Adaptar o modal de informações ao status do pedido. Exibir o link de agendamento apenas em “Aguardando cliente” e manter as datas acessíveis no celular.
- [ ] Disponibilizar acesso ao modal de cancelamento existente nas ações anteriores à coleta. Reservar as ações de avaliação para o histórico.

## Entregas concluídas e canceladas

- [ ] Completar as linhas e as mensagens de histórico vazio de cada aba. Em Concluídas, distinguir a nota de uma avaliação pendente. Em Canceladas, permitir a leitura integral do motivo nos detalhes.
- [ ] Restringir o filtro de avaliação à aba Concluídas e incluir o controle de ordenação por data de conclusão, com as mais recentes primeiro.
- [ ] Dar acesso aos modais existentes de “Avaliar” e “Visualizar avaliação” pela linha correspondente. No celular, manter essas ações acessíveis pelos detalhes, pois a grade oculta as duas últimas colunas.
- [ ] Adaptar os detalhes do pedido ao histórico, mostrando a data de entrega ou de cancelamento e omitindo controles de agendamento.

## Controles comuns às tabelas

- [ ] Incluir paginação inferior de 20 registros por página, com indicação da página atual e limites de navegação visíveis.
- [ ] Padronizar as etiquetas de status com texto e cor e definir um realce temporário discreto para linhas atualizadas.

## Login, cadastro e perfil

- [ ] Revisar a divergência no identificador de login. A tela aceita apenas e-mail e o plano prevê também CPF e CNPJ. Manter rótulo, exemplo e mensagens de erro coerentes com os formatos aceitos.
- [ ] Reutilizar a confirmação de descarte do perfil ao sair do cadastro ou de Nova encomenda com alterações não salvas.
- [ ] Incluir “Sair da conta” em Meu perfil e o diálogo de confirmação com opção de permanecer na página.
- [ ] Revisar os avisos de confirmação de e-mail e recuperação de senha para evitar mensagens que afirmem um envio sem confirmação.

## Revisão visual geral

- [ ] Verificar no desktop, tablet e celular se o menu lateral aberto ou recolhido, os formulários, as tabelas e os modais permitem alcançar todas as ações sem cortes ou rolagem horizontal da página.
- [ ] No Dashboard, conferir o alinhamento dos cartões, a leitura dos eixos e a posição dos seletores de período quando os gráficos ficam empilhados.
- [ ] Uniformizar títulos entre menu e páginas, incluindo “Nova encomenda” e “Criar encomenda”. Revisar capitalização, tipografia, margens, espaçamentos entre grupos e alinhamento dos botões.
- [ ] Comparar campos, unidades, mensagens de validação, painéis e botões entre páginas. Conferir contraste, foco visível, seleção e estados desabilitados.
- [ ] Padronizar notificações de sucesso, erro e informação com fechamento manual e duração de oito segundos. Verificar se não cobrem ações importantes em telas pequenas.
- [ ] Percorrer menus, formulários, abas e diálogos por teclado. Conferir a ordem de foco, o fechamento dos modais e o retorno ao controle de origem.
