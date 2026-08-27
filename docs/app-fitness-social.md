# Escopo de Projeto: App Micro SaaS - Motivação e Pressão Social Fitness

> Documento colado pelo usuário em 2026-08-20. Conteúdo original foi truncado em 50.000 caracteres pela fonte; a seção 4.3 (Proteção contra Fraude / validateCheckinImage) está incompleta no final deste arquivo.

## 1. Visão Geral e Objetivo do Produto

### 1.1 Descrição Executiva
Aplicativo móvel Micro SaaS que combina pressão social positiva, gamificação e aversão à perda para resolver o problema crítico da falta de constância em atividades físicas. O diferencial competitivo reside na criação de pequenas comunidades exclusivas (Squads) com notificações inteligentes disparadas automaticamente quando um membro se exercita, criando incentivo psicológico imediato para os demais.

### 1.2 Objetivo Principal
Aumentar a taxa de aderência e retenção em programas de exercício físico através de responsabilização mútua e reconhecimento social, alcançando 70% de uso ativo mensal (MAU) e 40% de retenção após 30 dias na versão MVP.

### 1.3 Problema que Resolve
- Procrastinação crônica: 67% dos praticantes de fitness pausam atividades sem suporte externo
- Falta de accountability: Ausência de consequências sociais para não-cumprimento
- Isolamento: Treino solitário reduz motivação e consistência

## 2. Perfil e Comportamento dos Usuários

### 2.1 Persona - O Promotor (Admin/Líder)
- Características: Líder natural, high engagement, frequentemente Personal Trainer ou coach
- Comportamento: Cria grupos, convida membros, acompanha aderência
- Motivação: Demonstrar expertise, monetizar conhecimento (B2B)
- Métrica de Sucesso: Grupos criados > 10 membros; Retenção de grupo > 60 dias

### 2.2 Persona - O Competitivo
- Características: Altamente motivado, foco em ranking, obsessivo por primeira colocação
- Comportamento: Check-in diário garantido; visualiza leaderboard constantemente
- Motivação: Status social, reconhecimento, vitória competitiva
- Métrica de Sucesso: Streak >= 20 dias; Participa em 80%+ dos rankings

### 2.3 Persona - O Procrastinador (Prioridade MVP)
- Características: Quer treinar mas desiste facilmente; precisa de pressão externa
- Comportamento: Responde a notificações push; treina após ver outros postando
- Motivação: Não perder dia (aversão à perda); não desapontar grupo
- Métrica de Sucesso: Ativação por notificação push > 35%; Streak >= 5 dias

### 2.4 Persona - O Casual
- Características: Participa ocasionalmente; sem compromisso forte
- Comportamento: Acessa app 1-2x por semana; raramente treina dias consecutivos
- Motivação: Apoiar amigos; manter conexão social
- Métrica de Sucesso: Retenção após 14 dias >= 50%

## 3. Requisitos Funcionais Detalhados (MVP)

### 3.1 Onboarding e Autenticação Sem Atritos

#### 3.1.1 Fluxo de Cadastro
| Campo | Tipo | Validação | Obrigatório |
|---|---|---|---|
| Nome Completo | Texto | Mín. 3 caracteres; máx. 50 | ✅ |
| E-mail | Email | RFC 5322; validação dupla opt-in | ✅ |
| Telefone Celular | Telefone | Apenas BR (+55); formato (11) 99999-9999 | ✅ |
| Apelido/Gamer Tag | Texto | Mín. 3 caracteres; máx. 20; único por workspace | ✅ |
| Foto de Perfil | Imagem | JPG/PNG; máx. 5MB; dimensões 400x400px mín. | ❌ |

Critério de Aceitação:
- ✅ Usuário completa cadastro em < 2 minutos (teste: 95% dos beta testers)
- ✅ Taxa de abandono no onboarding < 15%
- ✅ Validação de email com confirmação OTP (One-Time Password)

#### 3.1.2 Autenticação por SMS/WhatsApp
- Método Primário: Código OTP 6 dígitos válido por 10 minutos
- Fallback: Verificação por WhatsApp (integração com Twilio + WhatsApp Business API)
- Prevenção de Fraude: Rate limit de 3 tentativas por número em 1 hora; CAPTCHA após 3 tentativas falhas
- Autenticação Biométrica: Face ID (iOS) e Biometric (Android) para login rápido após primeiro acesso
- Sessão: Token JWT com expiração de 30 dias (refresh token automático)

Critério de Aceitação:
- ✅ SMS entregue em < 15 segundos (99.5% de taxa de sucesso)
- ✅ Taxa de fraude / contas falsas < 2%
- ✅ Usuários conseguem fazer login novamente em < 30 segundos

#### 3.1.3 Perfil Básico Inicial
- Upload de avatar com crop tool integrado
- Campo aberto para bio (máx. 150 caracteres)
- Seleção de nível de experiência (Iniciante / Intermediário / Avançado) para recomendação de grupos
- Preferência de notificações (horário de início/fim para push notifications)

### 3.2 Gerenciamento de Grupos (Squads)

#### 3.2.1 Criação de Grupo
| Atributo | Descrição | Limite |
|---|---|---|
| Nome | Texto único por usuário | Máx. 50 caracteres |
| Descrição | Texto com objetivo do grupo | Máx. 500 caracteres |
| Imagem de Capa | Dimensões 1200x600px; formato JPG/PNG | Máx. 10MB |
| Tipo | Fechado (somente por convite) ou Aberto (descoberta) | - |
| Privacidade | Privado (feed visível só para membros) | - |

Critério de Aceitação:
- ✅ Grupo criado em < 5 minutos
- ✅ Imagem de capa renderiza corretamente em todas as resoluções
- ✅ Nome de grupo é único (validação em tempo real)

#### 3.2.2 Mecanismo de Convite
- Link Compartilhável: URL curta tipo `fitfam.app/join/abc123` gerada automaticamente
- Deep Linking: Usuários não-cadastrados clicam → redirecionam para App Store/Google Play → após instalar e fazer login, entram automaticamente no grupo
- Convite Direto: Envio via WhatsApp, SMS ou cópia de link
- Código de Acesso: Código alfanumérico de 8 caracteres (ex: TREINO23) para entrada alternativa
- Limite de Membros:
  - Free Tier: máx. 7 membros por grupo
  - Premium: máx. 50 membros
  - B2B: ilimitado

Critério de Aceitação:
- ✅ Taxa de ativação por deep link > 60% (usuário instalado entra no grupo)
- ✅ Link de convite reutilizável sem limite de tempo
- ✅ Notificação ao admin quando novo membro entra

#### 3.2.3 Dashboard do Grupo (Tela Principal)
Seções Obrigatórias:
1. **Header com Status**: nome do grupo, imagem de capa, contador de membros ativos hoje, ícone de configurações
2. **Feed de Check-ins**: ordem cronológica reversa; foto + timestamp + nome; interações (like, comentário rápido, share); filtro temporal (hoje/semana/mês)
3. **Leaderboard Simplificado (Top 5)**: ranking compacto com nome, streak (🔥), pontos; link "Ver ranking completo"
4. **Status Diário do Usuário**: botão flutuante "Fazer Check-in" (FAB); indicador visual (✅/⏳/❌)

Critério de Aceitação:
- ✅ Feed carrega em < 2 segundos (P95)
- ✅ Scroll do feed é fluído (60 FPS)
- ✅ Interface funciona em telas de 320px até 1200px

### 3.3 Check-in de Treino e Prova Social

#### 3.3.1 Captura de Foto com Câmera Nativa
- Bloqueio Crítico: IMPOSSÍVEL selecionar imagens da galeria
  - iOS: `UIImagePickerController` com `sourceType = .camera`
  - Android: Intent de câmera restrito (`MediaStore.ACTION_IMAGE_CAPTURE`)
- Validação de Selfie: Detecção de rosto humano via ML Kit (Google Vision)
- Qualidade Mínima: >= 720p; rejeitar fotos muito escuras/borradas
- Edição Permitida: Apenas filtros básicos (brilho, contraste); proibido cortes que removam metadados

#### 3.3.2 Metadados Irremovíveis da Postagem
Estampa de Autenticação (overlay de texto não-removível):
```
┌─────────────────────────┐
│ [Nome do Usuário]       │
│ [Data/Hora Exata]       │ ← Timestamp do servidor
│ [Ícone de Verificação]  │
└─────────────────────────┘
```
- Implementar como layer separado na imagem (não como metadado EXIF)
- Posição: canto inferior esquerdo (30x30px)
- Fonte: Roboto Bold, 12px, cor branca com sombra preta (0.5 opacity)
- Impossível remover via edição pós-publicação (watermark permanente)

#### 3.3.3 Regra de Pontuação e Limite Diário
- 1 Treino Válido a Cada 24h: check-in válido entre 00:00:00 e 23:59:59 (fuso horário do usuário)
- Política de Rejeição:
  - Múltiplas tentativas no mesmo dia → apenas primeira é contabilizada
  - Foto duplicada (hash de imagem detecta) → rejeição automática
  - Fotos antigas (EXIF data) → rejeição se diferenciar > 1 hora do timestamp de upload
- Feedback Imediato: "✅ Check-in registrado! 1 ponto adicionado"

Critério de Aceitação:
- ✅ Detecção de rosto funciona em 95% dos casos (ambiente bem iluminado)
- ✅ Rejeição de fotos inválidas com mensagem clara
- ✅ Limite de 1 check-in/dia aplicado sem exceções

### 3.4 Motor Lógico de Notificações Push (Diferencial)

#### 3.4.1 Gatilho e Fluxo de Execução
Evento: Usuário faz check-in válido → Imagem postada no feed do grupo

Execução Server-Side (Cloud Function):
```
1. Usuário A faz upload de foto
2. Foto validada (face detection OK, qualidade OK)
3. Foto armazenada + timestamp registrado
4. Sistema executa função: notificaGrupo(groupId, userId)
   ├─ Buscar todos membros do grupo
   ├─ Filtrar: status_diario != "completado"
   ├─ Excluir: userId (quem postou)
   ├─ Filtrar: notif_opt_in == true
   ├─ Respeitar: quiet_hours (ex: 22h-8h)
   └─ Disparar FCM para cada usuário elegível
5. Log de tentativa registrado (analytics)
6. Retorno: {sent_to: X, failed: Y}
```

#### 3.4.2 Condição A - Usuário Ainda Não Treinou Hoje
Gatilho: Membro não possui check-in válido no dia

Conteúdo da Notificação:
- Título: "[Nome do Colega] já garantiu o treino! 💪"
- Body: "Você ainda está pendente. Não deixe a chama apagar! 🔥"
- Deep Link: `app://group/[groupId]`
- Ícone: Avatar do usuário que fez check-in
- Badge: Mostrar "1" até ser clicada

Frequência: Máximo 1 notificação por hora no mesmo grupo (evitar spam)

Timing: Enviar imediatamente, mas respeitar janela de silêncio do usuário

Critério de Aceitação:
- ✅ CTR (Click-Through Rate) da notificação > 25%
- ✅ Notificação chega em < 5 segundos após check-in
- ✅ Taxa de envio bem-sucedido > 95% (FCM delivery)

#### 3.4.3 Condição B - Usuário Já Treinou Hoje
Gatilho: Membro possui `status_diario = "completado"`
Ação: Usuário é excluído da lista de envio
Justificativa: Reduzir notificação spam; manter app útil vs. irritante
Registro: Log de exclusão para analytics (medir padrão de múltiplos treinos/dia)

#### 3.4.4 Configurações de Notificação por Usuário
- Ativar/Desativar notificações por grupo
- Definir horário de quiet hours (ex: 22h-8h)
- Preferência de notificação: Som / Vibração / Silenciosa
- Frequência máxima: A cada 1h (rate limit)

### 3.5 Sistema de Gamificação e Ranqueamento

#### 3.5.1 Leaderboard Contínuo
| Métrica | Fórmula | Periodicidade |
|---|---|---|
| Pontos | 1 ponto = 1 check-in válido | Tempo real |
| Streak (Chama) | Dias consecutivos com check-in | Tempo real |
| Vitória Semanal | Top 1 pontuador na semana | Segundas 00:00 |
| Vitória Mensal | Top 1 pontuador no mês | Primeiros dias |

Visualizações de Leaderboard:
- Feed Contínuo (padrão): Rank 1-3 com destaques
- Leaderboard Expandido: tabela completa com scroll vertical; filtro semanal/mensal/geral; destaque da posição do usuário logado; exibição Posição # | Nome | Streak 🔥 | Pontos

Desempates:
- Se pontos iguais → Quem chegou primeiro permanece acima
- Streak é visual complementar, não afeta posição

Critério de Aceitação:
- ✅ Leaderboard atualiza em < 10 segundos após novo check-in
- ✅ Consistência de dados: Score no DB = Score na UI (testes diários)
- ✅ Suporta até 10.000 membros simultâneos por grupo

#### 3.5.2 Mecânica de Ofensivas (Streaks)
Definição: Contador de dias consecutivos com pelo menos 1 check-in válido
Visualização: 🔥 Contador numérico (ex: 🔥 15)

Lógica:
- Streak incrementa automático a cada novo dia com check-in
- Streak reseta para 0 se usuário faltar 1 dia
- Aviso visual 24h antes: "Faltam 6 horas para perder sua chama!" (enviado às 18h)
- Histórico: Guardar "melhor streak" (máximo já alcançado)

Badges Alcançados por Streak:
- 🔥 3 dias: "Iniciante Disciplinado"
- 🔥 7 dias: "Uma Semana de Glória"
- 🔥 30 dias: "Mês de Ouro"
- 🔥 100 dias: "Lendário"

Critério de Aceitação:
- ✅ Streak visualizado em tempo real nas 3 primeiras posições do leaderboard
- ✅ Badges aparecem no perfil do usuário
- ✅ Notificação de "risco de perder streak" chega com 6-24h de antecedência

#### 3.5.3 Punição Simbólica ("Shame Badge")
Gatilho: Usuário inativo por > 3 dias (sem check-in)
Visualização: 😴 Ícone de "Inativo" ao lado do nome no leaderboard
Descrição: "Dormindo há [N] dias"
Duração: Desaparece assim que usuário faz novo check-in

Efeito Psicológico:
- Não diminui pontos (apenas visual)
- Aumenta pressão social sutilmente
- Ao voltar, ganhar badge de "Ressurreição" (🔄 Revival) para recompor reputação

Critério de Aceitação:
- ✅ Badge aparece em < 1 minuto após atingir 3 dias de inatividade
- ✅ Mensagem de incentivo automática: "Vamos, só falta 1 treino pra voltar ao jogo!"

## 4. Requisitos Não-Funcionais

### 4.1 Performance
| Métrica | Alvo | Teste |
|---|---|---|
| Tempo de Carregamento Inicial | < 3s | Conexão 4G |
| Feed Scroll (FPS) | 60 FPS | Scroll contínuo 30seg |
| Upload de Foto | < 10s | 5MB arquivo, 4G |
| Ranking Atualizar | < 10s | Após novo check-in |
| Notificação Push Entregar | < 5s | Banco de dados até device |
| Latência P95 | < 500ms | Qualquer operação |

Testes Recomendados:
- Load testing: 10.000 usuários simultâneos em 1 grupo
- Stress test: 100 check-ins/minuto no mesmo grupo

### 4.2 Segurança

#### 4.2.1 Autenticação & Autorização
- ✅ Todos os endpoints requerem JWT válido
- ✅ Tokens assinados com RS256 (chave RSA privada)
- ✅ Refresh token: validade de 30 dias
- ✅ Access token: validade de 1 hora
- ✅ Permissões por grupo: Membro (read/write próprio check-in) vs. Admin (delete/kick members)

#### 4.2.2 Proteção de Dados
- ✅ Encriptação TLS 1.3 para todas comunicações HTTP
- ✅ Senhas armazenadas com bcrypt (salt rounds = 12)
- ✅ Dados pessoais (email, telefone) encriptados em repouso (AES-256)
- ✅ Apenas últimos 4 dígitos de telefone exibidos na UI
- ✅ ZERO armazenamento de fotos em cache do cliente (deleteOnExit)

#### 4.2.3 Prevenção de Fraude
- ✅ Rate limiting: máx. 5 requisições/segundo por IP
- ✅ CAPTCHA após 3 tentativas falhas de login
- ✅ Detecção de atividade suspeita: Múltiplos logins simultâneos → logout forçado
- ✅ Check-in com geolocalização: Rejeitar check-in se não-consistente com história de localização do usuário
- ✅ Validação de face: ML Kit detecta rosto humano (bloqueio de fotos de terceiros)

#### 4.2.4 OWASP Top 10 Compliance
- ✅ Validação de input em 100% dos endpoints (SQL injection mitigation)
- ✅ Sanitização de XSS em comentários/bios
- ✅ CSRF tokens em formulários (se aplicável)
- ✅ Dependency scanning: Snyk + Dependabot

### 4.3 Escalabilidade
- ✅ Arquitetura serverless (Firebase/Supabase): Auto-scaling automático
- ✅ Database indexação: Índices em groupId, userId, timestamp
- ✅ Caching: Redis (dados quentes: leaderboards, feeds)
- ✅ CDN: Cloudflare/Cloudfront para distribuição de imagens
- ✅ Preparação para 1 milhão de usuários com < 500ms P95

### 4.4 Confiabilidade & Disponibilidade
- ✅ SLA: 99.9% de uptime (máx. 43 min downtime/mês)
- ✅ Backup automático: Daily incremental + Weekly full (retenção 90 dias)
- ✅ Disaster recovery: RTO < 1h, RPO < 15 min
- ✅ Monitoramento 24/7: CloudWatch / DataDog
- ✅ Alertas automáticos para: Taxa de erro > 1%, Latência P95 > 1s

### 4.5 Compatibilidade & Acessibilidade
| Requisito | Cobertura |
|---|---|
| iOS | Mín. 12.0 (suporte 95% de devices) |
| Android | Mín. 6.0 (suporte 98% de devices) |
| Acessibilidade | WCAG 2.1 AA (testes automatizados) |
| Teclado | 100% navegável sem mouse |
| Screen Reader | VoiceOver (iOS) + TalkBack (Android) testado |
| Contraste | Mín. 4.5:1 para texto normal |

### 4.6 Observabilidade & Analytics
- ✅ Logging centralizado: Datadog / ELK Stack
- ✅ Tracing distribuído: Jaeger / X-Ray
- ✅ Métricas de negócio: Amplitude / Mixpanel (DAU, MAU, Retention D1/D7/D30, Churn rate, NPS)

## 5. Conformidade Legal e Privacidade

### 5.1 LGPD (Brasil)
- ✅ Política de Privacidade acessível no app
- ✅ Consentimento explícito para coleta de dados pessoais, geolocalização, fotografias
- ✅ Direito ao esquecimento: exclusão total via compliance@[domain]
- ✅ Portabilidade de dados: Export em JSON em 30 dias
- ✅ Data Protection Officer (DPO): Nomeado e contactável

### 5.2 Termos de Serviço
Cláusulas sobre: proibição de conteúdo ilegal/ofensivo/NSFW; responsabilidade do usuário; direito de remover conteúdo violador; sem garantia de acesso ininterrupto; limitação de responsabilidade da empresa.

### 5.3 Políticas de Moderação
- ✅ Reporte de conteúdo: Botão "⚠️ Denunciar" em cada foto
- ✅ Revisão humana em < 24h para conteúdo reportado
- ✅ Ban automático se acumular 3+ denúncias
- ✅ Recursos: Usuário pode apelar via email

### 5.4 Conformidade de Cookies
- ✅ Banner de consentimento se usar analytics (Mixpanel, Amplitude)
- ✅ Opção "Rejeitar" deve ser tão fácil quanto aceitar

## 6. Requisitos de Teste

### 6.1 Estratégia de Testes
- **Testes Unitários**: cobertura > 80% do código crítico (auth, scoring, notificações); Jest/XCTest/JUnit; a cada commit (CI/CD)
- **Testes de Integração**: fluxos end-to-end (Cadastro → Criar grupo → Check-in → Notificação); mock de Firebase/Supabase; antes de cada release
- **Testes de Carga**: JMeter/k6/Gatling; cenário de 10.000 check-ins simultâneos; alvo P95 < 1s, erro < 0.1%
- **Testes de Aceitação (UAT)**: beta com 3-5 grupos, 20-50 usuários reais, 2-4 semanas; NPS > 40, bugs críticos = 0
- **Testes de Segurança**: OWASP Top 10 pentest; fuzzing de input; verificação de secrets

### 6.2 Critérios de Liberação (DoD)
- ✅ Testes unitários passando (100% do código novo)
- ✅ Cobertura de testes >= 80%
- ✅ Code review aprovado por 2 desenvolvedores
- ✅ Sem bugs críticos/altos abertos
- ✅ Performance dentro de SLA
- ✅ Documentação atualizada

## 7. Análise de Riscos

### 7.1 Riscos Técnicos
| # | Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|---|
| T1 | Notificações push não entregam (Firebase down) | Média (5%) | Alto | Fallback: Email; retry automático |
| T2 | Detecção de rosto falha (selfie inválida) | Média (10-15%) | Médio | Permitir 1 retry/dia; feedback claro |
| T3 | Vazamento de fotos (segurança) | Baixa (1%) | Crítico | Encriptação em repouso; access control; auditoria |
| T4 | Escalabilidade insuficiente (1M users) | Média (30%) | Alto | Load testing; sharding automático |
| T5 | Deep linking não funciona (iOS 14.5+) | Baixa (5%) | Médio | Testar em todos iOS versions; fallback URL |

### 7.2 Riscos de Negócio
| # | Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|---|
| B1 | Baixa adoção inicial (Market Fit) | Média-Alta (40%) | Crítico | MVP lean; early adopters; feedback loops |
| B2 | Churn alto após 30 dias | Alta (60%) | Crítico | Gamificação forte; push notifications; eventos semanais |
| B3 | Concorrência de apps similares | Média (30%) | Alto | Diferencial: notificações automáticas; comunidade |
| B4 | Dificuldade de monetização | Média (35%) | Alto | B2B focus (academias/PTs); freemium agressivo |
| B5 | Prazo de desenvolvimento atrasa | Média (25%) | Médio | Sprint de 2 semanas; daily standups; buffer de 2 semanas |

### 7.3 Riscos Legais/Compliance
| # | Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|---|
| L1 | Violação de LGPD | Baixa (5%) | Crítico (multa até R$ 50M) | Auditoria legal; compliance officer |
| L2 | Conteúdo ilegal/NSFW não moderado | Média (20%) | Alto (remoção da app store) | Sistema de reporte; revisão 24h; automoderação com AI |
| L3 | Reclamações de pressão psicológica | Média (15%) | Médio | Disclaimer claro; opção de saída; bem-estar primeiro |

## 8. Modelo de Negócios e Monetização

### 8.1 Plano Free Tier (Freemium)
- Grupos ilimitados (criação); máximo 7 membros por grupo
- Funcionalidades completas: ranking, streaks, notificações
- Retenção de histórico: 30 dias; sem análises ou exportação
- Objetivo: Tração viral (network effect) | Preço: R$ 0

### 8.2 Plano Premium / Plus (B2C)
- Grupos ilimitados com até 50 membros cada
- Histórico de 1 ano (permanente); exportação de relatório (PDF/CSV)
- Gráficos de consistência pessoal (heatmap); customização de emblemas/badges
- Prioridade no suporte (resposta < 24h)
- Preço: Mensal R$ 19,90/mês | Anual R$ 179,90/ano (desconto 25%)
- Projeção: 10% de conversão de freemium → 150k usuários Premium = R$ 286k/mês

### 8.3 Plano B2B (Empresas/Academias/Box CrossFit)
- Grupos ilimitados com membros ilimitados
- Dashboard web de admin (aderência, relatórios de engajamento, customização de logo/cores)
- Integração de cadastro (API ou CSV); sem limite de histórico
- Suporte prioritário (telefone + email); 2 anos de retenção de dados
- Preço: até 100 alunos R$ 299/mês | 101-500 alunos R$ 699/mês | 500+ alunos R$ 1.499/mês (custom)
- Projeção: 500 academias × R$ 500/mês = R$ 250k/mês

### 8.4 Receita Alvo (18 meses)
| Período | Free Users | Premium Users | B2B Clientes | Receita MRR |
|---|---|---|---|---|
| Mês 1-3 | 10k | 100 | 5 | R$ 3k |
| Mês 4-6 | 50k | 2k | 20 | R$ 50k |
| Mês 7-12 | 150k | 15k | 150 | R$ 350k |
| Mês 13-18 | 300k | 30k | 300 | R$ 850k |

## 9. Arquitetura Técnica Detalhada

### 9.1 Stack Tecnológico Recomendado
| Camada | Tecnologia | Justificativa | Custo/mês |
|---|---|---|---|
| Mobile | Flutter | 1 codebase; iOS + Android; 120fps | Aberto |
| Backend | Firebase/Supabase | BaaS robusto; real-time; serverless | $200-500 |
| Auth | Firebase Auth + Twilio | OTP confiável; fallback SMS | $300 |
| Database | Firestore/PostgreSQL | Real-time sync; indexação automática | $150-300 |
| Storage | Firebase Storage | Upload/download rápido; $0,018/GB | $50-150 |
| Notificações | Firebase Cloud Messaging | Grátis; alta taxa de delivery | Grátis |
| Analytics | Amplitude | Eventos personalizados; retenção; funnels | $300-500 |
| Monitoramento | Firebase Crashlytics + DataDog | Real-time crash reports; performance | $100-200 |
| CDN | Cloudflare | Cache de imagens; DDoS protection | $50-200 |

Custo Total Inicial: R$ 2.500-3.000/mês (infraestrutura)

### 9.2 Diagrama de Arquitetura (Simplificado)
```
┌─────────────────────────────────────────────────────────┐
│              FLUTTER APP (iOS/Android)                  │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐   │
│  │  Câmera UI   │  │  Leaderboard │  │  Push Notif │   │
│  │  & Check-in  │  │  Dashboard   │  │  Listener   │   │
│  └──────────────┘  └──────────────┘  └─────────────┘   │
└────────────┬──────────────────────────────────────────┘
             │ HTTPS/WSS (TLS 1.3)
             ▼
┌─────────────────────────────────────────────────────────┐
│         FIREBASE/SUPABASE (Backend as a Service)        │
│  ┌──────────────────┐       ┌──────────────────────┐    │
│  │ Authentication   │       │ Cloud Functions      │    │
│  │ (OTP via SMS)    │       │ (Notif Trigger)      │    │
│  └──────────────────┘       └──────────────────────┘    │
│          │                            │                 │
│          ├───────────────┬────────────┤                 │
│          ▼               ▼            ▼                 │
│  ┌──────────────────────────────────────────────────┐   │
│  │          Firestore / PostgreSQL Database          │   │
│  │  Collections: users, groups, checkins,             │   │
│  │  leaderboards, notifications                        │   │
│  └──────────────────────────────────────────────────┘   │
│          │                ▲                             │
└──────────┼────────────────┼─────────────────────────────┘
           │                │
           ▼                ▼
    ┌────────────────┐  ┌──────────────────┐
    │ Firebase       │  │ Firebase Cloud   │
    │ Storage (Imag) │  │ Messaging (FCM)  │
    └────────────────┘  └──────────────────┘
           │                     │
           ▼                     ▼
    ┌────────────────┐  ┌──────────────────┐
    │ CloudFront CDN │  │ iOS/Android      │
    │ (distribuição) │  │ (delivery de     │
    │                │  │ notificação)     │
    └────────────────┘  └──────────────────┘
```

### 9.3 Flow de Notificações (Detalhado)
```
1. USER A FAZ CHECK-IN
   - Abre câmera app → tira selfie → sistema valida rosto (ML Kit)
   - Upload para Firebase Storage → cria doc em collection 'checkins'

2. CLOUD FUNCTION TRIGGERED (onChange checkins_collection)
   if (newCheckIn.isValid) {
     buscar membros do grupo, exceto autor
     para cada membro com status "pending":
       enviar notificação "[autor] já garantiu! Não fica pra trás! 🔥"
   }

3. FCM SENDS NOTIFICATION
   - Target devices (iOS + Android); delivery confirmation logged
   - Deep link: app://group/[groupId]; badge count incrementado

4. USER B RECEBE PUSH
   - Clica → deep link abre feed do grupo → vê foto do User A
   - Estímulo psicológico → faz seu check-in → loop se repete
```

## 10. Roadmap Detalhado e Cronograma

### 10.1 Fase 1: Design & Prototipagem (4 semanas)
Entregáveis: personas, user journey maps, wireframes Figma (10+ telas), protótipo interativo, design system, feedback report de beta testers.
Time: 1 PM, 2 UX/UI Designers, 1 UX Researcher. Budget: R$ 40k.

### 10.2 Fase 2: MVP Development (12 semanas)
Sprints (2 semanas cada):
1. Infraestrutura & Auth
2. (cont.) Auth
3. Onboarding & Perfil
4-5. Grupos & Convites
6-7. Check-in & Câmera
8-9. Leaderboard & Scoring
10-11. Push Notifications
12. Polish & Bug Fixes

Time: 3 Backend Devs, 3 Mobile Devs, 1 QA, 1 DevOps. Budget: R$ 180k.
Entregáveis: app com todas features MVP, 80%+ cobertura de testes, documentação de API, deploy em TestFlight + Google Play Beta.

### 10.3 Fase 3: Beta Testing & Iterações (6 semanas)
Grupos Beta (3-5 grupos, 20-50 usuários): interno (dogfooding), influencer fitness, academia piloto, CrossFit.
Métricas: crash rate < 1%, FCM delivery > 95%, CTR notificação > 25%, NPS >= 40, bugs críticos = 0.
Budget: R$ 30k.

### 10.4 Fase 4: Go-to-Market & Lançamento Público (Contínuo)
Soft Launch (1 semana) → Public Launch.
Canais: content marketing (TikTok/Reels), challenge viral "#30DaysStreak", partnerships com 50-100 PTs micro-influencers, referral, SEO/blog.
Métricas (6 meses): 50k usuários ativos, 10% Premium conversion, NPS >= 50, D1 retention > 40%, D30 retention > 25%.
Budget: R$ 100k.

### 10.5 Timeline Consolidada
Total Roadmap: 6-7 meses até público (Design 4 sem → Development 12 sem → Beta 6 sem → Launch contínuo).

## 11. Métricas de Sucesso & KPIs

### 11.1 Aquisição
| KPI | Mês 3 | Mês 6 | Mês 12 |
|---|---|---|---|
| Downloads | 5k | 50k | 500k |
| Usuários Cadastrados | 3k | 30k | 400k |
| Conversão Install→Signup | 60% | 70% | 75% |
| CAC | R$ 15 | R$ 12 | R$ 8 |

### 11.2 Engajamento
- DAU >= 60% do MAU; Session Duration >= 5 min; Check-ins/usuário/mês >= 20; Streak médio >= 5 dias

### 11.3 Retenção
- D1 >= 40%; D7 >= 25%; D30 >= 15%; Churn mensal <= 50%

### 11.4 Monetização
| KPI | Mês 6 | Mês 12 |
|---|---|---|
| Premium Conversion | 8% | 12% |
| ARPU | R$ 2,50 | R$ 4,50 |
| MRR | R$ 50k | R$ 350k |
| LTV:CAC | >= 3:1 | >= 5:1 |

### 11.5 Qualidade
- Crash Rate < 1%; ANR < 0.5%; Notif Delivery > 95%; API Latência P95 < 500ms; App Store Rating >= 4.5⭐

### 11.6 Negócio
- NPS >= 50; CSAT >= 85%; Payback Period <= 6 meses; Gross Margin >= 70%

## 12. Plano de Suporte ao Usuário & Comunidade

### 12.1 Canais de Suporte
- In-app Help (FAQ); Email support@[domain] (< 24h); WhatsApp Business chatbot; Discord Community

### 12.2 Comunidade & Engajamento
- Weekly Challenge viral; Leaderboard Global; Hall da Fama mensal; Feedback loop in-app

## 13. Exclusões do Escopo (MVP)
- ❌ Integração com Apple HealthKit / Google Fit
- ❌ Planos de treino personalizados
- ❌ Integração com wearables (smartwatch)
- ❌ Monetização de dados (analytics vendidos)
- ❌ Sistema de chat/mensagens diretas (v2)
- ❌ Sincronização de treinos com apps terceiros
- ❌ Dashboard web completo (apenas admin web v2)
- ❌ Suporte multi-idioma (apenas português/inglês v2)

## 14. Dependências & Riscos Críticos

### 14.1 Dependências Externas
- 🔴 Crítica: Aprovação nas app stores (Apple + Google) — lead time 2-7 dias
- 🔴 Crítica: Disponibilidade de Firebase/Supabase (SLA 99.9%)
- 🟡 Alta: Integração FCM
- 🟡 Alta: API de SMS (Twilio) para OTP

### 14.2 Riscos que Podem Causar Atraso
- Rejeição da App Store → testes de compliance antecipados
- Problema de deep linking iOS → fallback URL scheme
- Escalabilidade Firestore → sharding antecipado; testes de load
- Perda de momentum (churn) → push notifications agressivas; events semanais

## 15. Documentação & Entregáveis

### 15.1 Documentação Técnica
- API REST specification (OpenAPI/Swagger); database schema; Cloud Functions docs; ADRs; CI/CD pipeline docs

### 15.2 Documentação de Produto
- PRD detalhado; user stories com acceptance criteria; wireframes/protótipos (Figma); design system; help/FAQ

### 15.3 Testes & QA
- Test cases; regression suites; performance test reports; security audit report

## Resumo Executivo
- **Visão**: App que usa pressão social e gamificação para criar consistência em treinos.
- **Diferencial**: Notificações automáticas baseadas em ações de outros membros; anti-spam inteligente.
- **Timeline**: 7 meses até público; MVP funcional em 3 meses.
- **Investimento Inicial**: ~R$ 250k (time + infraestrutura)
- **Receita Estimada (18 meses)**: R$ 850k MRR
- **Sucesso**: 50k usuários ativos, 10% Premium, D30 retention >15%, NPS > 50
- **Risco Principal**: Churn alto se gamificação/notificações não forem bem calibradas.
- **Mitigação**: Beta testing rigoroso; feedback loops frequentes; ajustes rápidos.

---

# Escopo de Trabalho e Desenvolvimento — Especificação Técnica

Versão: 1.0 | Duração Estimada: 12 semanas (MVP) | Budget Estimado: R$ 180.000 - R$ 220.000

## 1. Visão Geral do Projeto

### 1.1 Descrição Executiva
Aplicativo mobile (iOS + Android) que usa pressão social positiva e notificações push inteligentes para manter usuários consistentes com exercícios físicos. Notificações são disparadas automaticamente quando um membro do grupo treina, criando FOMO e incentivo para outros membros.

### 1.2 Objetivos Técnicos
- ✅ MVP funcional em 12 semanas
- ✅ Performance: Latência P95 < 500ms em todos endpoints
- ✅ Segurança: OWASP Top 10 compliance + LGPD
- ✅ Escalabilidade: Suportar 10.000 usuários simultâneos no primeiro ano
- ✅ Retenção: DAU/MAU > 60% com NPS > 50

### 1.3 Perfil de Usuários
| Persona | Volume Esperado | Comportamento Principal |
|---|---|---|
| Promoter (Admin) | 10% | Cria grupos, convida membros |
| Competitivo | 30% | Check-in diário, obsessão com ranking |
| Procrastinador | 50% | Treina quando vê outros treinando |
| Casual | 10% | Participa ocasionalmente |

## 2. Tecnologias & Ambiente

### 2.1 Stack de Desenvolvimento Recomendado

**Frontend (Mobile)**: Flutter 3.16+ / Dart 3.2+

Dependências críticas: `image_picker`, `firebase_core`, `firebase_auth`, `firebase_storage`, `firebase_messaging`, `cloud_firestore`, `google_mlkit_face_detection`, `cached_network_image`, `intl`, `provider`, `dio`, `shimmer`, `lottie`.

Dev dependencies: `flutter_test`, `mocktail`, `integration_test`, `flutter_linter`.

**Backend**: Firebase/Supabase (primário: Firestore + Auth + Storage + Cloud Functions Node.js + FCM; fallback: PostgreSQL/Supabase com PostgREST)

**Cloud Infra**: Firebase Hosting/Vercel, Cloudflare CDN, Firebase Crashlytics + DataDog, Firebase Cloud Logging/ELK

### External Services
- Auth/OTP: Twilio SMS API (fallback WhatsApp); Google Cloud Vision (ML Kit face detection)
- Storage & CDN: Firebase Cloud Storage; Cloudflare
- Analytics: Firebase Analytics, Amplitude, Mixpanel (opcional)
- Monitoring: Firebase Crashlytics, DataDog, Sentry

### 2.2 Ambiente de Desenvolvimento
- Android SDK 34 (min 21), iOS mín. 12.0 (target 16.0+), Xcode 14.3+, Firebase Emulator local
- CI/CD: GitHub Actions — lint/format → unit tests (>80% coverage) → build APK/IPA → deploy staging → E2E tests

### 2.3 Requisitos de Máquina do Desenvolvedor
- CPU 4+ cores (8 recomendado); RAM 16GB mín. (32GB recomendado); Storage 50GB SSD livre; Bandwidth mín. 10Mbps

## 3. Estrutura do Projeto

### 3.1 Organização de Diretórios (Flutter)
```
fitness_app/
├── android/ , ios/
├── lib/
│   ├── main.dart
│   ├── config/          (firebase_config, routes, theme)
│   ├── models/           (user, group, checkin, leaderboard, notification)
│   ├── repositories/      (auth, group, checkin, notification, storage)
│   ├── services/          (auth, camera, push_notification, deep_linking, analytics)
│   ├── providers/         (auth, group, checkin, user)
│   ├── screens/
│   │   ├── auth/          (login, otp_verification, registration)
│   │   ├── home/          (home, groups_tab, profile_tab)
│   │   ├── group/         (group_detail, group_feed, group_leaderboard, create_group)
│   │   ├── checkin/       (camera, photo_review, checkin_confirmation)
│   │   └── settings/      (settings, notifications_settings, profile_edit)
│   ├── widgets/
│   │   ├── common/, checkin/, leaderboard/, group/
│   ├── utils/             (constants, validators, date_utils, image_utils, logger)
│   └── exceptions/        (auth, network, validation)
├── test/ (unit/, widget/, integration/)
├── pubspec.yaml, analysis_options.yaml, firebase.json
```

### 3.2 Backend Cloud Functions (Node.js)
```
functions/
├── src/
│   ├── index.ts
│   ├── config/            (firebase.config, constants)
│   ├── functions/
│   │   ├── auth/          (onUserCreate, onUserDelete)
│   │   ├── checkin/       (onCheckinValidated, onCheckinStored, triggerNotifications)
│   │   ├── group/         (onGroupCreated, onGroupDeleted)
│   │   ├── notifications/ (sendPushNotification, trackNotificationDelivery)
│   │   └── scheduler/     (dailyStreakReset, dailyNotificationSender)
│   ├── services/          (checkinValidator, faceDetectionService, notificationService, scoringService)
│   ├── models/            (User, Group, Checkin, Notification)
│   ├── middleware/        (auth, errorHandler, logging)
│   └── utils/             (validators, helpers)
├── tests/ (unit/, integration/, mocks/)
├── package.json, tsconfig.json, .eslintrc.json
```

## 4. Autenticação & Segurança

### 4.1 Fluxo de Autenticação

**4.1.1 Registro de Novo Usuário** — `POST /auth/register` gera OTP via `firebaseAuth.signInWithPhoneNumber`; `POST /auth/verify-otp` valida o código, cria credencial e grava o documento do usuário em `users/{uid}` no Firestore com preferências padrão de notificação (quiet hours 22h-8h).

Critério de Aceitação:
- ✅ SMS entregue em < 15 segundos
- ✅ Taxa de sucesso > 99% (monitorar com Sentry)
- ✅ Código expira após 10 minutos
- ✅ Máximo 3 tentativas de OTP; depois CAPTCHA

**4.1.2 Login de Usuário Existente** — `POST /auth/login` verifica existência do usuário pelo telefone e reenvia OTP. Login biométrico (Face ID/Touch ID/Biometric Android) usa `local_auth` com `biometricOnly: true` e recupera o usuário em cache do secure storage.

### 4.2 Segurança - JWT & Autorização

**4.2.1 Token Management** — Cloud Function `generateCustomToken` cria custom tokens via `admin.auth().createCustomToken` com claims (`role`, `iat`, `exp` de 30 dias).

**Firestore Security Rules** (resumo):
- Regra padrão: negar tudo
- `users/{userId}`: leitura/escrita apenas pelo próprio uid; leitura liberada para membros do mesmo grupo
- `groups/{groupId}`: leitura para membros; criação livre para autenticados; update/delete apenas pelo `createdBy` (admin)
  - `groups/{groupId}/checkins/{checkinId}`: leitura para membros do grupo; criação para autenticados; delete apenas pelo autor
- `notifications/{userId}/messages/{notificationId}`: leitura apenas pelo próprio usuário

### 4.3 Proteção contra Fraude

**4.3.1 Validação de Check-in** — Cloud Function `validateCheckinImage(imageUrl, userId, groupId, timestamp)`:
1. Detecção de rosto via Google Cloud Vision (`faceDetection`); rejeita se nenhum rosto detectado
2. Verifica confiança mínima de 70% (`detectionConfidence >= 0.7`); rejeita abaixo disso
3. Verifica se o usuário já fez check-in no dia corrente (comparação por data zerada em horas/minutos/segundos)

> **Nota**: o documento original termina aqui — foi truncado pela fonte em 50.000 caracteres antes de completar a seção 4.3 e as seções seguintes (5 em diante: APIs & Integração, Estrutura de Banco de Dados, Testes & QA, Deploy & DevOps, Cronograma & Milestones, Riscos & Mitigation do documento de especificação técnica). Se precisar do restante, cole a continuação do texto original.
