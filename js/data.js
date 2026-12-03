// Projetos exibidos no portfólio.
// Campos:
//   title, description, tags (lista de textos), metric (opcional), github, link (demo/download, opcional)
//   image (opcional): caminho de uma imagem em assets/projects/ — se não tiver, desenha uma ilustração
//   art (opcional): tipo de ilustração quando não há imagem: line | roc | bars | boxes | clusters | hist | heat | network
//   fit (opcional): "contain" para imagens que não devem ser cortadas

const projectsData = [
    {
        title: "Preditor de Risco de Falhas em Vias Urbanas — São Luís (MA)",
        description: "Modelo que prevê o risco de degradação de 60.933 trechos de vias usando apenas dados públicos (OpenStreetMap, NASA SRTM, ERA5, IBGE). Treinado em Fortaleza e Recife e validado numa cidade nunca vista, com análise econômica de manutenção preventiva e dashboard em Leaflet.",
        tags: ["XGBoost", "Geoespacial", "SHAP", "Dados abertos"],
        metric: "AUROC 0,68 fora do domínio · 0,97 walk-forward",
        image: "assets/projects/asfalto-sao-luis.jpg",
        github: "https://github.com/LuIsEDMK/previsao-asfalto-sao-luis"
    },
    {
        title: "Olist E-commerce — Previsão de Atrasos na Entrega",
        description: "Pipeline completo sobre 100 mil pedidos reais: limpeza em PostgreSQL, 91 mil rotas reais calculadas via OSRM, comparação de 4 modelos com SMOTE dentro da validação cruzada, explicabilidade com SHAP e exportação em star schema para Power BI.",
        tags: ["PostgreSQL", "XGBoost", "SHAP", "Power BI"],
        metric: "ROC-AUC 0,75 (teste) · 0,83 (CV)",
        image: "assets/projects/olist-mapa.jpg",
        github: "https://github.com/LuIsEDMK/olist-ecommerce-ml"
    },
    {
        title: "AI Agent Dashboard — Observabilidade de Agentes LLM",
        description: "Painel em tempo real para agentes de IA rodando localmente com Ollama. Um tracer próprio registra execuções, chamadas ao LLM, uso de ferramentas, latência e tokens no PostgreSQL, e o Streamlit transforma isso em métricas.",
        tags: ["LLM", "Ollama", "PostgreSQL", "Streamlit"],
        metric: "Agente ReAct + tracing em 5 tabelas",
        art: "network",
        github: "https://github.com/LuIsEDMK/ai-agent-dashboard"
    },
    {
        title: "Análise Estatística de Temperatura",
        description: "Ajuste de distribuições de probabilidade (Weibull, Normal, t-Student) a dados reais de temperatura, com testes de aderência Anderson-Darling e Cramér-von Mises e diagnóstico visual por histogramas e QQ-plots.",
        tags: ["Estatística", "SciPy", "Testes de aderência"],
        metric: "Melhor ajuste: Weibull",
        art: "hist",
        github: "https://github.com/LuIsEDMK/analise-de-temperatura"
    },
    {
        title: "Análise de Filmes do Letterboxd",
        description: "ETL de um dataset público do Letterboxd para SQLite e análises de notas por gênero, por década e rankings, com histogramas, gráficos de barras e heatmap, tudo em Java com JDBC.",
        tags: ["Java", "SQLite", "SQL", "Visualização"],
        metric: "ETL + 5 análises visuais",
        art: "heat",
        github: "https://github.com/LuIsEDMK/Analises-de-dados-filmes-letterbox-site"
    },
    {
        title: "Meu Diário — App Desktop para Windows",
        description: "Aplicativo de diário pessoal 100% offline, com editor, registro de humor, tags, busca e estatísticas de escrita. Feito com Electron, React e TypeScript, com instalador publicado.",
        tags: ["TypeScript", "Electron", "React"],
        metric: "Instalador v1.0.1 disponível",
        image: "assets/projects/meu-diario.png",
        fit: "contain",
        link: "https://github.com/LuIsEDMK/Meu-diario/releases",
        linkLabel: "Baixar",
        github: "https://github.com/LuIsEDMK/Meu-diario"
    }
];

window.projectsData = projectsData;
