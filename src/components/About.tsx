import { useSettings } from "@/contexts/SettingsContext";

const translations = {
  it: {
    title: "Chi sono",
    paragraphs: [
      "Sono una persona curiosa, ottimista e concreta. Mi piace comprendere come funzionano le cose, metterle in discussione e cercare soluzioni migliori, anche quando richiedono di uscire dagli schemi consolidati.",
      "La tecnologia è da sempre una delle mie passioni. Nel corso della mia carriera sono passato dallo sviluppo software alla guida di team tecnici, occupandomi progressivamente di architetture, qualità, processi, infrastrutture e automazione.",
      "Pur ricoprendo un ruolo manageriale, continuo a lavorare direttamente con il codice, a progettare soluzioni e a sperimentare nuove tecnologie. Credo che mantenere un contatto concreto con i problemi tecnici sia fondamentale per prendere decisioni consapevoli.",
      "Nelle relazioni professionali attribuisco grande valore alla fiducia, alla trasparenza, alla responsabilità e alla crescita delle persone. Mi interessa non soltanto raggiungere un risultato, ma costruire le condizioni affinché quel risultato possa essere mantenuto e migliorato nel tempo.",
    ],
  },
  en: {
    title: "About me",
    paragraphs: [
      "I am a curious, optimistic and practical person. I enjoy understanding how things work, questioning assumptions and looking for better solutions, even when that means stepping outside established patterns.",
      "Technology has always been one of my passions. Throughout my career, I have moved from software development to technical team leadership, gradually taking on architecture, quality, processes, infrastructure and automation.",
      "Despite holding a management role, I continue to work directly with code, design solutions and experiment with new technologies. I believe staying close to real technical problems is essential to making informed decisions.",
      "In professional relationships, I value trust, transparency, responsibility and people's growth. I am interested not only in achieving results, but also in creating the conditions to sustain and improve them over time.",
    ],
  },
};

export const About = () => {
  const { language } = useSettings();
  const t = translations[language];
  return <div className="space-y-5 reading-column"><h2 className="section-title font-bold">{t.title}</h2>{t.paragraphs.map(p => <p key={p} className="copy-refined">{p}</p>)}</div>;
};
