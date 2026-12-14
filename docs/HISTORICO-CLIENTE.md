# 🐕 Yorkshire Canil Brazil — Histórico do Cliente

---

## 📋 Dados do Cliente

```
Cliente:          Yorkshire Canil Brazil
Contato:          Thiago
Site .com.br:     yorkshirecanilbrazil.com.br (GitHub Pages — Sergio)
Site .com:        yorkshirecanilbrazil.com (Wix — Thiago, 10 anos histórico)
Nicho:            Criação e venda de Yorkshire Terrier
Google Ads ID:    550-651-2270
Conta Google Ads: yorkshirecanilbrazil@gmail.com
MCC:              967-971-4188 (Ss technologies ltda)
GTM:              GTM-PTLTVTHG
GA4:              552661371
Agência parceira: GOB Marketing (Barbara Passos)
Dashboard:        https://yorkshire.sstechnologies-cloud.com/painel-thiago.html
```

---

## 💰 Contrato

- Gestão mensal: a definir
- Bot IA WhatsApp: R$ 4.000 setup + R$ 300/mês (em negociação)
- Investimento Google Ads: pago direto pelo cliente

---

## 🛠️ Infraestrutura

```
.com.br:     GitHub Pages → AWS (migração feita)
.com:        Wix (Thiago — não mexer)
CDN:         CloudFront
Painel:      AWS S3 (yorkshire.sstechnologies-cloud.com)
Bot:         AWS Lambda + DynamoDB (conta AWS separada)
```

---

## 📊 Métricas de Referência

### Junho/2026 (baseline)
| Métrica | Valor |
|---|---|
| Leads (25 dias) | 1.272 |
| CPC médio | R$ 0,51 |
| Custo/lead | R$ 4,06 |
| Conversão .com.br | 14,9% |
| Conversão .com | 13,9% |
| Investimento | R$ 5.167 |

### Julho/2026 (7 dias — melhor período)
| Métrica | Valor |
|---|---|
| Leads | 543 |
| CPC | R$ 0,42 |
| Custo/lead | R$ 3,54 |
| Investimento | R$ 1.925 |

### Agosto/2026 (pós-reestruturação)
| Métrica | Valor |
|---|---|
| Leads (7 dias) | 118 |
| CPC | R$ 1,93 |
| Custo/lead | R$ 10,56 |
| Investimento | R$ 1.249 |

---

## 📅 Linha do Tempo

| Data | Evento |
|---|---|
| Abr/2026 | Início das campanhas Google Ads |
| 22/04/2026 | Campanhas .COM e Performance Max criadas |
| Jun/2026 | Melhor período — 1.272 leads em 25 dias |
| 06/2026 | Campanha .COM.BR [06.26] criada |
| Jul/2026 | Pagamento bloqueado — campanhas pararam |
| 20/08/2026 | Thiago regularizou pagamento |
| 05/08/2026 | Reestruturação completa — campanha [08.26] criada |
| 03/09/2026 | Ajustes com profissional do Google (keywords, segmentação, grupos, exclusões de conteúdo) |
| Set/2026 | ✅ Acesso Admin do Sergio restaurado na conta Google Ads |
| Set/2026 | ✅ Keywords negativas adicionadas: "adoção", "adotar", "castração" |
| Set/2026 | ✅ Campanha Wix pausada — budget redirecionado para .com.br |
| Set/2026 | ✅ Painel do Thiago: horário de Brasília implementado |
| 22/09/2026 | Análise completa via API: 272 conversões, R$5.536 investidos, R$20,35/conv, CTR 17,88% (últimos 30 dias) |
| 22/09/2026 | **Ações pendentes** (aguardando acesso editor no Google Ads — atualmente só visualizador) |
| Set/2026 | Lambda refatorada para multi-cliente (Yorkshire + Procap) — roteamento por path |
| Set/2026 | Painel expandido: AbsTop IS e Top IS adicionados à tabela de Impression Share |
| 30/09/2026 | **Relatório 7 dias enviado ao Thiago** — 59 conv, R$1.238,52, R$20,99/conv, CTR 21,21%, IS 52,5% |
| 30/09/2026 | Top horários: 10h (7 conv, R$14,06) e 9h (6 conv, R$14,42) |
| 30/09/2026 | Top keywords: "yorkshire micro" (8 conv, R$11,17) e "valor de yorkshire terrier" (8 conv, R$19,79) |
| 30/09/2026 | Oportunidade identificada: 47,5% impressões perdidas (19,3% budget, 28,2% ranking) — sugerido aumento de budget |
| 17/11/2026 | **Stories automáticos no ar** — Lambda `ss-yorkshire-stories` publicando 2x/dia (7h e 18h Brasília) |
| 17/11/2026 | 4 mídias no S3 `sstech-cdn-unified/yorkshire-stories/` (story-01 a story-04) em rotação |
| 17/11/2026 | Token renovação automática — Lambda `ss-yorkshire-token-renewer` a cada 45 dias via EventBridge |
| 17/11/2026 | CloudWatch Alarm + SNS configurados — e-mail em caso de falha na publicação |
| 17/11/2026 | App Meta: `yorkshire-stories` (id `2349383575601565`) — permissões: instagram_basic, instagram_content_publish |
| 17/11/2026 | Instagram ID: `17841401887935389` (@yorkshire.canilbrazil) — BM `yorkshire.canilbrazil` (id `3084045798548292`) |
| 17/11/2026 | **Arquitetura migrada para Step Functions** — publica todos os stories em sequência (1x/dia, 90s intervalo) |
| 17/11/2026 | 33 vídeos no S3 `sstech-cdn-unified/yorkshire-stories/` (story-01 a story-33) — story-07 com música |
| 17/11/2026 | EventBridge `ss-yorkshire-stories-manha` → 5h Brasília (8h UTC) — pronto às 7h |
| 17/11/2026 | EventBridge `ss-yorkshire-stories-noite` desativado — publicação 1x/dia |
| 17/11/2026 | Step Function `ss-yorkshire-stories-flow` — lista S3 → loop MaxConcurrency:1 → publica → wait 90s |
| 17/11/2026 | Mídias locais em `C:\Projetos Git\Yorkshire-canil-brazil\Stories midias\` |
| 27/11/2026 | **12 imagens AD_IMAGE subidas** na Search [08.26] — 6 landscape + 6 square |
| 27/11/2026 | **8 SaveClips reprovados removidos** da Search via CampaignAsset remove |
| 27/11/2026 | PMax asset group `6640446336` — script `_substituir-assets-yorkshire.mjs` pronto mas **NÃO executado** |
| 28/11/2026 | **PageSpeed corrigido**: performance 64 → 84-89 (preload posters + media.json) |
| 28/11/2026 | **Core Web Vitals reais aprovados**: LCP 1,7s / INP 158ms / CLS 0 |
| 28/11/2026 | **Navegação agêntica**: 2/3 → 3/3 (llms.txt com seção de páginas) |
| 28/11/2026 | **Acessibilidade**: 95 | SEO: 100 |
| 30/11/2026 | **Call com Thiago** — 435 contatos/30d a ~R$15/contato, 16% taxa de conversão, CTR canil yorkshire 37% |
| 30/11/2026 | Budget ajustado R$220 → R$242/dia (+R$660/mês) |
| 30/11/2026 | Target CPA definido em R$15–16 |
| 30/11/2026 | Higiene criativa: imagens reprovadas removidas → pontuação de otimização 82% |
| 30/11/2026 | PMax adiado para após Customer Match + blindagem de mensuração |
| 30/11/2026 | Cloudflare Tag Gateway: .com.br precisa entrar na Cloudflare antes de ativar (DNS ainda no Registro.br) |
| 30/11/2026 | Auction Insights: Yorkshire lidera impressões (18,47%) — pestinhasdog.com.br mais agressivo em 1ª posição (64,79%) |
| 30/11/2026 | Customer Match: lista `Yorkshire - Clientes Contratos` criada e subida (73 clientes) |
| 01/12/2026 | Audiências vinculadas em Observação na campanha Search: `Todos os visitantes`, `AdWords optimized list`, `Todos os usuários que fizeram uma conversão`, `Clientes Contratos`, `Amantes de animais`, `Amantes de cachorros`, `Comida e produtos para animais` |
| 30/11/2026 | Próxima call: **07/12 às 16h** — leitura 7d keywords + Customer Match + Cloudflare |
| 14/12/2026 | **Reunião Vinícius Torres** — aprovação para ativar Demand Gen |
| 14/12/2026 | **Demand Gen ativada** — campanha `24636393316`, R$26/dia, público All Converters + All visitors, geo SP |
| 14/12/2026 | **Search reduzida** R$242 → R$216/dia — total mantido em R$242/dia |
| 14/12/2026 | **16 keywords pausadas** no grupo 01-Compra (preço + canil/criador) — CPL acima do teto R$15 |
| 14/12/2026 | **"biewer terrier" negativado** — 21 negativas ativas no total |
| 14/12/2026 | **Painel gestor atualizado** — abas Campanhas/Keywords/Horários/Qualidade + card Eficiência vs CPA Teto |
| 14/12/2026 | **PageSpeed mobile**: 85 → **94** (GTM adiado para window.load + hero images via CloudFront) |
| 14/12/2026 | FCP 2,7s → 0,9s / LCP 3,7s → 3,1s / Speed Index 2,7s → 1,7s / Core Web Vitals reais: LCP 1,8s / INP 146ms / CLS 0 ✅ |
| 14/12/2026 | **Próxima verificação: 21/12** — leitura 7d pós-pausas + primeiros dados Demand Gen |

---

## 🔑 Quality Score

| Site | QS Landing Page |
|---|---|
| Wix (.com) | 2 (abaixo da média) |
| Estático (.com.br) | 4.8 ✅ |

---

## ⚙️ Campanhas Ativas

| Campanha | Status | Observação |
|---|---|---|
| [.COM.BR] [08.26] Rede de Pesquisa | Ativa | Nova — ainda em aprendizado |
| [.COM.BR] [06.26] Rede de Pesquisa | Ativa | Melhor custo/lead (R$ 3,37) |
| [22.04.26] Performance Max | Ativa | CPC R$ 0,22 |
| [.COM] [22.04.26] Rede de Pesquisa | Pausada | — |

---

## 🤖 Bot IA — Status

```
Infraestrutura: AWS Lambda + DynamoDB + SQS
Número bot:     Triagem no número principal
Leads quentes:  Transferidos para número separado do Thiago
GCLID:          NÃO implementado (Fase 1 do LIH)
DynamoDB Streams: NÃO habilitado (necessário para LIH)
```

## ⏳ Pendências

### 🔴 Alta prioridade — verificação 21/12
- [ ] **Leitura 7d pós-pausas** — 16 keywords pausadas em 14/12, verificar CPL geral e volume
- [ ] **Demand Gen** — primeiras impressões/cliques aparecendo? CPL abaixo de R$15?
- [ ] **"yorkshire terrier preço"** — CPL R$21,64 em 14/12, 44% acima do teto — pausar se não melhorou
- [ ] **Customer Match**: rodar `scripts/_subir-customer-match-yorkshire.mjs` — 73 clientes prontos
- [ ] **PMax asset group**: rodar `scripts/_substituir-assets-yorkshire.mjs` (remove 20 reprovados + vincula square + cria portrait)

### 🟢 Backlog
- [ ] Pausar `"filhotes de yorkshire a venda"` — QS 2, CTR 5,52%
- [ ] Pausar `"yorkshire micro a venda"` — R$60,77/conv
- [ ] Pausar `"yorkshire canil brazil"` (frase) — R$73,84/conv
- [ ] Pausar `"quanto custa um filhote de yorkshire"` — QS 3, 0 conv
- [ ] Adicionar `[melhor canil de yorkshire sp]` → grupo 02
- [ ] Adicionar `[yorkshire venda]` → grupo 01
- [ ] Reduzir lance 3h–5h (3 conv, R$48 gastos)
- [ ] Bug loop infinito bot (número 6040)
- [ ] Análise tráfego orgânico (referência Cheveux)

---

*SS Gestão de Tráfego — Sergio Sena | senanetworker@gmail.com | (11) 98496-9596*
