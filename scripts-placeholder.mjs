import fs from "node:fs";

const lines = [
  ["F2", "YOUR NAME"],
  ["F1", "Creative Developer & Technologist"],
  ["", ""],
  ["F1", "This is a placeholder resume file, ready to be replaced."],
  ["F1", "Drop your real CV at public/resume/resume.pdf and every"],
  ["F1", "download button in the site will use it automatically."],
  ["", ""],
  ["F2", "Contact"],
  ["F1", "hello@yourname.dev"],
  ["F1", "Your City - open to remote"],
  ["", ""],
  ["F2", "Focus"],
  ["F1", "Frontend engineering, design systems, interactive 3D on the web."],
  ["", ""],
  ["F2", "Toolbox"],
  ["F1", "TypeScript, React, Next.js, Tailwind CSS, Three.js, React Three Fiber,"],
  ["F1", "GSAP, Framer Motion, Node.js, Express, MongoDB, Figma, Git."],
  ["", ""],
  ["F2", "Note"],
  ["F1", "No employment history, dates or achievements are claimed here."],
];

const escape = (text) =>
  text.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");

let stream = "BT\n";
let y = 780;
for (const [font, text] of lines) {
  if (!text) {
    y -= 14;
    continue;
  }
  const fontRef = font === "F2" ? "F2" : "F1";
  const size = font === "F2" ? 15 : 10.5;
  stream += `/${fontRef} ${size} Tf\n1 0 0 1 60 ${y} Tm\n(${escape(text)}) Tj\n`;
  y -= font === "F2" ? 23 : 16;
}
stream += "ET";

const objects = [];
objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
objects[3] =
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>";
objects[4] = `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`;
objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
objects[6] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let i = 1; i <= 6; i += 1) {
  offsets[i] = Buffer.byteLength(pdf, "latin1");
  pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
}
const startxref = Buffer.byteLength(pdf, "latin1");
pdf += "xref\n0 7\n0000000000 65535 f \n";
for (let i = 1; i <= 6; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF`;

fs.writeFileSync("public/resume/resume.pdf", Buffer.from(pdf, "latin1"));
console.log("resume bytes:", fs.statSync("public/resume/resume.pdf").size);
