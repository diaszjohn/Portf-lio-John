# Portf-lio-John
# John Dias | Soluções Digitais — Portfólio Web

Landing page e vitrine comercial desenvolvida para apresentar soluções digitais, sistemas web e projetos sob medida com foco em conversão direta via WhatsApp.

## 🎯 Sobre o Projeto

O site foi projetado com arquitetura leve de página única (*One-Page*), sem dependências externas pesadas, garantindo carregamento rápido em redes móveis (4G) e navegação direta para comerciantes e empresas.

### Principais Funcionalidades
- **Identidade Visual Consistente:** Paleta derivada do monograma **JD** (`#0B0A10` em contraste com branco gelo e destaques em roxo elétrico `#7C3AED`).
- **Previews Interativos com Vídeo:** Os cards dos projetos exibem a captura de tela estática e reproduzem automaticamente uma demonstração em vídeo (`.mp4`) ao passar o mouse no desktop (`hover`) ou ao tocar no card em dispositivos móveis.
- **Lightbox / Modal de Mídia:** Visualização ampliada dos prints e vídeos de demonstração sem tirar o visitante da página.
- **Triagem Inteligente para WhatsApp:** Formulário modal em 3 etapas com pré-seleção automática por projeto, gerando uma mensagem estruturada e prontamente formatada para envio direto via API do WhatsApp (`wa.me`).
- **FAQ Interativo:** Seção em formato *accordion* para esclarecer dúvidas frequentes sobre prazos, manutenção e funcionamento.

## 💼 Projetos Apresentados

1. **Morais & Massa** — Cardápio digital para delivery com montagem de pedido e envio formatado para o WhatsApp, sem taxas por venda.
2. **Lagunna Boutique** — Catálogo online de vestuário com controle de estoque em tempo real e painel administrativo.
3. **Cyboard Workspace** — Sistema Kanban para gestão de tarefas, níveis de urgência por cor e calendário de demandas.
4. **Future Energy Plus** — Site institucional corporativo voltado para apresentação de obras, credibilidade e captação comercial.

## 🛠️ Tecnologias Utilizadas

- **HTML5** (Estrutura semântica e meta tags Open Graph)
- **CSS3** (Variáveis CSS, Grid/Flexbox, design responsivo *Mobile-First* e animações suaves)
- **JavaScript (ES6+)** (Controle de reprodução de mídia por dispositivo, modais, pré-seleção de formulário e integração com WhatsApp)

## 📁 Estrutura de Pastas

```text
├── index.html          # Estrutura principal da página e modais
├── style.css           # Estilização, identidade visual e responsividade
├── script.js           # Interatividade, controle de vídeos e gerador de link WhatsApp
├── README.md           # Documentação do repositório
└── img/                # Ativos visuais (logo, foto, prints e vídeos .mp4)
