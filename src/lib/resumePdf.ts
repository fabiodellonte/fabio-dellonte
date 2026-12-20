import jsPDF from "jspdf";

type Language = "it" | "en";
export const cleanMarkdown = (line: string) => line
  .replace(/\*\*([^*]+)\*\*/g, "$1")
  .replace(/\*([^*]+)\*/g, "$1")
  .replace(/<((?:https?:\/\/)[^>]+)>/g, "$1")
  .trim();

export function buildResumePdf(markdown: string, language: Language) {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();
  const margin = 16;
  const bottom = height - 19;
  const contentWidth = width - margin * 2;
  const navy: [number, number, number] = [31, 52, 75];
  let y = margin + 3;
  const nextPage = () => { pdf.addPage(); y = margin; };
  const ensure = (space: number) => { if (y + space > bottom) nextPage(); };

  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line === "---") continue;
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      if (level === 2 && /^(Education|Formazione)$/i.test(heading[2]) && pdf.getNumberOfPages() === 1 && y > height * .55) nextPage();
      ensure(level === 1 ? 22 : 16);
      if (level > 1) y += 3;
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...navy);
      pdf.setFontSize(level === 1 ? 23 : level === 2 ? 13 : 11);
      const lines = pdf.splitTextToSize(cleanMarkdown(heading[2]), contentWidth) as string[];
      for (const text of lines) {
        pdf.text(text, margin, y);
        y += level === 1 ? 9 : 5.2;
      }
      if (level === 1) {
        pdf.setFontSize(11);
        pdf.setFont("helvetica", "normal");
        pdf.text("Software Quality Manager | AI Software Engineering | DevOps", margin, y);
        y += 6;
      }
      if (level <= 2) {
        pdf.setDrawColor(194, 205, 217);
        pdf.setLineWidth(.3);
        pdf.line(margin, y - 2, width - margin, y - 2);
        y += 2;
      }
      continue;
    }
    const bullet = /^[-*]\s+/.test(line);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10.5);
    pdf.setTextColor(45, 54, 65);
    const lines = pdf.splitTextToSize(cleanMarkdown(bullet ? line.replace(/^[-*]\s+/, "") : line), contentWidth - (bullet ? 4 : 0)) as string[];
    if (lines.length * 5 < bottom - margin) ensure(lines.length * 5);
    lines.forEach((text, index) => {
      ensure(5);
      if (bullet && index === 0) pdf.text("•", margin, y);
      pdf.text(text, margin + (bullet ? 4 : 0), y);
      y += 5;
    });
    y += 1.1;
  }
  const pages = pdf.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.setDrawColor(194, 205, 217);
    pdf.line(margin, height - 14, width - margin, height - 14);
    pdf.text("Fabio Dell'Onte · " + (language === "it" ? "Curriculum vitae" : "Resume"), margin, height - 9);
    pdf.text(page + " / " + pages, width - margin, height - 9, { align: "right" });
  }
  pdf.setProperties({ title: "Fabio Dell'Onte - " + (language === "it" ? "Curriculum vitae" : "Resume"), author: "Fabio Dell'Onte" });
  return pdf;
}
