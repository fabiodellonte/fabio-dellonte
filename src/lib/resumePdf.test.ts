import { describe, expect, it } from "vitest";
import { buildResumePdf, cleanMarkdown } from "./resumePdf";
import itResume from "../../public/resume/Fabio_DellOnte_CV_IT_Short.md?raw";
import enResume from "../../public/resume/Fabio_DellOnte_Resume_EN_Short.md?raw";

describe("resume export", () => {
  it("removes markdown formatting while preserving text and links", () => {
    expect(cleanMarkdown("**Skills:** *Git* <https://github.com>")).toBe("Skills: Git https://github.com");
  });
  for (const [language, source] of [["it", itResume], ["en", enResume]] as const) {
    it("generates a valid " + language + " PDF from the actual resume", () => {
      const pdf = buildResumePdf(source, language);
      expect(pdf.getNumberOfPages()).toBeGreaterThan(0);
      expect(pdf.getNumberOfPages()).toBeLessThanOrEqual(4);
      expect(pdf.output().startsWith("%PDF-")).toBe(true);
      expect(source).toContain("OpenCode");
      expect(source).toContain("Software Quality Manager");
      expect(source).not.toContain("2023-Presente");
    });
  }
});
