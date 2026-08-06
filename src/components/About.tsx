import { motion } from "framer-motion";
import { useSettings } from "@/contexts/SettingsContext";

const translations = {
  en: {
    title: "About Me",
    paragraph1: "I am an optimistic and pragmatic person who believes that quality also depends on people, trust, and responsibility. Truth, transparency, and integrity are central to how I work.",
    paragraph2: "I have more than 18 years of experience in software development and technical leadership. I remain hands-on, reviewing architectures and code, prototyping solutions, developing automation, and helping teams adopt new processes and tools.",
  },
  it: {
    title: "Chi Sono",
    paragraph1: "Sono una persona ottimista e concreta, convinta che la qualità dipenda anche dalle persone, dalla fiducia e dalla responsabilità. Verità, trasparenza e integrità sono centrali nel mio modo di lavorare.",
    paragraph2: "Ho oltre 18 anni di esperienza nello sviluppo software e nella leadership tecnica. Rimango operativo, analizzando architetture e codice, prototipando soluzioni, sviluppando automazioni e accompagnando i team nell'adozione di nuovi processi e strumenti.",
  },
};

export const About = () => {
  const { language } = useSettings();
  const t = translations[language];
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="space-y-6">
      <h2 className="section-title font-bold mb-6">{t.title}</h2>
      <p className="copy-refined">{t.paragraph1}</p>
      <p className="copy-refined">{t.paragraph2}</p>
    </motion.div>
  );
};
