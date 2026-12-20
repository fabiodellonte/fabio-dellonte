import { Moon, Sun, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useSettings } from "@/contexts/SettingsContext";
import downloads from "@/lib/resumeDownloads.json";

const translations = {
  en: { downloadCV: "Download Resume", lastUpdate: "Last update", theme: "Toggle light/dark theme" },
  it: { downloadCV: "Scarica CV", lastUpdate: "Ultimo aggiornamento", theme: "Cambia tema chiaro/scuro" },
};

export const TopControls = () => {
  const { language, theme, setTheme } = useSettings();
  const t = translations[language];
  const lastUpdate = language === "it" ? "20/12/2026" : "20 Dec 2026";
  const resume = language === "it" ? downloads.itShort : downloads.enShort;
  const href = import.meta.env.BASE_URL + "resume/" + resume.file + "?v=" + resume.sha256.slice(0, 12);
  const filename = resume.file.replace(/\.pdf$/, "_2026-12-20.pdf");

  return <div className="glass-topbar sticky top-0 flex justify-end items-center py-3 px-4 pl-16 gap-2 sm:gap-4 z-40">
    <span className="text-sm text-muted-foreground hidden md:inline-flex">{t.lastUpdate}: {lastUpdate}</span>
    <Button asChild variant="outline" size="sm" className="flex items-center gap-2">
      <a href={href} download={filename} aria-label={t.downloadCV}>
        <FileDown className="h-4 w-4"/><span className="hidden md:inline-flex">{t.downloadCV}</span><span className="md:hidden">{language === "en" ? "Resume" : "CV"}</span>
      </a>
    </Button>
    <LanguageSwitcher/>
    <Button variant="ghost" size="icon" aria-label={t.theme} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{theme === "light" ? <Moon className="h-5 w-5"/> : <Sun className="h-5 w-5"/>}</Button>
  </div>;
};
