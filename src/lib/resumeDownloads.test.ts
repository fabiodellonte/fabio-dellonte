import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import downloads from "./resumeDownloads.json";

describe("static CV downloads", () => {
  for (const [key, entry] of Object.entries(downloads)) {
    it(key + ": has the generated PDF and synchronized Markdown and PDF mirrors", () => {
      const language = key.startsWith("it") ? "IT" : "EN";
      const suffix = key.endsWith("Short") ? "_Short" : "";
      const read = (path: string) => readFileSync(resolve(process.cwd(), path));
      const pdf = read("public/resume/" + entry.file);
      const markdown = read("public/resume/" + entry.file.replace(/\.pdf$/, ".md"));
      expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
      expect(createHash("sha256").update(pdf).digest("hex")).toBe(entry.sha256);
      expect(read("CVresource/Fabio Dell'Onte_" + language + suffix + ".pdf").equals(pdf)).toBe(true);
      expect(read("CVresource/CV_Fabio_DellOnte_" + language + suffix + ".md").equals(markdown)).toBe(true);
      expect(markdown.toString()).toContain("AI Software Factory");
      expect(markdown.toString()).toContain("OpenCode");
    });
  }
});
