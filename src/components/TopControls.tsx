import { Moon, Sun, FileDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useSettings } from "@/contexts/SettingsContext";
import { toast } from "sonner";

const translations = {
  en: { downloadCV: "Download Resume", lastUpdate: "Last update", error: "Unable to download the resume. Please try again.", theme: "Toggle light/dark theme" },
  it: { downloadCV: "Scarica CV", lastUpdate: "Ultimo aggiornamento", error: "Impossibile scaricare il CV. Riprova.", theme: "Cambia tema chiaro/scuro" },
};

export const TopControls = () => {
  const { language, theme, setTheme } = useSettings();
  const t = translations[language];
  const [downloading, setDownloading] = useState(false);
  const lastUpdate = language === "it" ? "20/12/2026" : "20 Dec 2026";

  const handleDownloadCV = async () => {
    setDownloading(true);
    try {
      const name = language === "en" ? "Fabio_DellOnte_Resume_EN_Short" : "Fabio_DellOnte_CV_IT_Short";
      const response = await fetch(import.meta.env.BASE_URL + "resume/" + name + ".md");
      if (!response.ok) throw new Error("Resume unavailable");
      const markdown = await response.text();
      if (!markdown.trimStart().startsWith("# Fabio")) throw new Error("Invalid resume source");
      const { buildResumePdf } = await import("@/lib/resumePdf");
      buildResumePdf(markdown, language).save(name + ".pdf");
    } catch {
      toast.error(t.error);
    } finally {
      setDownloading(false);
    }
  };

  return <div className="glass-topbar sticky top-0 flex justify-end items-center py-3 px-4 pl-16 gap-2 sm:gap-4 z-40">
    <span className="text-sm text-muted-foreground hidden md:inline-flex">{t.lastUpdate}: {lastUpdate}</span>
    <Button variant="outline" size="sm" className="flex items-center gap-2" disabled={downloading} onClick={handleDownloadCV} aria-label={t.downloadCV}>
      <FileDown className="h-4 w-4"/><span className="hidden md:inline-flex">{t.downloadCV}</span><span className="md:hidden">{language === "en" ? "Resume" : "CV"}</span>
    </Button>
    <LanguageSwitcher/>
    <Button variant="ghost" size="icon" aria-label={t.theme} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{theme === "light" ? <Moon className="h-5 w-5"/> : <Sun className="h-5 w-5"/>}</Button>
  </div>;
};
