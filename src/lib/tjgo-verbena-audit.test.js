import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const source = readFileSync(new URL("./tjgo-verbena-audit.ts", import.meta.url), "utf8");
const links = readFileSync(new URL("./tjgo-audit-progress-links.ts", import.meta.url), "utf8");
const rows = JSON.parse(source.split("export const portugueseAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = ")[1].split(";\n\nconst portugueseReviewMeta")[0]);
test("Verbena Português: reauditoria, totais e vínculos", () => {
  assert.equal(rows.length,23);
  assert.equal(new Set(rows.map(r=>r[0])).size,23);
  assert.equal(rows.reduce((s,r)=>s+r[1],0),59);
  assert.equal(rows.reduce((s,r)=>s+r[2],0),343);
  assert.equal(new Set(rows.flatMap(r=>r[4]?r[4].split(" | "):[])).size,59);
  for(const [title,count,raw,priority,refs,focus] of rows) {
    assert.ok(links.includes(JSON.stringify(title)));
    assert.equal(refs?refs.split(" | ").length:0,count);
    assert.ok(raw>=count && focus.length>0);
    assert.ok(["Alta","Média","Baixa","Não observado"].includes(priority));
  }
  assert.deepEqual(["Alta","Média","Baixa","Não observado"].map(p=>rows.filter(r=>r[3]===p).length),[7,5,4,7]);
  assert.equal(rows.filter(r=>r[3]==="Alta").reduce((s,r)=>s+r[1],0),45);
  assert.equal(rows.find(r=>r[0].startsWith("Mecanismos de produção"))[1],5);
  assert.equal(rows.find(r=>r[0].startsWith("Organização do texto:"))[1],4);
});

const administrationRows = JSON.parse(source.split("export const administrationAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = ")[1].split(";\n\nconst administrationReviewMeta")[0]);
test("Verbena Administração Pública: reauditoria e vínculos", () => {
  assert.equal(administrationRows.length,19);
  assert.equal(new Set(administrationRows.map(r=>r[0])).size,19);
  assert.equal(administrationRows.reduce((s,r)=>s+r[1],0),79);
  assert.equal(administrationRows.reduce((s,r)=>s+r[2],0),116);
  assert.equal(new Set(administrationRows.flatMap(r=>r[4]?r[4].split(" | "):[])).size,79);
  for(const [title,count,raw,priority,refs,focus] of administrationRows) {
    assert.ok(links.includes(JSON.stringify(title)));
    assert.equal(refs?refs.split(" | ").length:0,count);
    assert.ok(raw>=count && focus.length>0);
    assert.ok(["Alta","Média","Baixa"].includes(priority));
  }
  assert.deepEqual(["Alta","Média","Baixa"].map(p=>administrationRows.filter(r=>r[3]===p).length),[11,7,1]);
  assert.equal(administrationRows.filter(r=>r[3]==="Alta").reduce((s,r)=>s+r[1],0),55);
  assert.deepEqual(administrationRows.find(r=>r[0].startsWith("17. Gestão")).slice(1,4),[15,15,"Média"]);
  assert.deepEqual(administrationRows.find(r=>r[0]==="Controles na administração pública.").slice(1,4),[8,9,"Alta"]);
});
