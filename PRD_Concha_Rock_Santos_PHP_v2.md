# PRD | Concha Rock Santos

**Produto:** Portal oficial e CMS administrativo do Concha Rock Santos  
**Versão:** 2.0 — arquitetura PHP monolítica, proposta para validação  
**Data:** 10/12/2026  
**Idioma:** Português do Brasil  
**Domínio:** https://www.concharock.com.br/  
**Escopo:** MVP público, painel administrativo e migração de conteúdo legado.

## 1. Contexto e objetivo

O Concha Rock Santos é um projeto cultural idealizado em 2017 para resgatar o rock na Concha Acústica de Santos, com apresentações gratuitas e em formato intimista. A 22ª edição foi divulgada pela Prefeitura para 14/11/2026. O novo portal deve organizar a programação, fortalecer a marca, facilitar a atualização independente pela produção e preservar a memória do festival.

O site atual utiliza Google Sites. A consulta automatizada confirmou a página principal e seu rodapé, mas não expôs integralmente o conteúdo nem os arquivos visuais. Portanto, este PRD não pressupõe que o inventário legado esteja completo. A migração é uma etapa obrigatória antes da publicação, com aprovação do responsável pelo acervo.

**Objetivo do produto:** concentrar informações oficiais, programação, artistas, imagens, notícias e parceiros em um único ambiente, com autonomia de publicação e bom desempenho em dispositivos móveis.

**Objetivos mensuráveis:**
- Permitir à produção publicar uma edição completa sem intervenção de desenvolvedor.
- Permitir localizar a próxima apresentação a partir da home e compartilhar sua página individual.
- Migrar todos os itens legados aprovados e registrar eventuais perdas ou pendências.
- Estabelecer uma estrutura de galeria reutilizável para novas edições.
- Entregar métricas de acesso e engajamento quando a configuração de analytics for aprovada.

## 2. Público e perfis

| Perfil | Necessidade |
|---|---|
| Público / fãs | Descobrir data, horário, local, atrações, condições de realização e fotos. |
| Bandas e artistas | Consultar divulgação, portfólio e canais oficiais. |
| Imprensa | Acessar informações verificadas, materiais de divulgação e contato. |
| Patrocinadores e apoiadores | Visualizar exposição institucional e histórico do projeto. |
| Administrador | Gerenciar todo o conteúdo, usuários, mídia e configurações. |
| Editor | Cadastrar e publicar conteúdo, conforme permissões, sem acesso a configurações sensíveis. |

## 3. Escopo e prioridades

**P0 (MVP obrigatório):** portal responsivo, home, agenda, edições, histórico, bandas, galeria, parceiros, contato, biblioteca de mídia, painel com CRUD, autenticação, SEO, migração e publicação segura.

**P1 (incluído como recomendação, sujeito à validação):** notícias, clipping de imprensa, kit de imprensa, agendamento de publicação, formulário para bandas, métricas e integração opcional com Instagram/YouTube por links e embeds autorizados.

**P2 (evolução futura):** newsletter, inscrições públicas, área privada de artistas, multilíngue, gestão de patrocínio avançada e integrações externas. Não incluir ingressos pagos, e-commerce, aplicativo nativo ou login de fãs no MVP.

## 4. Arquitetura de informação — portal público

| Rota | Conteúdo e comportamento | Prioridade |
|---|---|---|
| `/` | Hero, próxima edição, programação resumida, galeria em destaque, história, parceiros e redes. | P0 |
| `/sobre` | História, propósito, produção, linha do tempo e informações institucionais. | P0 |
| `/programacao` | Próximas apresentações e filtros por temporada/ano; situação de cada edição. | P0 |
| `/edicoes` | Arquivo de temporadas e edições anteriores, com filtros. | P0 |
| `/edicoes/:slug` | Cartaz, data, horários, local, lineup, status, informações úteis, galeria e compartilhamento. | P0 |
| `/bandas` | Catálogo com busca, fotos e filtros por estilo quando disponível. | P0 |
| `/bandas/:slug` | Biografia, mídias, links oficiais e participações no festival. | P0 |
| `/galeria` | Álbuns por edição/ano e seleção de fotos/vídeos. | P0 |
| `/galeria/:slug` | Álbum, visualização ampliada, legenda, créditos e navegação acessível. | P0 |
| `/parceiros` | Patrocinadores, apoiadores, realização e parceiros históricos. | P0 |
| `/contato` | Informações oficiais, redes e formulário opcional com antispam. | P0 |
| `/privacidade` | Política de privacidade aprovada pela organização. | P0 |
| `/noticias` e `/noticias/:slug` | Notícias e comunicados oficiais. | P1 |
| `/imprensa` | Releases, clipping, kit de imprensa e contato. | P1 |
| `/admin` | CMS protegido por login; não indexável. | P0 |

**Menu proposto:** Início · O Festival · Programação · Edições · Bandas · Galeria · Parceiros · Contato. Notícias pode ser inserida após validação editorial. No mobile, menu compacto e CTA contextual para a programação.

### 4.1 Home

1. Cabeçalho com logotipo original, navegação e redes oficiais.
2. Hero visual com fotografia real ou cartaz aprovado, título, CTA «Ver programação» e CTA secundário «Conheça o festival».
3. Bloco de próxima edição: data, horário, local, atrações, gratuidade quando aplicável e status atualizado pela produção. Se não houver evento futuro publicado, mostrar mensagem «Em breve, novas datas» e acesso às edições anteriores, sem datas fictícias.
4. Lineup com artistas vinculados à próxima edição e seus horários, quando informados.
5. História: resumo institucional e linha do tempo com fatos validados.
6. Últimas edições e galeria de destaques, com fotos originais e créditos.
7. Notícias recentes (P1), apenas se existirem registros publicados.
8. Parceiros por categoria, com ordem configurável, vigência e links autorizados.
9. Rodapé com contato, redes, informações institucionais e privacidade.

### 4.2 Edições e agenda

Cada edição tem número ou nome, temporada, título, slug único, data, horário de início/fim opcional, local, endereço, link externo de mapa, descrição, cartaz, fotografia de capa, atrações ordenadas, informação de entrada, observações, situação, parceiros, links e álbum associado. Uma edição pode ser reagendada ou cancelada. Exibir claramente a situação e a data atualizada; conservar histórico administrativo da alteração. Usar o fuso `America/Sao_Paulo`. Não aplicar automaticamente gratuidade, política de chuva ou qualquer outro detalhe a todas as edições: são campos configuráveis.

### 4.3 Galeria — novo módulo central

- Álbuns independentes ou associados a uma edição, com título, capa, data, descrição, fotógrafo/créditos, ordem e visibilidade.
- Filtros por ano, edição e tipo de mídia; grade responsiva com proporções preservadas.
- Upload múltiplo, barra de progresso, ordenação por arrastar e soltar, seleção de capa e exclusão com confirmação.
- Fotos com texto alternativo, legenda, autoria, origem, autorização de publicação e opção de destaque na home.
- Lightbox acessível, com navegação anterior/próxima, teclado, fechamento por Escape, suporte a toque e gerenciamento de foco.
- Vídeos por URL de YouTube/Vimeo validada; embeds só carregam mediante ação/consentimento quando necessário. Upload de vídeos pesados fora do MVP.
- Gerar miniaturas e versões otimizadas WebP/JPEG; preservar o original autorizado em armazenamento protegido ou controlado conforme necessidade do projeto.
- O mesmo arquivo pode ser associado a múltiplos conteúdos sem cópia física desnecessária.

## 5. Direção visual e experiência

**Conceito:** rock clássico, cultura de rua, música ao vivo e identidade santista. Visual editorial, forte e contemporâneo, sem excesso de efeitos. A identidade existente prevalece; a paleta exata, a tipografia e as versões do logo serão definidas após inventário dos ativos originais.

**Proposta provisória de design tokens:** fundo carvão `#101010`, superfícies `#191919`, texto `#F5F2EA`, vermelho queimado `#C92C32`, cinza `#A6A6A6`. Aplicar somente se compatível com a marca e validar contraste. Sugestão de fontes: Barlow Condensed ou Oswald para títulos e Inter para textos; confirmar licenças e hospedar localmente se aprovado.

- Fotografias reais do evento como protagonistas; não substituir por imagens genéricas ou geradas por IA sem aprovação.
- Logotipos sem distorção; respeitar proporções, áreas de respiro e direitos de uso.
- Cartazes de edições exibidos integralmente, sem corte de textos; fotos podem usar recorte focal configurável.
- Cards editoriais, grid de fotos e tipografia forte. Animações discretas, respeitando `prefers-reduced-motion`.
- Painel administrativo com interface limpa, navegação lateral, estados vazios úteis, feedback de operações e tabelas pesquisáveis. Manter identidade do festival, privilegiando legibilidade.
- Mobile-first; navegação por teclado, foco visível, contraste WCAG 2.2 AA como meta, texto alternativo e labels de formulários.

## 6. Painel administrativo

Sidebar: Dashboard · Edições · Temporadas · Bandas · Galeria · Mídias · Parceiros · Páginas · Notícias (P1) · Contatos · Usuários · Configurações.

| Módulo | Funcionalidade P0 |
|---|---|
| Dashboard | Próxima edição, status, total de edições/bandas/álbuns/fotos, rascunhos, itens recentes e atalhos de cadastro. Métricas de visitas somente com fonte real configurada. |
| Edições | CRUD, duplicar edição como rascunho, vincular lineup e parceiros, editar situação, pré-visualizar, publicar e arquivar. |
| Temporadas | Cadastrar ano/nome e relacionar edições; ordenar e filtrar. |
| Bandas | CRUD, biografia, imagens, estilo, links e histórico automático de participação. |
| Galeria | CRUD de álbuns, upload em lote, ordem, capa, destaque e associação com edição. |
| Biblioteca | Busca e filtros, upload, detalhes, créditos, texto alternativo, origem, autorização e referência de uso. Impedir remoção destrutiva de mídia em uso. |
| Parceiros | CRUD, logo, link, categoria, ordem, vigência e associação opcional a edições. |
| Páginas e home | Editar textos institucionais e blocos predefinidos; ligar/desligar seções, escolher destaques e atualizar imagens/CTAs. Sem page builder irrestrito no MVP. |
| Contatos | Se o formulário estiver ativo, consultar mensagens e registrar atendimento; exportar somente com permissão. |
| Usuários | Criar, desativar, alterar papel, redefinir senha e consultar trilha de auditoria. |
| Configurações | Identidade, informações oficiais, redes, SEO padrão, contatos, política de privacidade, integrações e manutenção. |
| Notícias (P1) | CRUD, capa, resumo, texto rico sanitizado, categorias, autor, rascunho e publicação. |

**Fluxo padrão:** Novo cadastro → rascunho → validar dados → pré-visualizar → publicar → editar/arquivar. Separar `publication_status` (draft/published/archived) do `event_status` (scheduled/postponed/cancelled/completed). Conteúdos não publicados nunca aparecem nas rotas públicas, nos resultados de busca, nos metadados ou no cache. Para P1, agendamento com tarefa recorrente no servidor e fuso definido.

**Permissões:** administrador possui acesso total; editor gerencia conteúdo e mídia, mas não usuários, segredos, configuração de segurança ou exclusões irreversíveis. Toda alteração relevante registra autor e data. Exclusão lógica por padrão nos registros de conteúdo.

## 7. Arquitetura técnica — PHP monolítico

**Decisão:** uma única aplicação PHP/Laravel com renderização HTML no servidor, para o portal e o painel. Não utilizar React, TypeScript, Next.js, SPA, Node.js, npm, Vite, Tailwind com compilação, Inertia ou API REST paralela no MVP. O objetivo é reduzir código duplicado, dependências, consumo de tokens dos agentes e complexidade operacional, sem reduzir o escopo funcional.

- Framework: Laravel em versão suportada pelo PHP e ambiente de produção. Usar MVC, Eloquent, migrations, Form Requests, policies, middleware, storage, sessões e testes nativos. Não construir framework próprio nem adicionar pacotes sem necessidade comprovada.
- Interface: Blade com layouts, partials e componentes reutilizáveis, HTML5 semântico, CSS3 local com variáveis de design, Grid/Flexbox e JavaScript vanilla em módulos pequenos. Servir CSS/JS diretamente de `public/assets` com versionamento de cache; não usar `@vite` nem dependências de build do front-end. Fontes e ícones locais quando licenciados. Portal e admin compartilham componentes úteis, mas possuem layouts próprios.
- Interações: formulários HTML tradicionais com CSRF e padrão POST/Redirect/GET; busca, filtros e paginação no servidor. Usar Fetch somente quando necessário para upload em lote, ordenação e feedback contextual. Lightbox, menu mobile, modal de confirmação e seleção de capa em JavaScript vanilla, com alternativas acessíveis. Não duplicar validação ou regras de negócio no navegador.
- Banco: SQLite via PDO/Eloquent, migrations versionadas, índices, chaves estrangeiras ativadas, `busy_timeout` e WAL quando suportado pelo filesystem local. Uma instância de aplicação no MVP; não utilizar banco em filesystem de rede ou múltiplas instâncias escrevendo no mesmo arquivo. Preparar migração futura para MySQL/PostgreSQL somente se houver necessidade real.
- Autenticação: sessão nativa do Laravel, cookies HttpOnly, Secure e SameSite apropriado, regeneração da sessão após login, CSRF, rate limit e policies. Não utilizar Sanctum, JWT ou tokens em localStorage para o painel.
- Deploy: domínio único, HTTPS, Apache/Nginx com PHP-FPM ou configuração PHP equivalente, Composer e document root em `public/`. Verificar versão de PHP, extensões exigidas pelo framework, `pdo_sqlite`, `sqlite3`, GD ou Imagick, permissões de escrita e cron quando requerido. Não expor `.env`, banco, logs ou código interno. Nenhum runtime Node ou build JS necessário.
- Mídia: storage persistente, metadados e caminhos no SQLite, originais controlados e derivados públicos otimizados. Arquivos privados e mídias de rascunho não podem ser publicados acidentalmente. Interface de armazenamento preparada para evolução, sem exigir S3 no MVP.
- Estrutura do projeto: `app/Http/Controllers`, `app/Http/Requests`, `app/Models`, `app/Policies`, `app/Services` (somente para lógica compartilhada), `resources/views/{layouts,components,public,admin}`, `routes/web.php`, `database/migrations`, `database/seeders`, `public/assets/{css,js,fonts}`, `storage`, `tests/Feature`, `tests/Unit`, `docs`, `scripts/migration`. Manter `.env.example`, README e deploy reproduzível.
- SEO: páginas públicas renderizadas diretamente em HTML, com metadados Blade, canonical, sitemap e dados estruturados. Sem camada de pré-renderização externa. Cache opcional e invalidado após alterações publicadas.
- Economia de tokens: reutilizar componentes Blade, controllers resource quando adequado, validações e estilos; manter um único fluxo de dados e um conjunto de regras. Priorizar P0 e implementar por módulo com commits pequenos. Não gerar scaffolding de frontend paralelo, abstrações especulativas, testes duplicados ou documentação redundante. Não prometer uma economia percentual sem medição.

```mermaid
flowchart LR
  A[Visitante] --> B[Rotas públicas PHP]
  C[Administrador ou editor] --> D[Rotas admin PHP com sessão]
  B --> E[Laravel MVC e Blade]
  D --> E
  E --> F[(SQLite)]
  E --> G[Storage de mídia]
  E --> H[Logs e backups]
  E --> I[HTML CSS e JS vanilla]
```

## 8. Modelo de dados lógico

Campos comuns: `id`, `created_at`, `updated_at`; `deleted_at` nas entidades que exigem recuperação. Slugs únicos, datas normalizadas e integridade referencial.

| Tabela | Principais campos/relacionamentos |
|---|---|
| users | name, email único, password_hash, role, active, last_login_at |
| seasons | name, year, slug, description, publication_status |
| editions | season_id FK, number opcional, title, slug, starts_at, ends_at, venue, address, map_url, entry_info, description, poster_media_id, cover_media_id, event_status, publication_status, notice, published_at |
| bands | name, slug, bio, genre, cover_media_id, website, social_links, publication_status |
| edition_band | edition_id, band_id, position, performance_at, set_description; único por vínculo quando aplicável |
| media | storage_path, mime, size, width, height, checksum, alt_text, caption, credit, source_url, rights_status, focal_point, uploaded_by |
| albums | edition_id opcional, title, slug, description, captured_at, cover_media_id, featured, publication_status |
| album_items | album_id, media_id opcional, video_url opcional, position, caption, credit; validar exatamente uma fonte |
| partners | name, slug, category, logo_media_id, website, position, active, valid_from, valid_until |
| edition_partner | edition_id, partner_id, category_override, position |
| pages | title, slug, sanitized_body, publication_status, seo_title, seo_description |
| home_sections | section_key único, enabled, position, config_json validado |
| posts (P1) | title, slug, excerpt, sanitized_body, cover_media_id, author_id, publication_status, published_at |
| settings | key único, value_json; segredos não ficam aqui |
| contact_messages | name, email, subject, message, status, consent_or_notice_version, created_at |
| audit_logs | user_id, action, entity_type, entity_id, change_summary, created_at |
| redirects | source_path único, destination_path, status_code |

Índices: edições por `starts_at`/status, mídia por checksum, álbuns por edição/data, slugs únicos e índices de FKs. Não armazenar dados pessoais desnecessários em auditoria. Usar transações ao publicar conteúdo com relacionamentos.

## 9. Rotas web e operações administrativas

Todas as rotas pertencem à mesma aplicação em `routes/web.php`. GET renderiza Blade; operações de escrita validam dados no servidor e redirecionam com mensagens de sucesso/erro. Respostas JSON são opcionais apenas para interações pontuais do painel. Não criar API REST pública ou separada no MVP.

| Método e rota | Operação |
|---|---|
| GET `/` | Home com seções e destaques publicados |
| GET `/programacao` e `/edicoes` | Agenda e arquivo filtrável/paginado |
| GET `/edicoes/{slug}` | Edição publicada e lineup |
| GET `/bandas` e `/bandas/{slug}` | Catálogo e perfil publicado |
| GET `/galeria` e `/galeria/{slug}` | Álbuns publicados e itens |
| GET `/sobre`, `/parceiros`, `/contato`, `/privacidade` | Páginas públicas |
| POST `/contato` | Formulário, se ativado; antispam e rate limit |
| GET e POST `/admin/login` | Formulário e autenticação por sessão |
| POST `/admin/logout` | Encerrar sessão |
| GET `/admin` | Dashboard autenticado |
| GET `/admin/{recurso}` e `/admin/{recurso}/create` | Listagem e formulário de cadastro |
| POST `/admin/{recurso}` | Criar registro |
| GET `/admin/{recurso}/{id}/edit` | Editar registro |
| PATCH `/admin/{recurso}/{id}` | Atualizar registro (method spoofing em formulário HTML) |
| DELETE `/admin/{recurso}/{id}` | Arquivar ou remover conforme política |
| GET `/admin/edicoes/{id}/preview` | Pré-visualização autenticada sem cache público |
| POST `/admin/edicoes/{id}/publish` | Publicar e invalidar cache |
| POST `/admin/midias` | Upload multipart com validação, inclusive em lote |
| PATCH `/admin/albuns/{id}/itens/ordem` | Ordenação transacional; JSON opcional |

Recursos administrativos explícitos: edicoes, temporadas, bandas, albuns, midias, parceiros, paginas, home, usuarios, configuracoes, noticias (P1). Registrar controllers por recurso; `{recurso}` acima representa padrão de documentação, não um dispatcher genérico. Aplicar middleware de autenticação, policies por ação, CSRF em todas as escritas e validação de relacionamento. GET nunca modifica estado. Usar 403 para acesso proibido, 404 para conteúdo inexistente/privado e mensagens de validação adequadas. Preservar filtros na paginação. Rotas JSON pontuais usam as mesmas permissões e sessão.

## 10. Migração do site atual e acervo

**Obrigatória antes do lançamento.** O conteúdo atual não foi integralmente acessível na consulta inicial; nenhum download de imagem foi confirmado nesta etapa do PRD.

1. Obter acesso autorizado ao Google Sites e, quando disponível, aos arquivos originais no Google Drive ou acervo da produção.
2. Inventariar manualmente e por exportação autorizada todas as páginas, textos, imagens, logotipos, cartazes, vídeos, contatos, links e URLs antigas. Não contornar restrições de acesso.
3. Criar `migration-manifest.csv` com `legacy_url`, `asset_url`, `local_file`, `type`, `title`, `credit`, `rights_status`, `target_route`, `checksum`, `migration_status`, `notes`.
4. Baixar as imagens autorizadas, priorizando originais em maior resolução; identificar duplicidades e registrar origem, direitos e créditos. Não depender de hotlink para arquivos do Google Sites.
5. Importar registros para o CMS com script idempotente e relatório de sucesso/pendência; associar fotos a edições apenas quando a origem permitir identificação confiável.
6. Preservar textos, logos e informações institucionais; revisar datas, contatos, links quebrados e conteúdo sem autorização. Não criar história, números ou parceiros fictícios.
7. Gerar derivados otimizados, miniaturas e textos alternativos revisados pela produção. Não recortar cartazes com informações essenciais.
8. Conferir a paridade do conteúdo e registrar aprovação; criar redirects 301 para URLs antigas quando tecnicamente controláveis.
9. Manter cópia do acervo original, exportação do manifesto e backup antes da troca de DNS. Não apagar o legado antes de homologação e aceite.

## 11. Requisitos não funcionais

- Segurança: HTTPS, hash de senhas moderno via framework, rate limit no login, CSRF, políticas de autorização, queries parametrizadas, sanitização de HTML, CSP adequada, cabeçalhos de segurança, cookies protegidos, segredos no ambiente, banco SQLite fora da raiz pública. Uploads com lista de MIME/extensões, verificação de conteúdo real, limites de tamanho e nomes aleatórios; rejeitar executáveis e SVG não sanitizado. SVG oficial apenas por processo seguro.
- SEO: HTML indexável com conteúdo e metadados por URL, canonical, sitemap XML somente de conteúdo publicado, robots.txt, Open Graph, dados estruturados `Event` quando os dados reais estiverem disponíveis, páginas 404 corretas e redirects legados. O admin deve usar `noindex` e autenticação.
- Performance: imagens responsivas, lazy-loading abaixo da dobra, compressão, cache HTTP/CDN e carregamento mínimo de JavaScript. Metas de Core Web Vitals: LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75 quando houver dados de campo suficientes; validar em testes mobile e acompanhar após lançamento.
- Privacidade: minimização de dados, política aprovada, base legal e retenção definidas pela organização, proteção de formulários, possibilidade de exclusão/exportação conforme procedimento aplicável. Cookies/analytics não essenciais condicionados à configuração de privacidade aprovada.
- Backups: rotina diária do banco por mecanismo de backup consistente do SQLite (não copiar arquivo ativo isoladamente em WAL), mídia persistente, configuração sem segredos e manifesto; cópia externa, retenção inicial sugerida de 30 dias, teste de restauração em homologação. RPO sugerido 24 h, RTO sugerido 4 h, sujeitos a acordo de hospedagem.
- Operação: logs sem senhas/tokens, página de saúde sem dados sensíveis, monitoramento de erro/armazenamento e procedimento de rollback. Acesso do admin por contas individuais.
- Compatibilidade: desktop e mobile nas versões recentes de Chrome, Firefox, Safari e Edge; validar Android/iOS e telas a partir de 320 px.

## 12. Critérios de aceite

| ID | Teste de aceite |
|---|---|
| AC01 | A home apresenta próxima edição publicada; sem edição futura mostra estado vazio adequado. |
| AC02 | Administrador cria edição em rascunho, vincula bandas/cartaz, pré-visualiza e publica; rota pública funciona e SEO é atualizado. |
| AC03 | Reagendamento/cancelamento é refletido no portal com aviso e data correta, sem apagar histórico. |
| AC04 | Editor envia múltiplas imagens, informa créditos, ordena álbum, escolhe capa e publica; fotos abrem em lightbox acessível. |
| AC05 | Mídia vinculada a conteúdo não pode ser apagada sem desvinculação explícita; arquivo inválido é rejeitado. |
| AC06 | Usuário anônimo e editor sem permissão não conseguem acessar rotas administrativas restritas; rascunhos não vazam em rotas públicas, sitemap ou cache. |
| AC07 | Lista de edições, bandas e álbuns filtra/pagina corretamente; relações são consistentes. |
| AC08 | Logo, contatos, parceiros e blocos da home são editáveis e atualizados sem alteração de código. |
| AC09 | O inventário migrado é comparado ao legado; todos os ativos autorizados aprovados são publicados/arquivados, e pendências estão documentadas. |
| AC10 | Página de edição pode ser compartilhada com título, imagem e URL próprios; HTML indexável e sitemap validados. |
| AC11 | Layout mobile, teclado, foco, contraste e estados de erro são testados; nenhum CTA ou menu essencial quebra. |
| AC12 | Backup restaurado com banco e mídia íntegros em ambiente de homologação; deploy e rollback documentados. |
| AC13 | Formulário, se ativo, valida dados, limita abuso e entrega/armazenamento conforme configuração aprovada. |

Testes: PHPUnit/Pest para rotas web, autorização, sessão, CSRF, publicação, migrations, uploads e HTML público. Testes unitários para regras compartilhadas; roteiro de homologação no navegador para edição, upload em lote, ordenação, lightbox, navegação mobile e acessibilidade. Lighthouse opcional por ferramenta externa de auditoria, sem adicionar Node ao projeto. Usar banco temporário e mídia isolada em testes. Validar que a aplicação roda com PHP e Composer, sem npm ou build de frontend.

## 13. Plano de implementação

| Fase | Entregas | Dependência |
|---|---|---|
| 0 — Inventário | Manifesto, captura visual, conteúdos, direitos de uso, mapa legado, validação de identidade | Acesso autorizado ao site/acervo |
| 1 — Fundação | Repositório, ambientes, migrations, autenticação por sessão, layouts Blade e design system CSS | Hospedagem e arquitetura validadas |
| 2 — CMS | Dashboard, edições, bandas, temporadas, mídia, álbuns, parceiros, páginas e configurações | Fase 1 |
| 3 — Portal | Home, agenda, páginas, galeria, responsividade, SEO e renderização Blade | Fase 2 e identidade aprovada |
| 4 — Migração | Importação, conferência de conteúdo e redirecionamentos | Inventário e CMS |
| 5 — Homologação | Testes, revisão editorial, backup/restore, segurança e acessibilidade | Fases 3 e 4 |
| 6 — Publicação | Deploy, DNS/HTTPS, monitoramento, treinamento e documentação | Aceite da produção |

## 14. Indicadores e evolução

Acompanhar: visualizações das páginas de edição, cliques em «Ver programação», navegação para localização e redes oficiais, visualizações de álbuns, contatos recebidos e tempo necessário para publicar uma edição. Definir metas quantitativas depois de obter a linha de base. Dashboard não deve apresentar contadores de público ou números inventados.

## 15. Riscos, decisões e pendências

- Confirmar inventário do site atual e disponibilidade dos arquivos originais, inclusive autorizações de uso de fotos e logos.
- Validar identidade visual, hierarquia do menu, redação institucional, parceiros e contatos oficiais.
- Confirmar hospedagem compatível com Laravel, Composer, SQLite, processamento de imagens e document root em public/. Se houver limitação, avaliar ajuste de hospedagem ou PHP MVC com PDO mediante aprovação, sem reintroduzir React.
- Confirmar responsáveis administrativos, permissões de publicação e necessidade de aprovação editorial.
- Decidir se notícias, imprensa e formulário de bandas entram no primeiro lançamento ou ficam para P1.
- Aprovar privacidade, retenção, mecanismos de contato e eventual analytics. Nenhuma coleta adicional é obrigatória.
- Não presumir que a programação de 2027 já esteja definida. Cadastrar futuras edições somente com informação aprovada.

## 16. Definição de pronto

Código versionado, testes críticos aprovados, nenhuma mídia legada autorizada sem tratamento, conteúdo revisado, painel operável pela produção, banco/mídias com backup testado, SEO e acessibilidade verificados, deploy HTTPS com documentação e entrega das credenciais por canal seguro. O site legado permanece recuperável até a aceitação formal.

## 17. Referências consultadas

- Site oficial: https://www.concharock.com.br/ — página principal em Google Sites; consulta automatizada parcial.
- Prefeitura de Santos, histórico e edição de 2024: https://www.santos.sp.gov.br/?q=node%2F162603
- Prefeitura de Santos, 22ª edição: https://www.santos.sp.gov.br/?q=evento%2F22a-concha-rock
- Turismo Santos, temporada 2026: https://turismosantos.com.br/pt-br/node/22068

## 18. Instrução inicial para o agente de desenvolvimento

Leia este PRD integralmente. Antes de implementar, produza `docs/implementation-plan.md`, `docs/content-inventory.md`, `docs/architecture.md` e o backlog com IDs dos critérios de aceite. Verifique o site legado usando acesso autorizado e registre o manifesto de migração. Não invente imagens, dados históricos, contatos ou parceiros. Priorize P0. Implemente em pequenos commits, com migrations reproduzíveis, testes e documentação. Use exclusivamente a aplicação monolítica PHP/Laravel, Blade, HTML5, CSS3, JavaScript vanilla e SQLite persistente. Não instale React, TypeScript, Node.js, npm, Vite, Inertia, Sanctum ou uma API REST separada. Sirva CSS/JS estáticos de public/assets; use sessão, CSRF e formulários tradicionais; Fetch apenas em interações necessárias. Reutilize layouts e componentes; evite dependências, abstrações e código duplicado. Planeje e teste cada módulo P0 antes de avançar. Preserve o escopo funcional, inclusive galeria e migração de mídia. Não publique em produção nem altere o DNS sem aceite explícito. Ao fim de cada fase, informe arquivos alterados, testes, pendências e próximos passos.
