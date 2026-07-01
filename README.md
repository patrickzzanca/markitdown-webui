# 🤖 MarkItDown Web UI

Uma interface gráfica web moderna, leve e responsiva para o utilitário **MarkItDown** da Microsoft. Este projeto foi empacotado para ser executado como um contêiner Docker e integrado diretamente no **CasaOS**.

![Status](https://img.shields.io/badge/Status-Ativo-success?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-Suportado-blue?style=for-the-badge&logo=docker)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)

---

## 🎨 Características e Estética Visual
*   **Design Premium (Glassmorphism):** Fundo translúcido com desfoque (*backdrop-filter*), Dark Mode moderno e gradientes neon elegantes baseados na fonte *Outfit*.
*   **Drag-and-Drop:** Área interativa para arrastar e soltar arquivos com micro-animações de carregamento.
*   **Visualização Dupla:** 
    *   *Visualização:* Renderização em tempo real do Markdown gerado utilizando a biblioteca `marked.js`.
    *   *Código Puro:* Código fonte do Markdown pronto com botões rápidos para copiar para a área de transferência ou fazer o download do arquivo `.md`.
*   **Compatibilidade Ampla:** Suporte para conversão de PDFs, documentos Word (`.docx`), planilhas Excel (`.xlsx`), apresentações PowerPoint (`.pptx`), páginas HTML e arquivos compactados (`.zip`).

---

## 🚀 Como Executar

### 1. Via Docker Compose (Recomendado para CasaOS)
Crie um arquivo `docker-compose.yml` (ou use a opção *Importar* do CasaOS) com o seguinte conteúdo:

```yaml
version: '3.8'

services:
  markitdown-webui:
    image: markitdown-webui-markitdown-webui:latest
    container_name: markitdown-webui
    ports:
      - "8089:8000"
    restart: unless-stopped
```

Suba o contêiner:
```bash
docker compose up -d
```
Acesse no seu navegador em `http://<IP-DO-SERVIDOR>:8089`.

---

## 🛠️ Tecnologias Utilizadas
*   **Back-End:** Python 3, FastAPI, Uvicorn, Microsoft MarkItDown.
*   **Front-End:** HTML5, CSS3 (Glassmorphism), Vanilla JavaScript, Marked.js (Markdown parser), FontAwesome.
*   **Containerização:** Docker & Docker Compose.

---

## 📄 Licença
Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar.
