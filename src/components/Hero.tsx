import { motion, useReducedMotion } from "framer-motion";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Phone, Mail, Home, Github, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { TypeAnimation } from "react-type-animation";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const translations = {
  en: {
    description: "I work in software engineering, quality, automation and technological innovation. Since 2007, I have combined technical and managerial experience with a search for better ways to design, build and deliver software, with a particular interest in AI and the evolution of development processes.",
    roles: ["Software Quality Manager", 3000, "AI Software Engineering", 3000, "DevOps & ALM", 3000, "Software Architecture", 3000, "Technical Leadership", 3000, "Software Process Innovation", 3000],
    location: "Pesaro, Marche, Italy",
  },
  it: {
    description: "Mi occupo di ingegneria del software, qualità, automazione e innovazione tecnologica. Dal 2007 unisco esperienza tecnica e manageriale alla ricerca di nuovi modi per progettare, sviluppare e distribuire software, con particolare interesse per l'intelligenza artificiale e l'evoluzione dei processi di sviluppo.",
    roles: ["Software Quality Manager", 3000, "AI Software Engineering", 3000, "DevOps & ALM", 3000, "Software Architecture", 3000, "Technical Leadership", 3000, "Software Process Innovation", 3000],
    location: "Pesaro, Marche, Italia",
  },
};

export const Hero = () => {
  const { language } = useSettings();
  const t = translations[language];
  const reducedMotion = useReducedMotion();
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex flex-col items-center gap-6 relative pt-12 md:pt-10">
      <div className="avatar-frame">
        <Avatar className="w-44 h-44 md:w-52 md:h-52 border-[3px] border-background avatar-glow">
          <AvatarImage src="/fabio-dellonte/lovable-uploads/ef193632-5cc4-4552-965d-e1dd36c1d830.png" alt="Fabio Dell'Onte" />
          <AvatarFallback>FD</AvatarFallback>
        </Avatar>
      </div>
      <div className="text-center">
        <h1 className="display-name font-bold mb-2">Fabio Dell'Onte</h1>
        <h2 className="text-xl md:text-2xl text-blue-700 dark:text-blue-300 mb-4 min-h-[3.5rem] md:min-h-[2.25rem] flex items-center justify-center">
          {reducedMotion ? "Software Quality Manager" : <TypeAnimation sequence={t.roles} wrapper="span" speed={50} repeat={Infinity} className="font-semibold" />}
        </h2>
        <p className="copy-refined max-w-2xl">{t.description}</p>
      </div>
      <TooltipProvider delayDuration={120}>
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <Tooltip><TooltipTrigger asChild><a href="tel:+393297488632" aria-label="Phone" className="icon-pill icon-unified text-blue-500"><Phone className="icon-unified-svg" /></a></TooltipTrigger><TooltipContent className="tooltip-premium">+39 329 748 8632</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><a href="mailto:fabiodellonte@gmail.com" aria-label="Email" className="icon-pill icon-unified text-red-500"><Mail className="icon-unified-svg" /></a></TooltipTrigger><TooltipContent className="tooltip-premium">fabiodellonte@gmail.com</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><a href="https://www.google.com/maps/place/Pesaro,+Province+of+Pesaro+and+Urbino,+Italy" target="_blank" rel="noopener noreferrer" aria-label="Location" className="icon-pill icon-unified text-green-500"><Home className="icon-unified-svg" /></a></TooltipTrigger><TooltipContent className="tooltip-premium">{t.location}</TooltipContent></Tooltip>
        </div>
      </TooltipProvider>
      <div className="social-row flex flex-nowrap justify-center gap-2 mt-2 overflow-x-auto px-1">
        <a href="https://www.linkedin.com/in/fabiodellonte/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-pill icon-unified text-blue-600"><Linkedin className="icon-unified-svg" /></a>
        <a href="https://github.com/fabiodellonte" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-pill icon-unified text-purple-500"><Github className="icon-unified-svg" /></a>
        <a href="https://x.com/FabioDellOnte" target="_blank" rel="noopener noreferrer" aria-label="X" className="icon-pill icon-unified text-blue-400"><Twitter className="icon-unified-svg" /></a>
        <a href="https://m.facebook.com/fdellonte/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="icon-pill icon-unified text-blue-600"><Facebook className="icon-unified-svg" /></a>
        <a href="https://www.instagram.com/fabiodellonte/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="icon-pill icon-unified text-pink-500"><Instagram className="icon-unified-svg" /></a>
      </div>
    </motion.div>
  );
};
