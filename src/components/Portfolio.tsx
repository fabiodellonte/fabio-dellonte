import { Brain, Server, Building2, Gamepad2, Lock, ArrowUpRight } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";

const projects = [
  { icon: Brain, title: "Personal Knowledge System", it: "Ecosistema personale di gestione della conoscenza basato su Obsidian, Git, automazione e intelligenza artificiale.", en: "A personal knowledge management ecosystem built around Obsidian, Git, automation and artificial intelligence.", tags: ["Knowledge Management", "AI", "Automation"], private: true, links: [] },
  { icon: Server, title: "Local AI Infrastructure", it: "Sperimentazione di modelli linguistici locali, gateway API e interfacce conversazionali.", en: "Experiments with local language models, API gateways and conversational interfaces.", tags: ["Ollama", "Docker", "LLM", "API"], private: true, links: [] },
  { icon: Building2, title: "Civic Tech", it: "Applicazioni finalizzate a migliorare la comunicazione tra cittadini e pubblica amministrazione.", en: "Applications aimed at improving communication between citizens and public administrations.", tags: ["Web Applications", "Workflow", "Civic Innovation"], private: false, links: [{ name: "Citizen Requests Hub", href: "https://github.com/fabiodellonte/citizen-requests-hub" }] },
  { icon: Gamepad2, title: "Interactive Applications", it: "Sperimentazioni nello sviluppo di giochi, interfacce web interattive e applicazioni tridimensionali.", en: "Experiments in game development, interactive web interfaces and three-dimensional applications.", tags: ["React", "TypeScript", "Three.js"], private: false, links: [{ name: "Chess 3D", href: "https://github.com/fabiodellonte/3dchess" }, { name: "Tic-Tac-Toe", href: "https://github.com/fabiodellonte/tris" }] },
];

export const Portfolio = () => {
  const { language } = useSettings();
  const it = language === "it";
  return <div className="space-y-6">
    <h2 className="section-title font-bold">{it ? "Laboratorio personale" : "Personal lab"}</h2>
    <p className="copy-refined">{it ? "Nel tempo libero mi piace sperimentare nuove tecnologie, realizzare prototipi e trasformare idee in applicazioni concrete. Questi progetti rappresentano il mio spazio di ricerca personale, dove posso esplorare strumenti, architetture e paradigmi di sviluppo in maniera indipendente." : "In my free time, I enjoy experimenting with technologies, building prototypes and turning ideas into real applications. These projects are my personal research space for independently exploring tools, architectures and development approaches."}</p>
    <div className="grid sm:grid-cols-2 gap-4">{projects.map(({ icon: Icon, ...project }) => <article key={project.title} className="editorial-card flex flex-col gap-3"><Icon className="editorial-icon" aria-hidden="true"/><h3 className="font-semibold text-lg">{project.title}</h3><p className="text-muted-foreground leading-relaxed flex-1">{project[language]}</p><div className="flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="skill-chip">{tag}</span>)}</div>{project.private ? <span className="text-sm text-muted-foreground flex items-center gap-2"><Lock className="w-4 h-4"/>{it ? "Progetto privato" : "Private project"}</span> : <div className="flex flex-wrap gap-4">{project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">{link.name}<ArrowUpRight className="w-4 h-4" aria-hidden="true"/></a>)}</div>}</article>)}</div>
  </div>;
};
