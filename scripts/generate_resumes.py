"""Generate static, bilingual resume PDFs from public/resume Markdown.

Install reportlab (python -m pip install reportlab), then run from the repo:
python scripts/generate_resumes.py
The canonical Markdown and PDF files are mirrored into CVresource.
"""
from pathlib import Path
from html import escape
import re
import shutil
import hashlib
import json
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, PageBreak

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public" / "resume"
RESOURCE = ROOT / "CVresource"
NAVY = colors.HexColor("#20364D")
BODY = colors.HexColor("#263746")
MUTED = colors.HexColor("#53667A")
RULE = colors.HexColor("#CFD9E3")

def inline(text):
    text = text.replace("–", "-").replace("—", "-").replace("→", " > ").replace("‑", "-")
    text = escape(text)
    text = re.sub(r"&lt;(https?://[^&]+)&gt;", r'<link href="\1" color="#315E85">\1</link>', text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"\*([^*]+?)\*", r"<i>\1</i>", text)
    return text

def styles(short):
    size = 10.1 if short else 10.4
    return {
        "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=25, leading=29, textColor=NAVY, spaceAfter=6, keepWithNext=True),
        "subtitle": ParagraphStyle("subtitle", fontName="Helvetica", fontSize=10.4, leading=13, textColor=MUTED, spaceAfter=8, keepWithNext=True),
        "heading": ParagraphStyle("heading", fontName="Helvetica-Bold", fontSize=13.2, leading=16, spaceBefore=11, spaceAfter=4, textColor=NAVY, keepWithNext=True),
        "subheading": ParagraphStyle("subheading", fontName="Helvetica-Bold", fontSize=11.2, leading=14, spaceBefore=9, spaceAfter=4, textColor=NAVY, keepWithNext=True),
        "body": ParagraphStyle("body", fontName="Helvetica", fontSize=size, leading=size+3.1, textColor=BODY, spaceAfter=4, allowWidows=0, allowOrphans=0),
        "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=size, leading=size+3.1, leftIndent=11, firstLineIndent=-8, textColor=BODY, spaceAfter=3, allowWidows=0, allowOrphans=0),
        "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=9.4, leading=12, textColor=MUTED, spaceAfter=2, keepWithNext=True),
    }

def build(source, target, lang, short):
    st = styles(short)
    story = []
    first = True
    in_contact = True
    for raw in source.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line == "---":
            continue
        if line.startswith("# "):
            if first:
                story += [Paragraph(inline(line[2:]), st["name"]), Paragraph("Software Quality Manager | AI Software Engineering | DevOps", st["subtitle"]), HRFlowable(width="100%", thickness=.7, color=RULE, spaceAfter=7)]
                first = False
            else:
                story += [Paragraph(inline(line[2:]), st["heading"])]
        elif line.startswith("## "):
            in_contact = False
            if short and line[3:] in ["Formazione", "Education"]:
                story.append(PageBreak())
            rule = HRFlowable(width="100%", thickness=.5, color=RULE, spaceAfter=5)
            rule.keepWithNext = True
            story += [Paragraph(inline(line[3:]), st["heading"]), rule]
        elif line.startswith("### "):
            story.append(Paragraph(inline(line[4:]), st["subheading"]))
        elif in_contact:
            story.append(Paragraph(inline(line), st["contact"]))
        elif line.startswith("- "):
            story.append(Paragraph("• " + inline(line[2:]), st["bullet"]))
        else:
            story.append(Paragraph(inline(line), st["body"]))
    doc = SimpleDocTemplate(str(target), pagesize=A4, leftMargin=43, rightMargin=43, topMargin=36, bottomMargin=43, title="Fabio Dell'Onte - " + ("Curriculum vitae" if lang=="IT" else "Resume"), author="Fabio Dell'Onte", pageCompression=1)
    def footer(canvas, doc):
        w,h=A4
        canvas.saveState()
        canvas.setStrokeColor(RULE); canvas.line(43, 29, w-43, 29)
        canvas.setFont("Helvetica",8); canvas.setFillColor(MUTED)
        canvas.drawString(43,17,"Fabio Dell'Onte | " + ("Curriculum vitae" if lang=="IT" else "Resume") + " | 20.12.2026")
        canvas.drawRightString(w-43,17,str(doc.page))
        canvas.restoreState()
    doc.build(story,onFirstPage=footer,onLaterPages=footer)

def main():
    manifest = {}
    for lang in ("IT","EN"):
        for short in (False,True):
            suffix = "_Short" if short else ""
            stem = ("Fabio_DellOnte_CV_IT" if lang=="IT" else "Fabio_DellOnte_Resume_EN")+suffix
            source, target = PUBLIC/(stem+".md"), PUBLIC/(stem+".pdf")
            build(source,target,lang,short)
            shutil.copyfile(source,RESOURCE/("CV_Fabio_DellOnte_"+lang+suffix+".md"))
            shutil.copyfile(target,RESOURCE/("Fabio Dell'Onte_"+lang+suffix+".pdf"))
            manifest[lang.lower() + ("Short" if short else "Full")] = {"file": target.name, "sha256": hashlib.sha256(target.read_bytes()).hexdigest()}
            print(target.relative_to(ROOT))
    (ROOT/"src"/"lib"/"resumeDownloads.json").write_text(json.dumps(manifest, indent=2)+"\n", encoding="utf-8")
if __name__=="__main__":
    main()
