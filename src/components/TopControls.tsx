import { Moon, Sun, FileDown, Settings, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { useSettings } from "@/contexts/SettingsContext";
import jsPDF from "jspdf";

const translations = {
  en: {
    downloadCV: "Download Resume",
    lastUpdate: "Last update",
    settings: "Settings",
    settingsDescription: "Customize language and appearance preferences.",
    appearance: "Appearance",
    language: "Language",
    darkMode: "Dark mode",
    lightMode: "Light mode",
  },
  it: {
    downloadCV: "Scarica CV",
    lastUpdate: "Ultimo aggiornamento",
    settings: "Impostazioni",
    settingsDescription: "Personalizza lingua e aspetto dell'interfaccia.",
    appearance: "Aspetto",
    language: "Lingua",
    darkMode: "Modalità scura",
    lightMode: "Modalità chiara",
  },
};

export const TopControls = () => {
  const { language, setLanguage, theme, setTheme } = useSettings();
  const t = translations[language];
  const lastUpdate = "12/02/2026";

  const normalizeMarkdownLine = (line: string) => {
    const trimmed = line.trim();
    if (!trimmed) return "";

    if (trimmed.startsWith("### ")) return `• ${trimmed.replace(/^###\s+/, "")}`;
    if (trimmed.startsWith("## ")) return trimmed.replace(/^##\s+/, "").toUpperCase();
    if (trimmed.startsWith("# ")) return trimmed.replace(/^#\s+/, "").toUpperCase();
    if (/^[-*]\s+/.test(trimmed)) return `• ${trimmed.replace(/^[-*]\s+/, "")}`;

    return trimmed;
  };

  const handleDownloadCV = async () => {
    const sourceName =
      language === "en"
        ? "Fabio_DellOnte_Resume_EN.md"
        : "Fabio_DellOnte_CV_IT.md";

    const outputName =
      language === "en"
        ? "Fabio_DellOnte_Resume_EN.pdf"
        : "Fabio_DellOnte_CV_IT.pdf";

    const href = `/fabio-dellonte/resume/${sourceName}`;
    const response = await fetch(href);
    const markdown = await response.text();

    const pdf = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 14;
    const maxWidth = pageWidth - margin * 2;
    let y = margin;

    const addLine = (text: string, opts?: { bold?: boolean; size?: number; spacing?: number }) => {
      const bold = opts?.bold ?? false;
      const size = opts?.size ?? 10;
      const spacing = opts?.spacing ?? 4.8;

      if (!text) {
        y += spacing * 0.5;
        return;
      }

      pdf.setFont("helvetica", bold ? "bold" : "normal");
      pdf.setFontSize(size);
      const lines = pdf.splitTextToSize(text, maxWidth);

      lines.forEach((line: string) => {
        if (y > pageHeight - margin) {
          pdf.addPage();
          y = margin;
        }
        pdf.text(line, margin, y);
        y += spacing;
      });
    };

    markdown
      .split(/\r?\n/)
      .map(normalizeMarkdownLine)
      .forEach((line) => {
        const isSection = /^[A-Z\s]+$/.test(line) && line.length < 55;
        addLine(line, {
          bold: isSection,
          size: isSection ? 12 : 10,
          spacing: isSection ? 5.6 : 4.8,
        });
      });

    pdf.save(outputName);
  };

  return (
    <div className="glass-topbar fixed top-0 right-0 left-0 flex justify-end items-center p-4 gap-4 z-40 relative">
      <span className="text-sm text-muted-foreground hidden md:inline-flex">
        {t.lastUpdate}: {lastUpdate}
      </span>
      <Button
        variant="outline"
        size="sm"
        className="flex items-center gap-2 resume-cta"
        onClick={handleDownloadCV}
      >
        <FileDown className="h-4 w-4" />
        <span className="hidden md:inline-flex">{t.downloadCV}</span>
        <span className="md:hidden">{language === "en" ? "Resume" : "CV"}</span>
      </Button>

      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open settings"
            className="border border-white/25 bg-slate-900/80 text-white hover:bg-slate-800 hover:text-white"
          >
            <Settings className="h-5 w-5" strokeWidth={2.2} />
          </Button>
        </DialogTrigger>
        <DialogContent className="border-white/15 bg-slate-950/95 text-white shadow-2xl backdrop-blur-xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">{t.settings}</DialogTitle>
            <DialogDescription className="text-slate-300">{t.settingsDescription}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="rounded-xl border border-white/15 bg-slate-900/70 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-100">
                <Moon className="h-4 w-4" strokeWidth={2.2} />
                {t.appearance}
              </div>
              <Button
                variant="outline"
                className="w-full justify-between border-white/20 bg-slate-950/80 text-white hover:bg-slate-800"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                <span>{theme === "light" ? t.lightMode : t.darkMode}</span>
                {theme === "light" ? <Moon className="h-4 w-4" strokeWidth={2.2} /> : <Sun className="h-4 w-4" strokeWidth={2.2} />}
              </Button>
            </div>

            <div className="rounded-xl border border-white/15 bg-slate-900/70 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-100">
                <Languages className="h-4 w-4" strokeWidth={2.2} />
                {t.language}
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/15 bg-slate-950/70 px-3 py-2">
                <span className="text-sm text-slate-200">IT / EN</span>
                <Switch
                  id="language-switch"
                  checked={language === "it"}
                  onCheckedChange={(checked) => {
                    setLanguage(checked ? "it" : "en");
                  }}
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
