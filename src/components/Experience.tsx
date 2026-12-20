import { motion } from "framer-motion";
import { useSettings } from "@/contexts/SettingsContext";

const translations = {
  en: {
    title: "Professional experience",
    experiences: [
      {
        title: "Software Quality Manager",
        company: "Biesse",
        period: "Aug 2024 - Present",
        responsibilities: [
          "Innovation in software engineering processes, quality, automation and delivery",
          "Introduction and evaluation of AI-assisted and agentic software development methods",
          "Hands-on technical contribution through architecture and code review, prototyping, automation development, and LLM integration",
          "Governance of Azure DevOps, repositories, pipelines, and Software Configuration Management",
          "Coordination across development, testing, DevOps, Automation, and Service teams",
          "Onboarding, training, and development of technical resources in Italy and abroad",
        ],
      },
      {
        title: "Software Operations Manager",
        company: "Biesse",
        period: "Jan 2023 - Jul 2024",
        responsibilities: [
          "SDLC and Application Lifecycle Management, CI/CD, and SCM",
          "Software infrastructure, protection, and license-management initiatives",
          "Cloud infrastructure and technical relationships with suppliers and corporate functions",
        ],
      },
      {
        title: "Process and Test Manager",
        company: "Biesse",
        period: "Dec 2016 - Dec 2022",
        responsibilities: [
          "ALM-process and test-automation platform development",
          "Cloud integration and product-usage data collection",
          "Tooling for builds, distribution, repositories, and releases",
          "Technical coordination and internal/external relationship management",
        ],
      },
      {
        title: "Software Team Leader",
        company: "Biesse",
        period: "Mar 2012 - Nov 2016",
        responsibilities: [
          "Technical management of CAD/CAM software for glass and stone",
          "Post-processor and vertical-machining software development",
          "Software validation, QA, demonstrations, and technical presentations",
        ],
      },
      { title: "Software Developer", company: "Biesse", period: "2007 - Feb 2012", responsibilities: ["C++ development for industrial CAD/CAM, five-axis machining technology integration, CAM toolpaths, geometric algorithms and performance optimization"] },
    ],
  },
  it: {
    title: "Esperienza professionale",
    experiences: [
      {
        title: "Software Quality Manager",
        company: "Biesse",
        period: "Ago 2024 - Presente",
        responsibilities: [
          "Innovazione dei processi di ingegneria del software, qualità, automazione e delivery",
          "Introduzione e valutazione di strumenti e metodologie di sviluppo assistite da AI e agenti intelligenti",
          "Contributo tecnico operativo attraverso analisi di architetture e codice, prototipazione, sviluppo di automazioni e integrazione di modelli linguistici",
          "Governance di Azure DevOps, repository, pipeline e Software Configuration Management",
          "Coordinamento delle attività tra sviluppo, test, DevOps, Automation e Service",
          "Inserimento, formazione e crescita di risorse tecniche in Italia e all'estero",
        ],
      },
      {
        title: "Software Operations Manager",
        company: "Biesse",
        period: "Gen 2023 - Lug 2024",
        responsibilities: [
          "SDLC e Application Lifecycle Management, CI/CD e SCM",
          "Infrastruttura software, protezione e gestione delle licenze",
          "Infrastrutture cloud e relazioni tecniche con fornitori e funzioni aziendali",
        ],
      },
      {
        title: "Process and Test Manager",
        company: "Biesse",
        period: "Dic 2016 - Dic 2022",
        responsibilities: [
          "Sviluppo dei processi ALM e delle piattaforme di test automation",
          "Integrazione cloud e raccolta dati sull'utilizzo dei prodotti",
          "Strumenti per build, distribuzione, repository e release",
          "Coordinamento tecnico e gestione delle relazioni interne ed esterne",
        ],
      },
      {
        title: "Software Team Leader",
        company: "Biesse",
        period: "Mar 2012 - Nov 2016",
        responsibilities: [
          "Gestione tecnica del software CAD/CAM per vetro e pietra",
          "Sviluppo di post processor e software per lavorazioni verticali",
          "Validazione software, QA, dimostrazioni e presentazioni tecniche",
        ],
      },
      { title: "Software Developer", company: "Biesse", period: "2007 - Feb 2012", responsibilities: ["Sviluppo C++ in ambito CAD/CAM industriale, integrazione di tecnologie per lavorazioni a cinque assi, percorsi utensile, algoritmi geometrici e ottimizzazione delle prestazioni"] },
    ],
  },
};

export const Experience = () => {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <div className="space-y-12 experience">
      <h2 className="section-title font-bold mb-8">{t.title}</h2>
      <div className="space-y-12">
        {t.experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l border-muted experience-item transition-all duration-300 hover:translate-x-0.5"
          >
            <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-2" />
            <h3 className="text-xl font-semibold">{exp.title}</h3>
            <p className="text-muted-foreground mb-2">{exp.company}</p>
            <p className="text-sm text-muted-foreground mb-4">{exp.period}</p>
            <ul className="list-disc list-inside space-y-2">
              {exp.responsibilities.map((resp, idx) => (
                <li key={idx} className="text-muted-foreground">{resp}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
