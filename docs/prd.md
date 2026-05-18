# PrintGuard AI

## Objetivo

Plataforma web inteligente para gestão corporativa de impressão que monitora impressoras via SNMP, controla estoque de toners, gerencia cotas de impressão por usuário e setor, e utiliza IA para gerar insights de redução de custos e impacto ambiental.

## Telas

### Autenticação

**Rota:** `/`

**Objetivo:** Autenticar usuário ou criar nova conta corporativa.

**Componentes:**

- **Input E-mail Corporativo**
- **Input Senha**
- **Botão Entrar**: Autentica o usuário via JWT e redireciona para o dashboard conforme perfil
- **Link Esqueci Senha**: Navega para a tela de recuperação de senha
- **Botão Primeiro Acesso**: Redireciona para tela de cadastro inicial

### Dashboard Executivo

**Rota:** `/dashboard`

**Objetivo:** Exibir indicadores financeiros, ambientais e operacionais de alto nível para gestão corporativa.

**Componentes:**

- **Card Custo Total do Mês**
- **Card Total de Páginas Impressas**
- **Card Árvores Preservadas**
- **Card Toners em Estado Crítico**
- **Gráfico Consumo por Setor**: Filtra dados ao clicar em um setor específico
- **Gráfico Tendência de Impressão**
- **Tabela Ranking de Usuários**: Redireciona para perfil do usuário ao clicar
- **Botão Exportar Resumo Executivo**: Gera relatório PDF executivo com indicadores do mês
- **Seção Insights Gerados por IA**: Abre painel detalhado com recomendações automáticas

### Monitoramento de Impressoras

**Rota:** `/impressoras`

**Objetivo:** Listar e monitorar todas as impressoras cadastradas com dados coletados via SNMP em tempo real.

**Componentes:**

- **Tabela de Impressoras**
- **Card Nível de Toner por Impressora**
- **Card Status Operacional**
- **Card Contador de Páginas**
- **Botão Adicionar Impressora**: Abre modal para cadastro de nova impressora com IP, comunidade SNMP e setor
- **Botão Forçar Leitura SNMP**: Dispara polling SNMP imediato na impressora selecionada
- **Input Filtro por Setor**: Filtra a lista de impressoras pelo setor selecionado
- **Link Detalhes da Impressora**: Navega para página com histórico completo da impressora

### Detalhes da Impressora

**Rota:** `/impressoras/:id`

**Objetivo:** Exibir dados detalhados, histórico e gráficos individuais de cada impressora.

**Componentes:**

- **Card Informações da Impressora**
- **Gráfico Histórico de Nível de Toner**
- **Gráfico Páginas por Período**
- **Tabela Histórico de Trocas de Toner**
- **Botão Registrar Troca Manual**: Abre formulário para técnico registrar troca de toner manualmente
- **Botão Editar Configurações SNMP**: Abre modal para alterar comunidade SNMP e IP
- **Seção Alertas Recentes**

### Controle de Estoque de Toners

**Rota:** `/toners`

**Objetivo:** Gerenciar estoque de toners reserva por unidade e setor com previsão de consumo.

**Componentes:**

- **Tabela de Estoque de Toners**
- **Card Toners em Estado Crítico**
- **Card Unidades sem Toner Reserva**
- **Card Previsão de Consumo**
- **Botão Adicionar Toner ao Estoque**: Abre modal para registrar entrada de toner no estoque
- **Botão Dar Baixa Manual**: Abre modal para técnico registrar utilização de toner
- **Botão Configurar Alerta Automático**: Abre modal para configurar limite mínimo e notificações
- **Seção Histórico de Trocas**: Exibe timeline com histórico completo de trocas

### Gestão de Cotas de Impressão

**Rota:** `/cotas`

**Objetivo:** Controlar limites mensais de páginas por usuário e setor com permissões hierárquicas.

**Componentes:**

- **Tabela de Usuários e Cotas**
- **Card Limite do Mês**
- **Card Páginas Utilizadas**
- **Card Custo Estimado**
- **Tabela de Setores**: Filtra usuários do setor selecionado
- **Botão Editar Cota (TI)**: Abre modal para alterar limite máximo do usuário (apenas TI)
- **Botão Resetar Cota**: Reseta contador mensal do usuário selecionado
- **Seção Histórico de Consumo**

### Insights de IA

**Rota:** `/ia/insights`

**Objetivo:** Exibir análises inteligentes geradas por IA sobre padrões de impressão, desperdícios e recomendações.

**Componentes:**

- **Card Resumo Executivo Automático**
- **Seção Padrões de Impressão Identificados**
- **Card Usuários com Comportamento Anormal**
- **Card Sugestões de Redução de Custos**
- **Card Impacto Ambiental Estimado**
- **Card Recomendações de Políticas**
- **Botão Gerar Novo Relatório de IA**: Dispara chamada à API OpenAI/Gemini para gerar nova análise
- **Botão Agendar Relatório Mensal**: Configura envio automático do resumo executivo por e-mail
- **Seção Histórico de Relatórios Gerados**

### Relatórios

**Rota:** `/relatorios`

**Objetivo:** Gerar e exportar relatórios executivos e operacionais em PDF e CSV.

**Componentes:**

- **Seletor de Tipo de Relatório**: Seleciona entre relatório executivo, por setor, por usuário ou ambiental
- **Seletor de Período**: Define intervalo de datas para o relatório
- **Botão Gerar PDF**: Gera e faz download do relatório em formato PDF
- **Botão Exportar CSV**: Gera e faz download do relatório em formato CSV
- **Botão Enviar por E-mail**: Envia o relatório gerado para os destinatários configurados
- **Tabela Preview do Relatório**
- **Seção Relatórios Agendados**

### Configurações

**Rota:** `/configuracoes`

**Objetivo:** Administrar parâmetros do sistema, perfis de usuário e integrações.

**Componentes:**

- **Seção Perfis e Permissões**
- **Tabela de Usuários do Sistema**
- **Botão Convidar Usuário**: Abre modal para convidar novo usuário por e-mail com seleção de perfil
- **Seção Configurações SNMP**
- **Input Comunidade SNMP Padrão**
- **Seção Configurações de Notificação**
- **Seção Integração com IA**
- **Input Chave API OpenAI/Gemini**
- **Botão Salvar Configurações**: Persiste todas as alterações de configuração do sistema
- **Seção Logs de Auditoria**: Exibe histórico de ações realizadas no sistema

### Perfil do Usuário

**Rota:** `/perfil`

**Objetivo:** Exibir saldo de cotas, histórico de impressão e dados pessoais do usuário logado.

**Componentes:**

- **Card Saldo de Cotas**
- **Card Páginas PB**
- **Card Páginas Coloridas**
- **Card Custo Estimado**
- **Card Impacto Ambiental**
- **Tabela Histórico de Impressões**
- **Gráfico Consumo Mensal**
- **Seção Comparativo com Setor**

## Personas

### Administrador

Perfil com acesso total ao sistema. Responsável pela configuração geral, integrações (API de IA), gerenciamento de usuários e perfis, definição de políticas de impressão, e monitoramento de logs de auditoria. Pode acessar todas as telas e funcionalidades.

**User Stories:**

- Como Administrador, eu quero Gerenciar usuários e perfis de acesso para garantir que cada colaborador tenha as permissões corretas
- Como Administrador, eu quero Configurar integrações SNMP e chave API de IA para habilitar coleta de dados e análises inteligentes
- Como Administrador, eu quero Visualizar logs de auditoria para rastrear alterações e ações no sistema
- Como Administrador, eu quero Definir limites mensais de cotas e políticas de redução de custos com base nos insights de IA

### Gestor de TI

Perfil operacional que gerencia o parque de impressoras, controla estoque de toners, administra cotas de impressão por setor e usuário, gera relatórios executivos e operacionais, e acompanha os insights de IA para recomendações de economia.

**User Stories:**

- Como Gestor de TI, eu quero Monitorar em tempo real o status e nível de toner das impressoras para agir proativamente em falhas
- Como Gestor de TI, eu quero Editar cotas mensais de usuários para ajustar limites conforme necessidade do setor
- Como Gestor de TI, eu quero Gerar relatórios por setor e exportar em PDF/CSV para análise de custos e sustentabilidade
- Como Gestor de TI, eu quero Usar insights de IA para identificar padrões de desperdício e implementar políticas de impressão consciente

### Usuário Comum

Colaborador da empresa que utiliza as impressoras para suas atividades diárias. Acessa apenas seu perfil pessoal para consultar saldo de cotas, histórico de impressão, custo estimado e impacto ambiental. Não tem acesso a configurações do sistema ou dados de outros usuários.

**User Stories:**

- Como Usuário Comum, eu quero Consultar meu saldo de cotas e páginas restantes no mês para planejar minhas impressões
- Como Usuário Comum, eu quero Visualizar meu histórico de impressões e custo estimado para evitar exceder limites
- Como Usuário Comum, eu quero Comparar meu consumo com a média do setor para adotar práticas mais sustentáveis
- Como Usuário Comum, eu quero Receber notificações quando meu nível de cota estiver baixo para solicitar ajustes ao gestor

## Banco de Dados

### users

Usuários do sistema PrintGuard AI

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| email | text | - |
| name | text | - |
| role | text | - |
| department_id | uuid fk | - |
| monthly_quota | number | - |
| current_month_pages | number | - |

### departments

Setores da organização

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| name | text | - |

### printers

Impressoras cadastradas no sistema

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| ip_address | text | - |
| snmp_community | text | - |
| department_id | uuid fk | - |
| model | text | - |
| serial_number | text | - |
| location | text | - |

### printer_snapshots

Snapshots de dados coletados via SNMP das impressoras

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| printer_id | uuid fk | - |
| toner_level_black | number | - |
| toner_level_cyan | number | - |
| toner_level_magenta | number | - |
| toner_level_yellow | number | - |
| page_count_total | number | - |
| page_count_black | number | - |
| page_count_color | number | - |
| status | text | - |
| snmp_timestamp | timestamp | - |

### toner_stock

Estoque de toners por modelo e departamento

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| department_id | uuid fk | - |
| model | text | - |
| color | text | - |
| quantity | number | - |
| min_alert_level | number | - |

### toner_replacements

Histórico de trocas de toner realizadas

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| printer_id | uuid fk | - |
| toner_stock_id | uuid fk | - |
| replaced_by_user_id | uuid fk | - |
| replacement_date | timestamp | - |

### print_jobs

Registros de trabalhos de impressão dos usuários

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| user_id | uuid fk | - |
| printer_id | uuid fk | - |
| page_count_black | number | - |
| page_count_color | number | - |
| cost_estimate | number | - |
| printed_at | timestamp | - |

### ai_insights

Insights gerados por IA sobre padrões de impressão e recomendações

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| insight_type | text | - |
| title | text | - |
| description | text | - |
| metadata | jsonb | - |
| generated_at | timestamp | - |

### reports

Relatórios gerados pelo sistema (PDF, CSV, agendados)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| report_type | text | - |
| period_start | timestamp | - |
| period_end | timestamp | - |
| format | text | - |
| file_path | text | - |
| generated_by_user_id | uuid fk | - |
| generated_at | timestamp | - |
| scheduled | boolean | - |

### notifications

Notificações e alertas do sistema

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| user_id | uuid fk | - |
| printer_id | uuid fk | - |
| type | text | - |
| message | text | - |
| read | boolean | - |
| generated_at | timestamp | - |

### audit_logs

Logs de auditoria de ações realizadas no sistema

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid pk | - |
| user_id | uuid fk | - |
| action | text | - |
| entity_type | text | - |
| entity_id | uuid | - |
| details | jsonb | - |
| action_timestamp | timestamp | - |

