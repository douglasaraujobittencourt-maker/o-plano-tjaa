import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Teste de integridade do registro de auditoria e dos vínculos existentes.
const source = readFileSync(new URL("./tjgo-fgv-audit.ts", import.meta.url), "utf8");
const verbena = readFileSync(new URL("./tjgo-verbena-audit.ts", import.meta.url), "utf8");
const links = readFileSync(new URL("./tjgo-audit-progress-links.ts", import.meta.url), "utf8");
const rows = JSON.parse(source.split("export const fgvPortugueseRows: readonly FgvRow[] = ")[1].split(";\n\nconst portugueseTotal")[0]);

test("Reauditoria FGV: totais, referências, títulos e prioridades", () => {
  assert.equal(rows.length, 23);
  assert.equal(new Set(rows.map(r => r[0])).size, 23);
  assert.equal(rows.reduce((s,r)=>s+r[1],0), 295);
  assert.equal(rows.reduce((s,r)=>s+r[2],0), 335);
  assert.equal(new Set(rows.flatMap(r=>r[6].split(" | "))).size,295);
  for (const [title, count, raw, priority, , focus, refs, contests] of rows) {
    const canonicalTitle = title.startsWith("Variação entre modalidades") ? "5.1. "+title : title;
    assert.ok(verbena.includes(JSON.stringify(canonicalTitle)));
    assert.ok(links.includes(JSON.stringify(canonicalTitle)));
    assert.ok(raw >= count && focus.length > 0);
    assert.equal(refs.split(" | ").length, count);
    const pct = 100 * count / 295;
    assert.equal(priority, pct >= 4 && contests >= 5 ? "Alta" : pct >= 1.5 && contests >= 3 ? "Média" : "Baixa");
  }
});
