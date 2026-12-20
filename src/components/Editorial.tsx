import { Bot, Network, ShieldCheck, BrainCircuit, Workflow, ChartNoAxesCombined, ArrowUpRight } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";

const ai = [
  { icon: Bot, title: "Agentic Software Development", it: "Orchestrazione di agenti con ruoli distinti di progettazione, implementazione, revisione e validazione.", en: "Orchestrating agents with distinct roles in design, implementation, review and validation." },
  { icon: Network, title: "AI Software Factory", it: "Integrazione dell'intelligenza artificiale nei processi strutturati di sviluppo software aziendale.", en: "Integrating artificial intelligence into structured enterprise software development processes." },
  { icon: ShieldCheck, title: "AI Quality & Evaluations", it: "Benchmark, valutazioni sistematiche, regressioni, riproducibilità e misurazione dei risultati.", en: "Benchmarks, systematic evaluations, regression testing, reproducibility and measurement." },
  { icon: BrainCircuit, title: "Context & Harness Engineering", it: "Documentazione strutturata, conoscenza condivisa, skill, strumenti e ambienti operativi per gli agenti AI.", en: "Structured documentation, shared knowledge, skills, tools and operating environments for AI agents." },
  { icon: Workflow, title: "LLM Integration", it: "Integrazione di modelli linguistici, API, MCP, modelli locali e servizi applicativi.", en: "Integrating language models, APIs, MCP, local models and application services." },
  { icon: ChartNoAxesCombined, title: "AI Model Evaluation", it: "Confronto tra modelli, prestazioni, affidabilità, costi e adeguatezza ai diversi contesti operativi.", en: "Comparing models, performance, reliability, costs and suitability for different workloads." },
];

const projects = [
  { title: "AI Software Factory", it: "Sperimentazione e introduzione di metodologie di sviluppo software assistite da agenti AI.", en: "Exploring and introducing AI-agent-assisted software development methods." },
  { title: "AI Platform Engineering", it: "Integrazione di modelli linguistici, strumenti applicativi, sistemi di conoscenza e monitoraggio.", en: "Integrating language models, application tools, knowledge systems and monitoring." },
  { title: "AI Evaluation Platform", it: "Sistemi di benchmark, valutazione automatizzata e analisi delle regressioni nelle applicazioni AI.", en: "Benchmarking, automated evaluation and regression analysis for AI applications." },
  { title: "Software Monitoring Platform", it: "Architetture distribuite per telemetria, diagnostica e gestione del ciclo di vita delle applicazioni.", en: "Distributed architectures for telemetry, diagnostics and application lifecycle management." },
  { title: "Enterprise Git Migration", it: "Modernizzazione dei processi di versionamento, gestione delle dipendenze e collaborazione tra sviluppatori.", en: "Modernizing version control, dependency management and developer collaboration." },
  { title: "Test Automation Platform", it: "Framework di automazione, orchestrazione dei test e analisi della copertura del codice.", en: "Automation frameworks, test orchestration and code coverage analysis." },
  { title: "Software Delivery & Packaging", it: "Sistemi per la gestione delle dipendenze, delle build, della distribuzione e dell'aggiornamento software.", en: "Systems for dependencies, builds, distribution and software updates." },
  { title: "ALM & Process Automation", it: "Integrazione tra strumenti aziendali, pianificazione, tracciabilità e automazione dei processi.", en: "Integration of enterprise tools, planning, traceability and process automation." },
];

const articles = [
  {
    it: { title: "Dal coding all'ingegneria del software agentica", intro: "Il cambiamento riguarda l'organizzazione del lavoro, non soltanto la scrittura del codice.", body: "Quando un agente può modificare un repository, la progettazione del contesto, dei vincoli e dei criteri di accettazione diventa centrale. Il valore non sta nel delegare indiscriminatamente, ma nel definire obiettivi verificabili, dare agli agenti gli strumenti giusti e mantenere il controllo sulle decisioni tecniche." },
    en: { title: "From coding to agentic software engineering", intro: "The change is about how work is organized, not just how code is written.", body: "When an agent can modify a repository, designing its context, constraints and acceptance criteria becomes essential. The value is not in indiscriminate delegation, but in defining verifiable objectives, giving agents the right tools and retaining control over technical decisions." },
  },
  {
    it: { title: "Architect, Executor e Reviewer", intro: "Separare le responsabilità nella progettazione, nell'implementazione e nella verifica.", body: "Un architect chiarisce intenti, vincoli e architettura; un executor implementa e documenta le evidenze; un reviewer indipendente cerca rischi, regressioni e assunzioni nascoste. La separazione dei ruoli è utile se le verifiche sono realmente indipendenti e il passaggio di consegne è tracciabile." },
    en: { title: "Architect, Executor and Reviewer", intro: "Separating responsibility for design, implementation and verification.", body: "An architect clarifies intent, constraints and design; an executor implements and documents evidence; an independent reviewer looks for risks, regressions and hidden assumptions. Role separation helps when verification is genuinely independent and handoffs are traceable." },
  },
  {
    it: { title: "Più codice significa davvero più produttività?", intro: "Qualità, debito tecnico e valore prodotto nell'era dell'AI.", body: "Il numero di righe di codice non misura il valore di un sistema. Una modifica è utile quando risolve un problema, supera verifiche pertinenti e rimane comprensibile e mantenibile. Con l'AI, misurare gli esiti e il costo delle revisioni conta più che misurare la quantità di codice generato." },
    en: { title: "Does more code really mean more productivity?", intro: "Quality, technical debt and delivered value in the age of AI.", body: "Lines of code do not measure a system's value. A change is useful when it solves a problem, passes relevant checks and remains understandable and maintainable. With AI, measuring outcomes and review costs matters more than measuring generated code volume." },
  },
  {
    it: { title: "Costruire una memoria digitale personale", intro: "Organizzare la conoscenza affinché persone e agenti possano utilizzarla nel tempo.", body: "Una memoria utile non è una semplice raccolta di documenti: richiede fonti riconoscibili, collegamenti, versionamento e criteri per distinguere fatti, interpretazioni e informazioni obsolete. L'automazione può aiutare a mantenerla, purché rispetti la riservatezza dei dati e lasci all'utente il controllo." },
    en: { title: "Building a personal digital memory", intro: "Organizing knowledge so people and agents can use it over time.", body: "A useful memory is more than a collection of documents: it needs identifiable sources, links, versioning and ways to distinguish facts, interpretations and outdated information. Automation can help maintain it, provided it respects data privacy and keeps the user in control." },
  },
];

export const AIFocus = () => {
  const { language } = useSettings();
  const it = language === "it";
  return <div className="space-y-6">
    <h2 className="section-title font-bold">AI &amp; Software Engineering</h2>
    <p className="copy-refined">{it ? "L'intelligenza artificiale sta cambiando profondamente il modo in cui produciamo software. Il mio interesse non si limita alla generazione del codice, ma riguarda la trasformazione dell'intero processo di sviluppo." : "Artificial intelligence is reshaping how we build software. My interest goes beyond code generation to the transformation of the entire development process."}</p>
    <p className="copy-refined">{it ? "Sperimentare nuovi modelli, strumenti e agenti intelligenti mi permette di esplorare modalità di lavoro nelle quali competenze umane e capacità dell'AI si integrano, mantenendo il controllo sulla qualità, sulle decisioni architetturali e sui risultati." : "Experimenting with models, tools and intelligent agents allows me to explore ways of combining human expertise and AI capabilities while retaining control over quality, architectural decisions and outcomes."}</p>
    <div className="grid sm:grid-cols-2 gap-4">{ai.map(({ icon: Icon, title, ...description }) => <article className="editorial-card" key={title}><Icon className="editorial-icon" aria-hidden="true"/><h3 className="font-semibold text-lg mt-3">{title}</h3><p className="text-muted-foreground mt-2 leading-relaxed">{description[language]}</p></article>)}</div>
    <blockquote className="editorial-quote">{it ? "L'intelligenza artificiale non elimina la necessità di una buona ingegneria del software. La rende ancora più importante." : "Artificial intelligence does not remove the need for good software engineering. It makes it even more important."}</blockquote>
  </div>;
};

export const ProfessionalProjects = () => {
  const { language } = useSettings();
  return <div className="space-y-6">
    <h2 className="section-title font-bold">{language === "it" ? "Progetti professionali" : "Professional projects"}</h2>
    <p className="copy-refined">{language === "it" ? "Una selezione delle principali iniziative alle quali ho contribuito nel corso della mia carriera." : "A selection of initiatives I have contributed to throughout my career."}</p>
    <div className="grid sm:grid-cols-2 gap-4">{projects.map(project => <article className="editorial-card" key={project.title}><h3 className="font-semibold text-lg">{project.title}</h3><p className="text-muted-foreground mt-2 leading-relaxed">{project[language]}</p></article>)}</div>
  </div>;
};

export const Reflections = () => {
  const { language } = useSettings();
  const it = language === "it";
  return <div className="space-y-6">
    <h2 className="section-title font-bold">{it ? "Idee e riflessioni" : "Ideas & reflections"}</h2>
    <p className="copy-refined">{it ? "Considerazioni sull'evoluzione dell'ingegneria del software, nate dall'esperienza e dalla sperimentazione." : "Reflections on the evolution of software engineering, shaped by experience and experimentation."}</p>
    <div className="space-y-3">{articles.map(item => {
      const article = item[language];
      return <details className="editorial-card reflection" key={article.title}><summary className="cursor-pointer list-none flex gap-4 items-start"><div className="flex-1"><h3 className="font-semibold text-lg">{article.title}</h3><p className="text-muted-foreground mt-1">{article.intro}</p></div><ArrowUpRight className="editorial-icon shrink-0" aria-hidden="true"/></summary><p className="text-muted-foreground leading-relaxed pt-4 mt-4 border-t">{article.body}</p></details>;
    })}</div>
  </div>;
};

export const BeyondWork = () => {
  const { language } = useSettings();
  const it = language === "it";
  return <div className="space-y-5 reading-column">
    <h2 className="section-title font-bold">{it ? "Oltre il lavoro" : "Beyond work"}</h2>
    <p className="copy-refined">{it ? "Sono originario di Fano e vivo a Pesaro, nelle Marche. Sono marito e padre di tre figli." : "I am originally from Fano and live in Pesaro, in the Marche region of Italy. I am a husband and father of three."}</p>
    <p className="copy-refined">{it ? "Amo il running, la tecnologia, la riflessione e la possibilità di imparare qualcosa di nuovo ogni giorno." : "I enjoy running, technology, reflection and the opportunity to learn something new every day."}</p>
    <p className="copy-refined">{it ? "Cerco di vivere con ottimismo, curiosità e semplicità, attribuendo più valore alle persone, alle esperienze e alle relazioni che alle cose materiali." : "I try to live with optimism, curiosity and simplicity, valuing people, experiences and relationships over material things."}</p>
    <p className="copy-refined">{it ? "Mi piacerebbe continuare a crescere non soltanto come professionista, ma soprattutto come persona, coltivando l'umiltà, la capacità di ascolto e l'apertura verso gli altri." : "I want to keep growing not only as a professional but, above all, as a person, cultivating humility, listening and openness to others."}</p>
  </div>;
};
