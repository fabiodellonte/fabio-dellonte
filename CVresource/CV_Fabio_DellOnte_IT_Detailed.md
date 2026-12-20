# Fabio Dell'Onte

Email: **fabiodellonte@gmail.com**  
Telefono: **+39 329 748 8632**  
Pesaro, Marche, Italia  
LinkedIn: <https://www.linkedin.com/in/fabiodellonte/>  
GitHub: <https://github.com/fabiodellonte>
Aggiornato al 20 dicembre 2026

---

## Chi Sono

Sono una persona curiosa, ottimista e concreta. Dal 2007 unisco esperienza tecnica e manageriale nell'ingegneria del software, nella qualità, nell'automazione e nell'innovazione. Rimango operativo attraverso la revisione di codice e architetture, la prototipazione e l'evoluzione dei processi. Attribuisco grande valore alla fiducia, alla trasparenza, alla responsabilità e alla crescita delle persone.

---

## Esperienza

### Software Quality Manager · **Biesse**
*Ago 2024 - Presente*
- Evoluzione dei processi di sviluppo, test e delivery dell'area software.
- Governance di Azure DevOps, repository, pipeline e Software Configuration Management.
- Coordinamento dei programmi di migrazione Git e modernizzazione DevOps.
- Evoluzione dei processi di test, tracciabilità delle regressioni e adozione di Azure DevOps Test Plans.
- Contributo tecnico a piattaforme AI, integrazione LLM e sistemi di valutazione automatizzata.
- Sperimentazione e introduzione di metodologie di sviluppo agentico, AI Software Factory e Context & Harness Engineering.
- Inserimento e crescita di risorse tecniche in Italia e India.

### Software Operations Manager · **Biesse**
*Gen 2023 - Lug 2024*
- SDLC e Application Lifecycle Management, CI/CD e SCM.
- Infrastruttura software, protezione, licenze e iniziative cloud.
- Relazioni tecniche con fornitori e funzioni aziendali.

### Process and Test Manager · **Biesse**
*Dic 2016 - Dic 2022*
- Sviluppo dei processi ALM e delle piattaforme di test automation.
- Integrazione cloud e raccolta dati sull'utilizzo dei prodotti.
- Strumenti per build, distribuzione, repository e release.
- Coordinamento tecnico e gestione delle relazioni interne ed esterne.

### Software Team Leader · **Biesse**
*Mar 2012 - Nov 2016*
- Gestione tecnica del software CAD/CAM per vetro e pietra.
- Sviluppo di post processor e software per lavorazioni verticali.
- Validazione software, QA, dimostrazioni e presentazioni tecniche.

### Software Developer · **Biesse**
*2007 - Feb 2012*
- ModuleWorks 5 assi, toolpath CAM, diagnostica e ottimizzazione delle prestazioni.

---

## Competenze

**Linguaggi:** C#, C++, C, Python, TypeScript, JavaScript, PowerShell, .NET, Node.js, React, STL, Qt  
**DevOps & Tooling:** Azure DevOps, Git, GitHub, TFVC, SVN, Jenkins, CI/CD, Windows, Linux, Docker, YAML, SQL, JSON, XML  
**Quality & Processi:** SDLC, ALM, SCM, test automation, unit test, code review, quality gate, code coverage, analisi statica, Test Plans e regressione  
**AI:** Sviluppo agentico, AI Software Factory, AI Evals, integrazione LLM, MCP, Context & Harness Engineering, OpenAI Codex, OpenCode, Ollama, OpenRouter  
**Dati e infrastrutture:** Elastic Stack, Power BI, PostgreSQL, Redis, Nginx, SQL, REST API, cloud e servizi Windows/Linux  
**Ambiti tecnici:** CAD/CAM, applicazioni desktop, servizi remoti, troubleshooting, installer e software protection

---

## Formazione

**Università di Bologna** · Laurea Magistrale in Informatica, **110/110 con lode** · 2005-2007  
Tesi: *Tassellazione adattiva per superfici di suddivisione in XCSubd*

**Università di Urbino** · Laurea Triennale in Informatica Applicata, **109/110** · 2001-2004  
**ITIS Enrico Mattei, Urbino** · Elettronica e Telecomunicazioni, **100/100** · 1996-2001

---

# Progetti chiave e servizi gestiti

### B_ASG Software Development Process & Work-Item Automation · 2025 – Presente

**Contesto:** Revisione del processo di sviluppo utilizzato dall'intero reparto software, per rendere coerenti pianificazione, sviluppo, test e delivery attraverso Azure DevOps.

**Ruolo:** **Process Owner & SDLC Automation Lead** – definizione del modello operativo, coordinamento dell'implementazione e formazione dei team.

**Azioni:**  
- Ridefinita la gerarchia dei Work Item secondo il modello **Epic → Feature/Bug → Development Task**, mantenendo Feature e Bug allo stesso livello.  
- Definito il ciclo di avanzamento attraverso gli stati **New, Approved, Estimated, Planned, In Progress, Tested e Done**.  
- Introdotti controlli automatici sulla coerenza della gerarchia, dei collegamenti e degli stati.  
- Automatizzata la creazione dei task di sviluppo quando Feature o Bug passano allo stato Planned.  
- Automatizzata la generazione dei Test Case e introdotte notifiche legate alle principali transizioni.  
- Configurate regole per intercettare Work Item incompleti o non conformi.  
- Formati Planner, RMO, sviluppatori e altre figure coinvolte nel processo.

**Risultati:** Processo in produzione e utilizzato da circa **45 persone** • maggiore uniformità nella gestione delle attività • migliore tracciabilità fra sviluppo, test e delivery • riduzione delle verifiche manuali.

**Stack:** Azure DevOps Boards · Work Item Rules · Azure DevOps REST API · Test Cases · PowerShell · Notifications

### Git Migration & Internal Package Management Evolution · 2025 – 2026

**Contesto:** Migrare a Git l'ecosistema dei componenti software, composto da oltre **150 solution**, adeguando contemporaneamente gli strumenti interni e i processi di gestione delle dipendenze.

**Ruolo:** **SCM Program Lead** – pianificazione della migrazione, definizione delle policy e coordinamento delle attività svolte dal team DevOps.

**Azioni:**  
- Coordinata la migrazione a Git delle solution e dei repository del sistema dei componenti.  
- Definite convenzioni comuni per repository, branch, commit, pull request e release.  
- Pianificato il passaggio dei singoli progetti limitando l'impatto sulle attività correnti.  
- Coordinata l'evoluzione degli strumenti interni necessari a supportare Git e il nuovo modello di branching.  
- Introdotto il branching automatico e ricorsivo dei componenti e delle dipendenze gestite tramite **UBS Package Manager**.  
- Supervisionato il lavoro di evoluzione di **BS Package Manager** e degli **Admin Tools**, realizzato da un collega del team DevOps.  
- Organizzata la formazione degli sviluppatori sulle nuove policy e sull'utilizzo operativo di Git.

**Risultati:** Migrazione coordinata di oltre 150 solution • strumenti interni adeguati al nuovo sistema di versionamento • gestione automatizzata del branching delle dipendenze • pratiche SCM più uniformi.

**Stack:** Git · Azure Repos · Azure DevOps · UBS Package Manager · BS Package Manager · Admin Tools · C# · PowerShell

### Jenkins Decommissioning & PLC Pipeline Migration · 2025 – 2026

**Contesto:** Le pipeline PLC erano eseguite su un server Jenkins del 2012 basato su Windows 7, non più mantenuto e soggetto a errori ricorrenti e problemi di spazio disco.

**Ruolo:** **DevOps Migration Coordinator** – analisi della situazione, coinvolgimento dell'area Automation, formazione e coordinamento della migrazione.

**Azioni:**  
- Analizzate le criticità tecniche, operative e di sicurezza dell'infrastruttura esistente.  
- Coinvolti responsabili e specialisti dell'area Automation nella definizione del percorso.  
- Formate le persone dell'area Automation su repository e pipeline Azure DevOps.  
- Coordinata la migrazione dei sorgenti PLC e delle pipeline di build.  
- Verificata la continuità delle build prima della dismissione.  
- Dismesso il server Jenkins legacy al termine del trasferimento.

**Risultati:** Eliminazione di un server obsoleto • pipeline PLC trasferite su una piattaforma mantenuta • maggiore tracciabilità delle build • riduzione della dipendenza da conoscenze non documentate.

**Stack:** Jenkins · Azure DevOps Pipelines · Azure Repos · Git · PLC Build Tooling · Windows

### Biesse AI – Server Platform · 2025 – Presente

**Contesto:** Sviluppo di una piattaforma server per collegare applicazioni CAD/CAM, modelli linguistici, tool applicativi e conoscenza aziendale, mantenendo sul server l'orchestrazione delle decisioni e lasciando ai client tecnici l'esecuzione deterministica delle operazioni.

**Ruolo:** **Server-Side Co-Owner & Technical Contributor** – sviluppo e revisione della componente server insieme a un altro collega.

**Azioni:**  
- Contribuito alla definizione e all'evoluzione dell'architettura distribuita tra **Biesse.AI, Persistence, Knowledge e Metering**.  
- Lavorato sui flussi di avvio e continuazione delle chat, autorizzazione, configurazione dei provider LLM e gestione dello storico delle conversazioni.  
- Contribuito al sistema dei tool applicativi, includendo catalogazione, selezione, chiamate server-side e scambio di tool result con i client CAD/CAM.  
- Supportato l'integrazione con il servizio Knowledge per cataloghi, documenti, chunk, embedding e ricerca semantica o lessicale.  
- Analizzato i percorsi critici della chat, individuando round trip seriali, accessi ripetuti alle configurazioni, caricamento dello storico e costi di persistenza e metering.  
- Definite proposte per caching, parallelizzazione dei lookup, riduzione delle scritture, limiti dello storico e metriche più attendibili.  
- Sviluppati e utilizzati strumenti di benchmark e scenari di carico, inclusi simulatori LLM locali e validazioni per ambienti di staging.  
- Eseguite revisioni dell'architettura e del codice, trasformando i risultati in attività ordinate, patch e verifiche tecniche.  
- Utilizzato Codex come supporto allo sviluppo, mantenendo verifica del codice, test e documentazione come parte del processo.

**Risultati:** Base server funzionante e in evoluzione • maggiore chiarezza delle responsabilità tra server e client CAD/CAM • disponibilità di analisi architetturali, benchmark e priorità tecniche per migliorare prestazioni, affidabilità e manutenibilità.

**Stato:** Progetto in sviluppo, portato avanti principalmente da due persone; non presentato come prodotto concluso o pienamente distribuito.

**Stack:** C#/.NET · REST API · LLM Integration · Tool Calling · Knowledge/RAG · Persistence · Metering · Benchmarking · Azure DevOps · Codex

### AI Software Factory & AI Evaluations · 2026 - Presente

**Contesto:** Sperimentazione e introduzione di metodologie di ingegneria del software assistite da agenti AI, con attenzione al controllo della qualità.

**Contributi:**
- Orchestrazione di attività con ruoli Architect, Executor e Reviewer.
- Definizione del contesto operativo attraverso documentazione strutturata, conoscenza condivisa, skill e criteri di accettazione.
- Sviluppo e utilizzo di sistemi di valutazione, benchmark e analisi delle regressioni per applicazioni AI.
- Confronto tra modelli, affidabilità, prestazioni e costi.

**Stack e metodologie:** OpenAI Codex · OpenCode · LLM Integration · MCP · AI Evals · Context & Harness Engineering

### AI Adoption & Codex Enablement · 2025 – Presente

**Contesto:** Valutare come introdurre strumenti AI nelle attività dell'area tecnica partendo dai bisogni delle persone e dalle opportunità applicabili allo sviluppo software.

**Ruolo:** **AI Adoption Coordinator** – raccolta dei bisogni, valutazione degli strumenti e avvio delle prime sperimentazioni.

**Azioni:**  
- Avviata un'analisi trasversale dei possibili utilizzi dell'AI nell'area tecnica.  
- Predisposta e distribuita una survey su conoscenze, aspettative e possibili ambiti di utilizzo.  
- Raccolti individualmente pareri, dubbi ed esperienze iniziali.  
- Valutati strumenti di supporto allo sviluppo software.  
- Coordinato l'acquisto e la disponibilità di **Codex** per il team di sviluppo.  
- Supportati singoli sviluppatori nelle prime prove.

**Risultati:** Prima fotografia dei bisogni dell'area tecnica • introduzione di Codex • avvio di un confronto concreto sull'impiego dell'AI nello sviluppo.

**Stato:** Survey, ascolto e introduzione dello strumento completati; corsi strutturati e presentazione organica degli use case non ancora realizzati.

**Stack:** OpenAI Codex · ChatGPT · AI-Assisted Development · Survey · Azure DevOps

### Test & QA Process Evolution · 2025 – Presente

**Contesto:** Rafforzare la capacità di test del reparto e rendere più ripetibili e tracciabili le attività di validazione, con particolare attenzione alle regressioni.

**Ruolo:** **Test Process Coordinator** – ampliamento del team, definizione delle policy operative e introduzione degli strumenti di esecuzione e tracciamento.

**Azioni:**  
- Ampliato il team di test attraverso la selezione e l'inserimento di una nuova risorsa.  
- Organizzato il percorso di formazione sul portafoglio software, sui processi e sugli strumenti di test.  
- Riviste le policy di scrittura e gestione dei Test Case.  
- Introdotta la riutilizzabilità dei test associati ai Bug, per rieseguire le verifiche relative a problemi già corretti.  
- Migliorata la relazione fra Bug, Test Case e batterie di regressione.  
- Introdotto **Azure DevOps Test Plans** per pianificare ed eseguire le sessioni di test.  
- Organizzate Test Suite e Test Run per tracciare esecuzioni, risultati e anomalie.  
- Affiancato il nuovo collega nelle prime attività di validazione.

**Risultati:** Verifiche più ripetibili • riutilizzo dei test dei Bug storici nelle campagne di regressione • migliore tracciabilità dei risultati • maggiore capacità operativa del team.

**Stack:** Azure DevOps Test Plans · Test Cases · Test Suites · Test Runs · Work Items · Manual Testing

### Software Support SPOC Operating Model · 2025 – Presente

**Contesto:** Centralizzare le richieste di supporto rivolte all'area software e rendere più chiara la responsabilità di presa in carico.

**Ruolo:** **Process Owner** – definizione del modello SPOC, inserimento della risorsa dedicata e avvio del processo.

**Azioni:**  
- Definito un processo **Single Point of Contact** per il supporto software.  
- Stabiliti criteri di ingresso, classificazione, assegnazione ed escalation.  
- Inserita una risorsa dedicata e specializzata.  
- Organizzata la formazione tecnica e di processo.  
- Definito il collegamento operativo fra SPOC, sviluppatori, Quality, Service e responsabili applicativi.

**Risultati:** Punto di ingresso unico • responsabilità di presa in carico più chiare • minore dispersione delle comunicazioni • competenza dedicata al supporto.

**Stack:** Azure DevOps · Microsoft Teams · Work-Item Tracking · Knowledge Base · Support Process

### International DevOps Team Expansion · 2025 – 2026

**Contesto:** Rafforzare il team DevOps attraverso l'inserimento di nuove risorse in India e costruire una collaborazione efficace con il gruppo italiano.

**Ruolo:** **Hiring Manager & Technical Coordinator** – selezione, valutazione tecnica, inserimento e formazione.

**Azioni:**  
- Partecipato alla selezione e all'assunzione di due risorse DevOps in India.  
- Valutate competenze tecniche, capacità di apprendimento e attitudine alla collaborazione.  
- Definito il percorso di onboarding tecnico e organizzativo.  
- Organizzata la formazione su infrastrutture, processi, repository, pipeline e strumenti del team.  
- Affiancate le risorse durante le prime attività operative.  
- Gestita la collaborazione quotidiana in lingua inglese.

**Risultati:** Inserimento operativo di due risorse • ampliamento della capacità del team DevOps • distribuzione delle competenze tra Italia e India.

**Stack:** Azure DevOps · CI/CD · Git · Infrastructure Operations · Microsoft Teams

### UI Strings Translation Automation · 2025 – Presente

**Contesto:** Ridurre le attività manuali necessarie per individuare, sincronizzare e tradurre le stringhe delle interfacce applicative.

**Ruolo:** **Localization Automation Owner** – definizione del processo, sviluppo dello strumento e prima applicazione sui repository software.

**Azioni:**  
- Progettato e sviluppato uno strumento interno per individuare stringhe UI nuove o modificate.  
- Automatizzata la sincronizzazione delle risorse linguistiche tra versioni e repository.  
- Integrata la traduzione automatica come supporto preliminare al processo di localizzazione.  
- Gestite strutture applicative legacy e repository con numerosi file e risorse.  
- Predisposto un processo estendibile progressivamente ad altri prodotti.

**Risultati:** Riduzione delle operazioni ripetitive • maggiore allineamento tra codice e risorse linguistiche • disponibilità più rapida delle traduzioni preliminari.

**Stack:** Git · Azure DevOps · Translation Services · PowerShell · Resource Files · UI Localization

### MCP Prototypes for Azure DevOps and Salesforce · 2026

**Contesto:** Sperimentare il protocollo MCP per permettere a un assistente conversazionale di consultare informazioni aziendali presenti in sistemi differenti.

**Ruolo:** **Prototype Owner** – definizione dei casi d'uso e realizzazione dei prototipi con il supporto di Codex.

**Azioni:**  
- Realizzato un prototipo MCP per interrogare via chat i Work Item del progetto Azure DevOps B_ASG.  
- Integrate query WIQL e accesso strutturato alle informazioni di Azure DevOps.  
- Realizzato un secondo prototipo per consultare dati disponibili nel Salesforce aziendale.  
- Utilizzato Codex per sviluppare e modificare le implementazioni.  
- Valutati possibilità e limiti dell'accesso conversazionale alle fonti aziendali.

**Risultati:** Prototipi funzionanti per uso personale e sperimentale • esperienza pratica sul protocollo MCP • prima validazione dei casi d'uso su Azure DevOps e Salesforce.

**Stato:** Proof of Concept non distribuito agli utenti e non in produzione.

**Stack:** Model Context Protocol · OpenAI Codex · Azure DevOps REST API · WIQL · Salesforce

### Development Tooling & License Assessment · 2026

**Contesto:** Valutare l'utilizzo delle licenze Visual Studio 2022 e verificare quali attività possano essere svolte con Visual Studio Code.

**Ruolo:** **Assessment Coordinator** – analisi dell'impiego degli strumenti e valutazione degli impatti tecnici.

**Azioni:**  
- Analizzato l'utilizzo di Visual Studio 2022 nei diversi gruppi.  
- Identificate attività e tipologie di progetto che richiedono funzionalità specifiche dell'IDE.  
- Valutata la compatibilità di progetti, toolchain ed estensioni con Visual Studio Code.  
- Considerati impatti su debugging, compilazione, produttività e formazione.  
- Individuati possibili scenari di migrazione selettiva.

**Risultati:** Base tecnica per valutare la razionalizzazione delle licenze e l'adozione selettiva di Visual Studio Code.

**Stato:** Analisi in corso; nessuna migrazione generale dichiarata come completata.

**Stack:** Visual Studio 2022 · Visual Studio Code · .NET · C++ · Azure DevOps · License Management

### Monitoring Platform (Plug-in IoC Agent + Elastic) · 2019 – Presente

**Contesto:** Telemetria per più applicazioni software: log, prestazioni e dati di utilizzo inviati a un cluster Elastic on-premise.

**Ruolo:** **Principal Architect & Lead Developer** – architettura modulare, sviluppo C#, configurazione Elastic e integrazione CI/CD.

**Azioni:**  
- Sviluppato un servizio C# che istanzia agent specifici tramite plug-in e IoC.  
- Raccolti log, query DB, contatori CPU/RAM, eventi Windows e azioni utente.  
- Inviati i dati tramite Filebeat verso Elasticsearch.  
- Realizzate dashboard Kibana per crash, stato dei prodotti e KPI d'uso.  
- Implementato l'aggiornamento automatico degli agent e un canale per comandi remoti.

**Risultati:** Osservabilità continuativa su più prodotti • diagnosi dei problemi più rapida • aggiornamenti degli agent automatizzati.

**Stack:** C#/.NET · IoC Plug-in · Filebeat · Elasticsearch · Kibana · Azure Blob Storage · Azure DevOps

### Test Automation Platform & VM Farm Orchestrator · 2015 – Presente

**Contesto:** Automatizzare test end-to-end e code coverage dei prodotti software, integrandoli nelle pipeline CI/CD.

**Ruolo:** **Test Automation Architect & Lead** – ideazione del framework, sviluppo degli strumenti e governance delle pipeline.

**Azioni:**  
- Creato un framework C# per integration test, UI record/playback e code coverage.  
- Orchestrata una farm di VM con distribuzione delle code di test.  
- Gestite priorità, retry e report HTML.  
- Integrati i risultati nelle pipeline Azure DevOps.

**Risultati:** Automazione di una parte significativa dei test di regressione • crescita progressiva della copertura • riduzione delle attività manuali ripetitive.

**Stack:** C#/.NET · C++ · WPF · dotCover · Visual Studio Code Coverage · Azure DevOps Pipelines · PowerShell

### Release Planning & Orchestration Service · 2017 – Presente

**Contesto:** Coordinare rilasci multi-prodotto con calendario condiviso, branch strategy, Test Plans e release note.

**Ruolo:** **Release Coordinator & Automation Lead**.

**Azioni:**  
- Creati dashboard e query Azure DevOps per la pianificazione dei rilasci.  
- Gestiti branch di release e hotfix e duplicazione delle Test Suite.  
- Coordinata l'esecuzione dei test e la validazione delle build.  
- Automatizzata la generazione e pubblicazione delle Release Notes.

**Risultati:** Processo di rilascio più uniforme e tracciabile • migliore coordinamento fra sviluppo, test e pianificazione.

**Stack:** Azure DevOps Boards · Git Branch Policies · PowerShell · Azure DevOps Test Plans · Markdown

### Internal Package Manager & Component Governance · 2016 – Presente

**Contesto:** Gestire versioni e dipendenze di centinaia di moduli software condivisi fra più prodotti.

**Ruolo:** **Platform Supervisor & Maintainer** – definizione delle policy, coordinamento dello sviluppo e manutenzione evolutiva.

**Azioni:**  
- Definite convenzioni di versionamento e naming.  
- Automatizzate pubblicazione dei componenti, dipendenze, branch di release e generazione dei bundle.  
- Integrate pipeline per build e pubblicazione.  
- Gestiti permessi, audit e formazione dei team.

**Risultati:** Gestione centralizzata delle dipendenze • build più ripetibili • base tecnica per la migrazione Git e il branching ricorsivo.

**Stack:** C++ · C#/.NET · Git/TFVC · Azure DevOps Pipelines · PowerShell

### License Protection Suite · 2012 – Presente

**Contesto:** Protezione della proprietà intellettuale e gestione delle licenze per il portafoglio software aziendale.

**Ruolo:** **License & Security Lead**.

**Azioni:**  
- Manutenuto il sistema di generazione e gestione delle chiavi hardware HASP.  
- Sviluppata una libreria riutilizzabile per licenze software e protezione dei dati.  
- Portate le API di licensing su più prodotti.  
- Automatizzato parte del provisioning tramite pipeline DevOps.

**Risultati:** Progressiva migrazione dalle chiavi hardware a licenze software • riduzione delle operazioni manuali • maggiore uniformità delle integrazioni.

**Stack:** C#/.NET · Gemalto HASP SDK · Software Licensing · Obfuscation · Azure DevOps

### Diagnostic Center · 2021 – 2022

**Contesto:** Ridurre il troubleshooting manuale per il Service attraverso controlli locali configurabili per applicazione.

**Ruolo:** **Concept Owner & Requirements Lead**.

**Azioni:**  
- Definita un'architettura a plug-in per controlli su registro, file, configurazioni e database.  
- Standardizzati i template dei test diagnostici.  
- Guidato il team nello sviluppo del motore e dell'interfaccia.  
- Preparata documentazione e formazione per il Service.

**Risultati:** Controlli di primo livello automatizzati • riduzione delle verifiche manuali • maggiore autonomia del supporto.

**Stack:** C#/.NET · Plug-in DLL · Windows APIs · PowerShell

### CAD/CAM Toolpath Optimisation & Simulation · 2007 – 2015

**Contesto:** Sviluppo CAM in C/C++ per lavorazioni vetro e pietra, con ottimizzazione dei percorsi utensile e simulazione delle lavorazioni.

**Ruolo:** **C/C++ Developer & Demo Lead**.

**Azioni:**  
- Integrata la libreria ModuleWorks 5-Axis.  
- Sviluppate strategie di ottimizzazione e smooth path.  
- Eseguito profiling delle prestazioni e ottimizzazione delle parti critiche.  
- Implementata la simulazione delle traiettorie in OpenGL.  
- Gestite dimostrazioni tecniche e raccolta feedback da clienti e fiere.

**Risultati:** Miglioramento dei tempi di lavorazione e della qualità dei percorsi • esperienza diretta sull'intero ciclo, dal codice alla macchina.

**Stack:** C/C++ · ModuleWorks 5X · OpenGL · Profiling Tools
