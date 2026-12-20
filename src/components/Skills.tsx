import { BrainCircuit, GitBranch, ShieldCheck, Layers, Code, Server, Users } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";

const groups = [
  { icon: BrainCircuit, en: "Artificial Intelligence", it: "Intelligenza artificiale", skills: ["Agentic Development", "LLM Integration", "MCP", "AI Evals", "Harness Engineering", "OpenAI Codex", "OpenCode", "Ollama", "OpenRouter"] },
  { icon: GitBranch, en: "DevOps & ALM", it: "DevOps & ALM", skills: ["Azure DevOps", "Git", "GitHub", "TFVC", "Jenkins", "CI/CD", "SCM", "Build Automation", "Release Management", "Package Management"] },
  { icon: ShieldCheck, en: "Software Quality", it: "Qualità del software", skills: ["Test Automation", "Unit Testing", "Regression Testing", "Code Review", "Quality Gates", "Code Coverage", "Static Analysis", "Process Improvement"] },
  { icon: Layers, en: "Software Architecture", it: "Architetture software", skills: ["Distributed Systems", "REST API", "Plugin Architecture", "CAD/CAM", "Windows Services", "Software Installer", "Software Update", "Web Applications"] },
  { icon: Code, en: "Programming & Frameworks", it: "Programmazione e framework", skills: ["C#", ".NET", "C++", "TypeScript", "JavaScript", "PowerShell", "Python", "Node.js", "React", "SQL", "Qt"] },
  { icon: Server, en: "Infrastructure & Data", it: "Infrastrutture e dati", skills: ["Windows", "Linux", "Docker", "Elastic Stack", "Kibana", "PostgreSQL", "Redis", "Nginx", "Power BI"] },
  { icon: Users, en: "Technical Leadership", it: "Leadership tecnica", skills: ["Technical Governance", "Project Management", "Mentoring", "Change Management", "Technology Adoption", "Cross-team Collaboration", "International Teams"] },
];

export const Skills = () => {
  const { language } = useSettings();
  return <div className="space-y-6">
    <h2 className="section-title font-bold">{language === "it" ? "Competenze" : "Skills"}</h2>
    <div className="grid sm:grid-cols-2 gap-4">{groups.map(({ icon: Icon, skills, ...labels }, i) => <article key={labels.en} className={"editorial-card " + (i === groups.length - 1 ? "sm:col-span-2" : "")}>
      <div className="flex items-center gap-3 mb-4"><Icon className="editorial-icon shrink-0" aria-hidden="true"/><h3 className="font-semibold text-lg">{labels[language]}</h3></div>
      <div className="flex flex-wrap gap-2">{skills.map(skill => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
    </article>)}</div>
  </div>;
};
