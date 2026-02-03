# Dashboard de Indicadores

## 🧠 Problema
Dificuldade em visualizar dados de forma clara e rápida, prejudicando a análise e a tomada de decisão.

## 💡 Solução
Dashboard interativo com gráficos dinâmicos e filtros, permitindo visualizar indicadores de forma clara e objetiva, facilitando decisões estratégicas.

## 🛠 Tecnologias
- **JavaScript** (consumo de API e interatividade)  
- **Chart.js** (gráficos dinâmicos)  
- **HTML5**  
- **CSS3**  

## 📊 Funcionalidades
- Cards de resumo com indicadores-chave (Vendas, Usuários Ativos, Crescimento)  
- Gráfico de barras interativo com vendas mensais  
- Filtro por mês, atualizando o gráfico dinamicamente  
- Layout responsivo para mobile e desktop  
- Visual limpo e profissional  

## 📂 Estrutura do Projeto
```plaintext
/dashboard-indicadores
│
├── index.html         # Estrutura HTML
├── /css
│   └── style.css      # Estilos do dashboard
├── /js
│   ├── api.js         # Consumo de dados (JSON ou API)
│   ├── charts.js      # Criação e atualização do gráfico
│   └── filters.js     # Lógica de filtros (opcional)
└── /data
│   └── data.json      # Dados mock para testes
│
└── /assets
    └── dashboard-indicadores.png

## 🚀 Como rodar

Clonar o repositório

Abrir a pasta do projeto

Rodar via servidor local (recomendado):

VS Code + Live Server ou

Python: python -m http.server 5500

Abrir index.html via link do servidor

Interagir com os filtros e visualizar os gráficos

⚠️ Importante: devido a restrições de navegador, o fetch de arquivos JSON não funciona via file://. Sempre use um servidor local.

## 🖼️ Preview

### Cards de resumo
![Cards de resumo](assets/dashboard-indicadores.png)

* Cards de resumo

* Gráfico de vendas mensais

* Filtro funcional