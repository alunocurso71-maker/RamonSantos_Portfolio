/* =======================================
   RAMON SANTOS — PORTFÓLIO — main.js
   ======================================= */

/* ── Translations ── */
const translations = {
  pt: {
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.services": "Serviços",
    "nav.skills": "Skills",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",

    "hero.badge": "Engenharia de Dados",
    "hero.greeting": "Eu sou o",
    "hero.subtitle": "Transformo dados em valor com pipelines confiáveis e soluções escaláveis em nuvem.",
    "hero.viewProjects": "Ver Projetos",
    "hero.contact": "Contato",
    "hero.card.pipeline": "Pipeline",
    "hero.card.cloud": "Databricks",
    "hero.card.spark": "PySpark",

    "about.subtitle": "Conheça mais",
    "about.title": "Sobre Mim",
    "about.intro": "Engenheiro de Dados focado em pipelines confiáveis e soluções escaláveis em nuvem.",
    "about.description": "<p>Atualmente atuo como Engenheiro de Dados Pleno, trabalhando de ponta a ponta na construção e evolução de soluções analíticas em nuvem. No dia a dia, minha responsabilidade vai desde a integração e ingestão de diversas fontes até o processamento, modelagem e disponibilização dos dados em arquitetura Medallion, utilizando fortemente PySpark, SQL, Databricks e Azure Data Factory.</p><p>Tenho forte vivência na consolidação de domínios complexos de negócio — como FinOps multicloud (AWS, Azure, GCP, OCI), rotinas de suprimentos e finanças no ecossistema SAP (ERP, Ariba, Guepardo) — transformando dados dispersos em visões integradas e confiáveis que geram valor real para as áreas de negócio e tomada de decisão.</p><p>Além do desenvolvimento de pipelines escaláveis, atuo na governança do ambiente de dados, orquestração de workflows e práticas de DataOps (versionamento, CI/CD) utilizando ferramentas como Azure DevOps. Sou apaixonado por resolver problemas de arquitetura de dados e por construir pontes entre a engenharia técnica e as pessoas que utilizam as informações na prática.</p>",
    "about.education": "Formação",
    "about.experience": "Experiência",
    "about.certifications": "Certificações",
    "about.downloadCV": "Download CV",
    "about.edu.value": "Análise e Desenvolvimento de Sistemas — UniFECAF",
    "about.exp.value": "2+ anos",
    "about.cert.value": "Databricks, FinOps, Ada",

    "timeline.qsoft2.period": "Set 2026 — Presente",
    "timeline.qsoft2.title": "Engenheiro de Dados Pleno",
    "timeline.qsoft2.desc": "Atuação no ecossistema SAP ERP da Unimed, abrangendo os módulos MM (Materials Management) e FI (Financials), além das frentes SAP Ariba e Guepardo. Responsável pelo processamento e evolução de dados de requisições, pedidos, contratos, fornecedores, informações contábeis e títulos de clientes/fornecedores, incluindo disponibilização de dados históricos e avaliação de impactos técnicos.<br><br>No SAP Ariba, atuação sobre dados de fornecedores e processos de aprovação com mapeamento de campos para análises de Lead Time. No Guepardo, alinhamento da modelagem voltada ao contexto fiscal e tributário. Construção de estruturas analíticas que conectam compras, finanças, contratos e informações fiscais em uma visão integrada para consumo analítico.",
    "timeline.qsoft.period": "Fev 2026 — Set 2026",
    "timeline.qsoft.title": "Data Engineering Assistant",
    "timeline.qsoft.desc": "Engenharia de Dados Multicloud (AWS, Azure, GCP, OCI): desenvolvimento e manutenção de pipelines ETL com PySpark, SQL e Databricks. Automatização da cotação do dólar via API do Banco Central do Brasil. Arquitetura Medallion com Delta Lake, ingestão com ADF e APIs REST, e versionamento com Azure DevOps.",
    "timeline.bmw.period": "Nov 2024 — Ago 2025",
    "timeline.bmw.title": "Warranty Analyst — BMW Group",
    "timeline.bmw.desc": "Extração, validação e reconciliação de dados no SAP S/4HANA para processos de pós-vendas. Desenvolvimento de dashboards com Power BI e Excel para monitoramento de KPIs operacionais. Análises técnicas e validação de dados de garantia em colaboração com a BMW AG (Alemanha). Gestão de dados de negócio e validação de evidências via Salesforce.",
    "timeline.idemia.period": "Out 2023 — Mar 2024",
    "timeline.idemia.title": "Auxiliar Administrativo — IDEMIA",
    "timeline.idemia.desc": "Ambiente corporativo híbrido",

    "services.subtitle": "O que eu faço",
    "services.title": "Como posso te ajudar",
    "services.eng.title": "Data Engineering",
    "services.eng.desc": "Construção e manutenção de pipelines ETL/ELT escaláveis em ambientes multicloud.",
    "services.eng.f1": "PySpark & SQL",
    "services.eng.f2": "Azure Databricks & ADF",
    "services.eng.f3": "Delta Lake Medallion",
    "services.analytics.title": "Analytics & BI",
    "services.analytics.desc": "Desenvolvimento de dashboards e relatórios para apoio à tomada de decisão.",
    "services.analytics.f1": "Power BI & Tableau",
    "services.analytics.f2": "KPI Monitoring",
    "services.analytics.f3": "Data Visualization",
    "services.dataops.title": "DataOps & Monitoramento",
    "services.dataops.desc": "Monitoramento de pipelines em produção, resolução de incidentes e CI/CD.",
    "services.dataops.f1": "Azure DevOps",
    "services.dataops.f2": "Git & Code Review",
    "services.dataops.f3": "Data Quality & Governança",

    "skills.subtitle": "Minhas especialidades",
    "skills.title": "Ferramentas de Trabalho",
    "skills.dataeng.cat": "Data Eng.",
    "skills.cloud.cat": "Cloud",
    "skills.bi.cat": "BI & Análise",
    "skills.python.desc": "Análise e transformação de dados",
    "skills.sql.desc": "Consultas e modelagem de dados",
    "skills.pyspark.desc": "Processamento distribuído em larga escala",
    "skills.databricks.desc": "Plataforma Lakehouse",
    "skills.delta.desc": "Arquitetura Medallion",
    "skills.adf.desc": "Orquestração de pipelines",
    "skills.datalake.desc": "Armazenamento escalável em nuvem",
    "skills.airflow.desc": "Orquestração de workflows",
    "skills.docker.desc": "Containerização",
    "skills.powerbi.desc": "Dashboards e visualizações",
    "skills.excel.desc": "Análise e manipulação de dados",
    "skills.tableau.desc": "Visualização de dados",

    "projects.subtitle": "Meu trabalho",
    "projects.title": "Projetos em Destaque",
    "projects.filter.all": "Todos",
    "projects.filter.eng": "Data Engineering",
    "projects.filter.bi": "BI & Analytics",
    "proj1.cat": "DATA ENGINEERING",
    "proj1.title": "Pipeline Azure com Databricks & ADF",
    "proj1.desc": "Pipeline completo de dados com ingestão de arquivos JSON, transformação em PySpark e armazenamento em Delta Lake. Arquitetura Inbound → Bronze → Silver com orquestração automatizada a cada 1h via ADF.",
    "proj2.cat": "DATA ENGINEERING",
    "proj2.title": "Automação F1 Temporada 2025",
    "proj2.desc": "Projeto de Engenharia de Dados voltado à Fórmula 1 🚥. Pipeline ETL completo com ingestão via APIs, orquestração com Apache Airflow e visualização com Streamlit.",
    "proj3.cat": "BI & ANALYTICS",
    "proj3.title": "Análise de Vendas de Automóveis",
    "proj3.desc": "Projeto de Análise de Vendas de Automóveis. Dashboards desenvolvidos no Power BI para consolidar insights de vendas e performance corporativa.",

    "contact.subtitle": "Fale comigo",
    "contact.title": "Vamos conversar?",
    "contact.desc": "Aberto a novas oportunidades, projetos e conexões na área de dados. Fique à vontade para entrar em contato!",
    "contact.email.label": "E-MAIL",
    "contact.phone.label": "TELEFONE",
    "contact.loc.label": "LOCALIZAÇÃO",
    "contact.loc.value": "São Paulo, Brasil",
    "form.name": "Nome",
    "form.email": "E-mail",
    "form.subject": "Assunto",
    "form.message": "Mensagem",
    "form.send": "Enviar Mensagem",
    "form.success": "✅ Mensagem enviada com sucesso! Retornarei em breve.",

    "footer.copy": "© 2025 Ramon Santos. Todos os direitos reservados.",

    "certs.title": "Certificações",
    "cert.python": "Python para Data Science",
    "cert.ada": "Engenharia de Dados (Ada Tech)",

    "typewriter": ["Data Engineer", "Engenheiro de Dados", "PySpark Developer", "SAP ERP & Ariba", "Guepardo Analytics"]
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "hero.badge": "Data Engineering",
    "hero.greeting": "I'm",
    "hero.subtitle": "I transform data into value with reliable pipelines and scalable cloud solutions.",
    "hero.viewProjects": "View Projects",
    "hero.contact": "Contact",
    "hero.card.pipeline": "Pipeline",
    "hero.card.cloud": "Databricks",
    "hero.card.spark": "PySpark",

    "about.subtitle": "Get to know me",
    "about.title": "About Me",
    "about.intro": "Data Engineer focused on reliable pipelines and scalable cloud solutions.",
    "about.description": "<p>Currently working as a Mid-level Data Engineer, I operate end-to-end in the construction and evolution of analytical cloud solutions. My daily work spans from the integration and ingestion of various sources to the processing, modeling, and serving of data using a Medallion architecture, heavily utilizing PySpark, SQL, Databricks, and Azure Data Factory.</p><p>I have strong experience consolidating complex business domains—such as multicloud FinOps (AWS, Azure, GCP, OCI) and procurement/finance routines within the SAP ecosystem (ERP, Ariba, Guepardo)—transforming scattered data into reliable, integrated views that generate real value for business areas and decision-making.</p><p>Beyond developing scalable pipelines, I am involved in data governance, workflow orchestration, and DataOps practices (versioning, CI/CD) using tools like Azure DevOps. I am passionate about solving data architecture challenges and building bridges between technical engineering and the people who actually use the information in practice.</p>",
    "about.education": "Education",
    "about.experience": "Experience",
    "about.certifications": "Certifications",
    "about.downloadCV": "Download CV",
    "about.edu.value": "Systems Analysis and Development — UniFECAF",
    "about.exp.value": "2+ years",
    "about.cert.value": "Databricks, FinOps, Ada",

    "timeline.qsoft2.period": "Sep 2026 — Present",
    "timeline.qsoft2.title": "Mid-level Data Engineer",
    "timeline.qsoft2.desc": "Working within Unimed's SAP ERP ecosystem, covering the MM (Materials Management) and FI (Financials) modules, as well as SAP Ariba and Guepardo. Responsible for processing and evolving data from purchase requisitions, orders, contracts, vendors, accounting information, and customer/vendor items, including historical data availability and technical impact assessment.<br><br>Within SAP Ariba, handling supplier data and approval processes with field mapping for Lead Time analysis. In Guepardo, aligning data modeling focused on tax and fiscal contexts. Building analytical structures that connect procurement, finance, contracts, and tax information into an integrated view for analytical consumption.",
    "timeline.qsoft.period": "Feb 2026 — Sep 2026",
    "timeline.qsoft.title": "Data Engineering Assistant",
    "timeline.qsoft.desc": "Multicloud Data Engineering (AWS, Azure, GCP, OCI): development and maintenance of ETL pipelines with PySpark, SQL and Databricks. Automation of USD exchange rate ingestion via Brazil Central Bank API. Medallion architecture with Delta Lake, ingestion with ADF and REST APIs, and version control with Azure DevOps.",
    "timeline.bmw.period": "Nov 2024 — Aug 2025",
    "timeline.bmw.title": "Warranty Analyst — BMW Group",
    "timeline.bmw.desc": "Data extraction, validation and reconciliation in SAP S/4HANA for after-sales processes. Dashboard development with Power BI and Excel for operational KPI monitoring. Technical analyses and warranty dataset validation in collaboration with BMW AG (Germany). Business data management and evidence validation via Salesforce.",
    "timeline.idemia.period": "Oct 2023 — Mar 2024",
    "timeline.idemia.title": "Administrative Assistant — IDEMIA",
    "timeline.idemia.desc": "Hybrid corporate environment",

    "services.subtitle": "What I do",
    "services.title": "How I can help you",
    "services.eng.title": "Data Engineering",
    "services.eng.desc": "Building and maintaining scalable ETL/ELT pipelines in multicloud environments.",
    "services.eng.f1": "PySpark & SQL",
    "services.eng.f2": "Azure Databricks & ADF",
    "services.eng.f3": "Delta Lake Medallion",
    "services.analytics.title": "Analytics & BI",
    "services.analytics.desc": "Dashboard and report development to support strategic decision making.",
    "services.analytics.f1": "Power BI & Tableau",
    "services.analytics.f2": "KPI Monitoring",
    "services.analytics.f3": "Data Visualization",
    "services.dataops.title": "DataOps & Monitoring",
    "services.dataops.desc": "Production pipeline monitoring, incident resolution and CI/CD practices.",
    "services.dataops.f1": "Azure DevOps",
    "services.dataops.f2": "Git & Code Review",
    "services.dataops.f3": "Data Quality & Governance",

    "skills.subtitle": "My specialties",
    "skills.title": "Tech Stack",
    "skills.dataeng.cat": "Data Eng.",
    "skills.cloud.cat": "Cloud",
    "skills.bi.cat": "BI & Analytics",
    "skills.python.desc": "Data analysis and transformation",
    "skills.sql.desc": "Queries and data modeling",
    "skills.pyspark.desc": "Distributed large-scale processing",
    "skills.databricks.desc": "Lakehouse platform",
    "skills.delta.desc": "Medallion architecture",
    "skills.adf.desc": "Pipeline orchestration",
    "skills.datalake.desc": "Scalable cloud storage",
    "skills.airflow.desc": "Workflow orchestration",
    "skills.docker.desc": "Containerization",
    "skills.powerbi.desc": "Dashboards and visualizations",
    "skills.excel.desc": "Data analysis and manipulation",
    "skills.tableau.desc": "Data visualization",

    "projects.subtitle": "My work",
    "projects.title": "Featured Projects",
    "projects.filter.all": "All",
    "projects.filter.eng": "Data Engineering",
    "projects.filter.bi": "BI & Analytics",
    "proj1.cat": "DATA ENGINEERING",
    "proj1.title": "Azure Pipeline with Databricks & ADF",
    "proj1.desc": "Complete data pipeline with JSON file ingestion, PySpark transformation and Delta Lake storage. Inbound → Bronze → Silver architecture with automated orchestration every 1h via ADF.",
    "proj2.cat": "DATA ENGINEERING",
    "proj2.title": "F1 Season 2025 Automation",
    "proj2.desc": "Data Engineering project focused on Formula 1 🚥. Complete ETL pipeline with API ingestion, Airflow orchestration, and Streamlit data visualization.",
    "proj3.cat": "BI & ANALYTICS",
    "proj3.title": "Automobile Sales Analysis",
    "proj3.desc": "Automobile Sales Analysis project. Power BI dashboards developed to consolidate sales insights and corporate performance data.",

    "contact.subtitle": "Get in touch",
    "contact.title": "Let's talk?",
    "contact.desc": "Open to new opportunities, projects and connections in the data field. Feel free to reach out!",
    "contact.email.label": "E-MAIL",
    "contact.phone.label": "PHONE",
    "contact.loc.label": "LOCATION",
    "contact.loc.value": "São Paulo, Brazil",
    "form.name": "Name",
    "form.email": "E-mail",
    "form.subject": "Subject",
    "form.message": "Message",
    "form.send": "Send Message",
    "form.success": "✅ Message sent successfully! I'll get back to you soon.",

    "footer.copy": "© 2025 Ramon Santos. All rights reserved.",

    "certs.title": "Certifications",
    "cert.python": "Python for Data Science",
    "cert.ada": "Data Engineering (Ada Tech)",

    "typewriter": ["Data Engineer", "PySpark Developer", "SAP ERP & Ariba", "Guepardo Analytics", "ETL Architect"]
  },

  es: {
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.services": "Servicios",
    "nav.skills": "Skills",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",

    "hero.badge": "Ingeniería de Datos",
    "hero.greeting": "Soy",
    "hero.subtitle": "Transformo datos en valor con pipelines confiables y soluciones escalables en la nube.",
    "hero.viewProjects": "Ver Proyectos",
    "hero.contact": "Contacto",
    "hero.card.pipeline": "Pipeline",
    "hero.card.cloud": "Databricks",
    "hero.card.spark": "PySpark",

    "about.subtitle": "Conóceme",
    "about.title": "Sobre Mí",
    "about.intro": "Ingeniero de Datos enfocado en pipelines confiables y soluciones escalables en la nube.",
    "about.description": "<p>Actualmente me desempeño como Ingeniero de Datos Pleno, trabajando de principio a fin en la construcción y evolución de soluciones analíticas en la nube. Mi trabajo diario abarca desde la integración e ingestión de diversas fuentes hasta el procesamiento, modelado y disponibilidad de datos utilizando una arquitectura Medallón, apoyándome fuertemente en PySpark, SQL, Databricks y Azure Data Factory.</p><p>Tengo gran experiencia en la consolidación de dominios de negocio complejos —como FinOps multicloud (AWS, Azure, GCP, OCI) y rutinas de compras y finanzas en el ecosistema SAP (ERP, Ariba, Guepardo)— transformando datos dispersos en vistas integradas y confiables que generan valor real para las áreas de negocio y la toma de decisiones.</p><p>Además del desarrollo de pipelines escalables, participo en la gobernanza del entorno de datos, orquestación de flujos de trabajo y prácticas de DataOps (control de versiones, CI/CD) utilizando herramientas como Azure DevOps. Me apasiona resolver problemas de arquitectura de datos y construir puentes entre la ingeniería técnica y las personas que utilizan la información en la práctica.</p>",
    "about.education": "Educación",
    "about.experience": "Experiencia",
    "about.certifications": "Certificaciones",
    "about.downloadCV": "Descargar CV",
    "about.edu.value": "Análisis y Desarrollo de Sistemas — UniFECAF",
    "about.exp.value": "2+ años",
    "about.cert.value": "Databricks, FinOps, Ada",

    "timeline.qsoft2.period": "Sep 2026 — Presente",
    "timeline.qsoft2.title": "Ingeniero de Datos Pleno",
    "timeline.qsoft2.desc": "Actuación en el ecosistema SAP ERP de Unimed, abarcando los módulos MM (Materials Management) y FI (Financials), además de las frentes SAP Ariba y Guepardo. Responsable del procesamiento y evolución de datos de solicitudes, pedidos, contratos, proveedores, información contable y partidas de clientes/proveedores, incluyendo disponibilización de datos históricos y evaluación de impactos técnicos.<br><br>En SAP Ariba, actuación sobre datos de proveedores y procesos de aprobación con mapeo de campos para análisis de Lead Time. En Guepardo, alineamiento del modelado enfocado al contexto fiscal y tributario. Construcción de estructuras analíticas que conectan compras, finanzas, contratos e información fiscal en una vista integrada para consumo analítico.",
    "timeline.qsoft.period": "Feb 2026 — Sep 2026",
    "timeline.qsoft.title": "Asistente de Ingeniería de Datos",
    "timeline.qsoft.desc": "Ingeniería de Datos Multicloud (AWS, Azure, GCP, OCI): desarrollo y mantenimiento de pipelines ETL con PySpark, SQL y Databricks. Automatización de la cotización del dólar vía API del Banco Central de Brasil. Arquitectura Medallion con Delta Lake, ingestión con ADF y APIs REST, y control de versiones con Azure DevOps.",
    "timeline.bmw.period": "Nov 2024 — Ago 2025",
    "timeline.bmw.title": "Analista de Garantía — BMW Group",
    "timeline.bmw.desc": "Extracción, validación y reconciliación de datos en SAP S/4HANA para procesos de posventa. Desarrollo de dashboards con Power BI y Excel para monitoreo de KPIs operacionales. Análisis técnicos y validación de datos de garantía en colaboración con BMW AG (Alemania). Gestión de datos de negocio y validación de evidencias vía Salesforce.",
    "timeline.idemia.period": "Oct 2023 — Mar 2024",
    "timeline.idemia.title": "Auxiliar Administrativo — IDEMIA",
    "timeline.idemia.desc": "Entorno corporativo híbrido",

    "services.subtitle": "Lo que hago",
    "services.title": "Cómo puedo ayudarte",
    "services.eng.title": "Ingeniería de Datos",
    "services.eng.desc": "Construcción y mantenimiento de pipelines ETL/ELT escalables en entornos multicloud.",
    "services.eng.f1": "PySpark & SQL",
    "services.eng.f2": "Azure Databricks & ADF",
    "services.eng.f3": "Delta Lake Medallion",
    "services.analytics.title": "Analytics & BI",
    "services.analytics.desc": "Desarrollo de dashboards e informes para apoyar la toma de decisiones estratégicas.",
    "services.analytics.f1": "Power BI & Tableau",
    "services.analytics.f2": "KPI Monitoring",
    "services.analytics.f3": "Visualización de Datos",
    "services.dataops.title": "DataOps & Monitoreo",
    "services.dataops.desc": "Monitoreo de pipelines en producción, resolución de incidentes y CI/CD.",
    "services.dataops.f1": "Azure DevOps",
    "services.dataops.f2": "Git & Code Review",
    "services.dataops.f3": "Calidad y Gobernanza de Datos",

    "skills.subtitle": "Mis especialidades",
    "skills.title": "Herramientas de Trabajo",
    "skills.dataeng.cat": "Data Eng.",
    "skills.cloud.cat": "Cloud",
    "skills.bi.cat": "BI & Análisis",
    "skills.python.desc": "Análisis y transformación de datos",
    "skills.sql.desc": "Consultas y modelado de datos",
    "skills.pyspark.desc": "Procesamiento distribuido a gran escala",
    "skills.databricks.desc": "Plataforma Lakehouse",
    "skills.delta.desc": "Arquitectura Medallón",
    "skills.adf.desc": "Orquestación de pipelines",
    "skills.datalake.desc": "Almacenamiento escalable en la nube",
    "skills.airflow.desc": "Orquestación de workflows",
    "skills.docker.desc": "Contenedorización",
    "skills.powerbi.desc": "Dashboards y visualizaciones",
    "skills.excel.desc": "Análisis y manipulación de datos",
    "skills.tableau.desc": "Visualización de datos",

    "projects.subtitle": "Mi trabajo",
    "projects.title": "Proyectos Destacados",
    "projects.filter.all": "Todos",
    "projects.filter.eng": "Ingeniería de Datos",
    "projects.filter.bi": "BI & Analytics",
    "proj1.cat": "INGENIERÍA DE DATOS",
    "proj1.title": "Pipeline Azure con Databricks & ADF",
    "proj1.desc": "Pipeline completo de datos con ingestión de archivos JSON, transformación en PySpark y almacenamiento en Delta Lake. Arquitectura Inbound → Bronze → Silver con orquestación automatizada cada 1h vía ADF.",
    "proj2.cat": "INGENIERÍA DE DATOS",
    "proj2.title": "Automatización F1 Temporada 2025",
    "proj2.desc": "Proyecto de Ingeniería de Datos enfocado en Fórmula 1 🚥. Pipeline ETL completo con ingestión vía APIs, orquestación con Apache Airflow y visualización con Streamlit.",
    "proj3.cat": "BI & ANALYTICS",
    "proj3.title": "Análisis de Ventas de Automóviles",
    "proj3.desc": "Proyecto de Análisis de Ventas de Automóviles. Dashboards desarrollados en Power BI para consolidar insights de ventas y rendimiento corporativo.",

    "contact.subtitle": "Háblame",
    "contact.title": "¿Conversamos?",
    "contact.desc": "Abierto a nuevas oportunidades, proyectos y conexiones en el área de datos. ¡No dudes en contactarme!",
    "contact.email.label": "CORREO",
    "contact.phone.label": "TELÉFONO",
    "contact.loc.label": "UBICACIÓN",
    "contact.loc.value": "São Paulo, Brasil",
    "form.name": "Nombre",
    "form.email": "Correo",
    "form.subject": "Asunto",
    "form.message": "Mensaje",
    "form.send": "Enviar Mensaje",
    "form.success": "✅ ¡Mensaje enviado con éxito! Te responderé pronto.",

    "footer.copy": "© 2025 Ramon Santos. Todos los derechos reservados.",

    "certs.title": "Certificaciones",
    "cert.python": "Python para Data Science",
    "cert.ada": "Ingeniería de Datos (Ada Tech)",

    "typewriter": ["Ingeniero de Datos", "Data Engineer", "SAP ERP & Ariba", "Guepardo Analytics"]
  }
};

/* ── State ── */
let currentLang = localStorage.getItem('portfolio_lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';
let typewriterIndex = 0;
let charIndex = 0;
let isDeleting = false;

/* ── Apply Theme ── */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.querySelector('#theme-toggle i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
  localStorage.setItem('theme', theme);
}

/* ── Apply Language ── */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Update lang button
  const flags = { pt: 'src/assets/images/flag-br.png', en: 'src/assets/images/flag-us.png', es: 'src/assets/images/flag-es.png' };
  const labels = { pt: 'PT', en: 'EN', es: 'ES' };
  const flagEl = document.getElementById('currentFlag');
  const langEl = document.getElementById('currentLang');
  if (flagEl) flagEl.src = flags[lang];
  if (langEl) langEl.textContent = labels[lang];

  // Active state on dropdown options
  document.querySelectorAll('.lang-option, .mobile-lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });

  // html lang attribute
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : 'en';

  // Restart typewriter
  typewriterIndex = 0;
  charIndex = 0;
  isDeleting = false;
}

/* ── Typewriter Effect ── */
function typewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = translations[currentLang]['typewriter'];
  const current = words[typewriterIndex];

  if (isDeleting) {
    el.textContent = current.slice(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      typewriterIndex = (typewriterIndex + 1) % words.length;
      setTimeout(typewriter, 400);
      return;
    }
    setTimeout(typewriter, 55);
  } else {
    el.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typewriter, 2000);
      return;
    }
    setTimeout(typewriter, 90);
  }
}

/* ── Scroll Progress ── */
function updateScrollProgress() {
  const winScroll = window.scrollY;
  const height = document.body.scrollHeight - window.innerHeight;
  const pct = height > 0 ? (winScroll / height) * 100 : 0;
  const bar = document.getElementById('scroll-progress');
  if (bar) bar.style.width = pct + '%';
}

/* ── Nav active link on scroll ── */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (!link) return;
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    link.classList.toggle('active', scrollY >= top && scrollY < top + height);
  });
}

/* ── Animate on Scroll (IntersectionObserver) ── */
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

/* ── Project Filter ── */
function initProjectFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
        if (match) {
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            card.style.animation = '';
          });
        }
      });
    });
  });
}

/* ── Mobile Nav ── */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    const icon = toggle.querySelector('i');
    if (icon) icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
  });

  // Close on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      const icon = toggle.querySelector('i');
      if (icon) icon.className = 'fas fa-bars';
    });
  });
}

/* ── Language Dropdown ── */
function initLangDropdown() {
  const btn = document.getElementById('langBtn');
  const dropdown = document.getElementById('langDropdown');

  if (btn && dropdown) {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
  }

  // Desktop options
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      applyLang(opt.dataset.lang);
      if (dropdown) dropdown.classList.remove('open');
    });
  });

  // Mobile options
  document.querySelectorAll('.mobile-lang-option').forEach(opt => {
    opt.addEventListener('click', () => applyLang(opt.dataset.lang));
  });
}

/* ── Theme Toggle ── */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
  });
}

/* ── Contact Form ── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    
    // Construct email body
    const bodyText = `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`;
    
    // Construct mailto URL
    const mailtoLink = `mailto:santdevoficial@gmail.com?bcc=rpereuradossantoa@gmail.com&subject=${encodeURIComponent(subject || 'Contato pelo Portfólio')}&body=${encodeURIComponent(bodyText)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    const success = document.getElementById('form-success');
    if (success) {
      success.style.display = 'block';
      success.textContent = translations[currentLang]['form.success'];
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    }
    form.reset();
  });
}

/* ── Smooth scroll for anchor links (slow easing) ── */
function smoothScrollTo(targetEl) {
  const headerHeight = 68;
  const targetY = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;
  const startY = window.scrollY;
  const diff = targetY - startY;
  const duration = 900; // ms — slow and elegant
  let startTime = null;

  function easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + diff * eased);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        smoothScrollTo(target);
      }
    });
  });
}

/* ── Back to Top Button ── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const startY = window.scrollY;
    const duration = 900;
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY * (1 - eased));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  });

  // Show/hide based on scroll
  function toggleBackToTop() {
    btn.classList.toggle('visible', window.scrollY > 400);
  }

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  applyLang(currentLang);
  initScrollAnimations();
  initProjectFilter();
  initMobileNav();
  initLangDropdown();
  initThemeToggle();
  initContactForm();
  initSmoothScroll();
  initBackToTop();

  window.addEventListener('scroll', () => {
    updateScrollProgress();
    updateActiveNav();
  }, { passive: true });

  setTimeout(typewriter, 800);
});

