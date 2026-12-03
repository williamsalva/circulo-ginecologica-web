import fs from "node:fs";
import path from "node:path";

export type Section = { id: string; heading: string; number?: string; body: string };

function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/**
 * Lee un artículo en markdown (copiado del sitio actual) y lo parte en secciones
 * por los separadores `---`. Cada sección arranca con su `##` (si lo tiene).
 * Lectura síncrona: Next la resuelve en el prerender (contenido estático).
 */
export function loadArticle(dir: "especialidades" | "endometriosis", slug: string) {
  const file = path.join(process.cwd(), "content", dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs
    .readFileSync(file, "utf8")
    .replace(/\r/g, "")
    .replace(/^# .*\n+/, ""); // el h1 lo pinta el hero

  const used = new Set<string>();
  const sections: Section[] = raw
    .split(/\n-{3,}\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk, i) => {
      const m = chunk.match(/^##\s+(.+)\n?/);
      let heading = m ? m[1].trim() : "";
      const body = m ? chunk.slice(m[0].length).trim() : chunk;
      let number: string | undefined;
      const n = heading.match(/^(\d+)\.\s+(.*)$/);
      if (n) {
        number = n[1];
        heading = n[2];
      }
      let id = slugify(heading) || `seccion-${i + 1}`;
      while (used.has(id)) id += "-b";
      used.add(id);
      return { id, heading, number, body };
    });

  // En el sitio actual la primera sección es la "1." aunque el markdown no lo diga.
  if (sections[0] && !sections[0].number && sections[1]?.number === "2") sections[0].number = "1";

  return { sections };
}
