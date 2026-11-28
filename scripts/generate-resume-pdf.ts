/**
 * Generates the downloadable ATS resume PDF from `data/resume.ts`.
 *
 * Run with:  bun run resume:pdf
 *
 * Why hand-built PDF instead of a rendering library:
 * - No extra dependency for one document.
 * - Text is real, selectable and machine-readable (no image of a resume).
 * - Single column, standard headings and no tables, so an ATS parser reads it
 *   in the same order a human does.
 *
 * The content comes from the same data that renders /resume, so the page and
 * the PDF cannot drift apart.
 */

import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { resume } from "../data/resume";

/* ------------------------------------------------------------------ layout */

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 52;
const CONTENT_W = PAGE_W - MARGIN * 2;

/** Helvetica advance widths (1/1000 em) for printable ASCII. */
const WIDTHS: Record<string, number> = {
  " ": 278, "!": 278, '"': 355, "#": 556, $: 556, "%": 889, "&": 667,
  "'": 191, "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333,
  ".": 278, "/": 278, ":": 278, ";": 278, "<": 584, "=": 584, ">": 584,
  "?": 556, "@": 1015, "[": 278, "\\": 278, "]": 278, "^": 469, _: 556,
  "`": 333, "{": 334, "|": 260, "}": 334, "~": 584,
  A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278,
  J: 500, K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722,
  S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
  a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222,
  j: 222, k: 500, l: 222, m: 833, n: 556, o: 556, p: 556, q: 556, r: 333,
  s: 500, t: 278, u: 556, v: 500, w: 722, x: 500, y: 500, z: 500,
};

function charWidth(char: string, size: number, bold: boolean): number {
  const base = WIDTHS[char] ?? (char >= "0" && char <= "9" ? 556 : 556);
  return (base / 1000) * size * (bold ? 1.06 : 1);
}

function textWidth(text: string, size: number, bold: boolean): number {
  let total = 0;
  for (const char of text) total += charWidth(char, size, bold);
  return total;
}

/** ASCII-safe copy: ATS parsers and base-14 fonts are happiest with it. */
function toAscii(input: string): string {
  return input
    .replace(/[—–]/g, "-")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/·/g, "|")
    .replace(/×/g, "x")
    .replace(/[^\x20-\x7E]/g, "");
}

function wrap(input: string, size: number, bold: boolean, maxWidth: number): string[] {
  const text = toAscii(input).replace(/\s+/g, " ").trim();
  if (!text) return [""];
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (textWidth(next, size, bold) <= maxWidth) {
      current = next;
      continue;
    }
    if (current) lines.push(current);
    current = word;
    // A single word longer than the line: hard-break it rather than overflow.
    while (textWidth(current, size, bold) > maxWidth) {
      let cut = current.length - 1;
      while (cut > 1 && textWidth(current.slice(0, cut), size, bold) > maxWidth) cut -= 1;
      lines.push(current.slice(0, cut));
      current = current.slice(cut);
    }
  }
  if (current) lines.push(current);
  return lines;
}

function escapePdf(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

/* ------------------------------------------------------------------ builder */

type PageContent = string[];

class ResumePdf {
  private pages: PageContent[] = [];
  private ops: PageContent = [];
  private y = PAGE_H - MARGIN;

  constructor() {
    this.pages.push(this.ops);
  }

  private newPage() {
    this.ops = [];
    this.pages.push(this.ops);
    this.y = PAGE_H - MARGIN;
  }

  private ensure(height: number) {
    if (this.y - height < MARGIN) this.newPage();
  }

  private draw(input: string, size: number, bold: boolean, x: number, y: number) {
    // Every string goes through toAscii here: base-14 fonts + WinAnsi only, so
    // an en dash or a curly quote can never become a control byte.
    const text = toAscii(input);
    if (!text) return;
    const font = bold ? "F2" : "F1";
    this.ops.push(
      `BT /${font} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdf(text)}) Tj ET`,
    );
  }

  /** Paragraph flow with wrapping; returns the new baseline. */
  paragraph(input: string, size = 10, bold = false, indent = 0, leading = 13.2) {
    const lines = wrap(input, size, bold, CONTENT_W - indent);
    for (const line of lines) {
      this.ensure(leading);
      this.y -= leading;
      this.draw(line, size, bold, MARGIN + indent, this.y);
    }
  }

  /** Paragraph plus a right-aligned date/status on its first line. */
  row(left: string, right: string, size = 10, bold = true) {
    const leading = 13.2;
    this.ensure(leading);
    this.y -= leading;
    const safeRight = toAscii(right);
    const rightWidth = textWidth(safeRight, 8.6, false);
    const leftWidth = CONTENT_W - rightWidth - 14;
    const lines = wrap(left, size, bold, leftWidth);
    this.draw(lines[0] ?? "", size, bold, MARGIN, this.y);
    if (safeRight) {
      this.draw(safeRight, 8.6, false, PAGE_W - MARGIN - rightWidth, this.y);
    }
    for (const line of lines.slice(1)) {
      this.ensure(leading);
      this.y -= leading;
      this.draw(line, size, bold, MARGIN, this.y);
    }
  }

  heading(text: string) {
    this.space(9);
    this.ensure(20);
    const upper = toAscii(text).toUpperCase();
    this.y -= 11;
    this.draw(upper, 8.6, true, MARGIN, this.y);
    this.rule();
    this.space(3);
  }

  bullet(text: string) {
    const size = 9.6;
    const indent = 10;
    const lines = wrap(text, size, false, CONTENT_W - indent);
    lines.forEach((line, index) => {
      this.ensure(12.6);
      this.y -= 12.6;
      if (index === 0) this.draw("-", size, false, MARGIN, this.y);
      this.draw(line, size, false, MARGIN + indent, this.y);
    });
  }

  rule() {
    this.ops.push(
      `0.6 w 0.72 G ${MARGIN} ${this.y.toFixed(2)} m ${(PAGE_W - MARGIN).toFixed(2)} ${this.y.toFixed(2)} l S`,
    );
  }

  space(height: number) {
    this.y -= height;
  }

  get pageCount(): number {
    return this.pages.length;
  }

  build(): string {
    const objects: string[] = [];
    const pageCount = this.pages.length;
    const pageIds = this.pages.map((_, index) => 4 + index * 2);
    const contentIds = pageIds.map((id) => id + 1);

    objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objects[2] = `<< /Type /Pages /Count ${pageCount} /Kids [${pageIds
      .map((id) => `${id} 0 R`)
      .join(" ")}] >>`;
    objects[3] =
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
    objects.push(""); // reserved for font (index 3 handled below)

    // Object 3 is the regular font; add the bold font as a separate object.
    const boldFontId = 4 + pageCount * 2;
    objects[3] =
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
    objects[boldFontId] =
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";

    this.pages.forEach((ops, index) => {
      const pageId = pageIds[index];
      const contentId = contentIds[index];
      const stream = ops.join("\n");
      objects[pageId] =
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
        `/Resources << /Font << /F1 3 0 R /F2 ${boldFontId} 0 R >> >> ` +
        `/Contents ${contentId} 0 R >>`;
      objects[contentId] = `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`;
    });

    let pdf = "%PDF-1.4\n";
    const offsets: number[] = [];
    for (let id = 1; id < objects.length; id += 1) {
      if (!objects[id]) continue;
      offsets[id] = Buffer.byteLength(pdf, "latin1");
      pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
    }

    const xrefStart = Buffer.byteLength(pdf, "latin1");
    const maxId = objects.length;
    pdf += `xref\n0 ${maxId}\n0000000000 65535 f \n`;
    for (let id = 1; id < maxId; id += 1) {
      pdf += `${String(offsets[id] ?? 0).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${maxId} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

    return pdf;
  }
}

/* ------------------------------------------------------------------ content */

function buildResume(): { pdf: string; pages: number } {
  const doc = new ResumePdf();
  const { identity } = resume;

  // Header
  doc.space(-4);
  doc.paragraph(identity.fullName, 19, true, 0, 22);
  doc.paragraph(identity.title, 10.6, false, 0, 14);
  doc.paragraph(
    [identity.location, identity.phone, identity.email].join("  |  "),
    8.8,
  );
  doc.paragraph(
    [
      `linkedin.com/in/${identity.linkedinHandle}`,
      `github.com/${identity.githubHandle}`,
      `x.com/${identity.xHandle}`,
    ].join("  |  "),
    8.8,
  );
  doc.space(4);

  doc.heading("Professional Summary");
  doc.paragraph(resume.summary, 9.6);

  doc.heading("Technical Skills");
  for (const group of resume.skillGroups) {
    if (group.items.length === 0) continue;
    doc.paragraph(`${group.label}: ${group.items.join(", ")}`, 9.6);
  }

  doc.heading("Projects");
  for (const project of resume.projects) {
    doc.row(`${project.name} - ${project.status}`, "", 10.2, true);
    doc.paragraph(project.summary, 9.6);
    if (project.tech.length > 0) {
      doc.paragraph(`Technologies: ${project.tech.join(", ")}`, 8.9);
    }
    doc.space(3);
  }

  doc.heading("Education");
  for (const entry of resume.education) {
    doc.row(entry.qualification, entry.period, 10, true);
    doc.paragraph(
      `${entry.institution}${entry.detail ? ` - ${entry.detail}` : ""}`,
      9.4,
    );
    doc.space(2);
  }

  doc.heading("Training");
  for (const entry of resume.training) {
    doc.row(entry.programme, entry.period, 10, true);
    doc.paragraph(
      `${entry.provider} - ${entry.status}. ${entry.certificate}.`,
      9.4,
    );
    doc.space(2);
  }

  doc.heading("Experience");
  for (const entry of resume.experience) {
    doc.row(`${entry.role} (${entry.context}, ${entry.period})`, "", 9.8, true);
    doc.paragraph(entry.detail, 9.4);
  }

  doc.heading("Languages");
  doc.paragraph(
    resume.languages.map((language) => `${language.name} - ${language.level}`).join(" | "),
    9.4,
  );

  return { pdf: doc.build(), pages: doc.pageCount };
}

/* --------------------------------------------------------------- verify text */

function extractText(pdf: string): string {
  const chunks: string[] = [];
  const streams = pdf.split("stream\n").slice(1);
  for (const stream of streams) {
    const body = stream.split("\nendstream")[0];
    const matches = body.matchAll(/\(((?:\\.|[^\\()])*)\)\s*Tj/g);
    for (const match of matches) {
      chunks.push(
        match[1].replace(/\\([\\()])/g, "$1").replace(/\\\\/g, "\\"),
      );
    }
  }
  return chunks.join("\n");
}

/* --------------------------------------------------------------------- main */

const outPath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "resume",
  resume.resumeFileName,
);

const { pdf, pages } = buildResume();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, Buffer.from(pdf, "latin1"));

const written = readFileSync(outPath, "latin1");
const text = extractText(written);
const required = [
  resume.identity.fullName,
  "PROFESSIONAL SUMMARY",
  "TECHNICAL SKILLS",
  "PROJECTS",
  "EDUCATION",
  "TRAINING",
  "LANGUAGES",
  "83%",
  "Saylani",
  "Spice & Grill",
];
const missing = required.filter((needle) => !text.includes(needle));

console.log(
  JSON.stringify(
    {
      path: outPath.replace(process.cwd(), "."),
      bytes: Buffer.byteLength(written, "latin1"),
      pages,
      selectableCharacters: text.length,
      extractedLines: text.split("\n").length,
      missing,
      pdfHeader: written.slice(0, 8),
      eof: written.trimEnd().endsWith("%%EOF"),
    },
    null,
    2,
  ),
);

if (missing.length > 0) {
  console.error("Missing expected resume text:", missing);
  process.exit(1);
}
