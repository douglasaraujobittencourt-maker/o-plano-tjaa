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

const administrativeLawRows = JSON.parse(source.split("export const administrativeLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = ")[1].split(";\n\nconst administrativeLawReviewMeta")[0]);
const administrativeLawMeta = JSON.parse(source.split("const administrativeLawReviewMeta = ")[1].split(";\n\nexport const administrativeLawAudit:")[0]);
test("Verbena Direito Administrativo: reauditoria, anulações e vínculos", () => {
  assert.equal(administrativeLawRows.length,16);
  assert.equal(new Set(administrativeLawRows.map(r=>r[0])).size,16);
  assert.equal(administrativeLawRows.reduce((s,r)=>s+r[1],0),69);
  assert.equal(administrativeLawRows.reduce((s,r)=>s+r[2],0),126);
  assert.equal(new Set(administrativeLawRows.flatMap(r=>r[4]?r[4].split(" | "):[])).size,69);
  for(const [title,count,raw,priority,refs,focus] of administrativeLawRows) {
    assert.ok(links.includes(JSON.stringify(title)));
    assert.equal(refs?refs.split(" | ").length:0,count);
    assert.ok(raw>=count && focus.length>0);
    assert.ok(["Alta","Média","Baixa"].includes(priority));
    const m=administrativeLawMeta.find(x=>x.title===title);
    assert.equal(m.valid+m.annulled,count);
    assert.equal(m.gabaritos,count);
  }
  assert.deepEqual(["Alta","Média","Baixa"].map(p=>administrativeLawRows.filter(r=>r[3]===p).length),[11,3,2]);
  assert.equal(administrativeLawRows.filter(r=>r[3]==="Alta").reduce((s,r)=>s+r[1],0),64);
  assert.equal(administrativeLawMeta.reduce((s,m)=>s+m.valid,0),67);
  assert.equal(administrativeLawMeta.reduce((s,m)=>s+m.annulled,0),2);
  assert.equal(administrativeLawMeta.reduce((s,m)=>s+m.target,0),7);
  assert.equal(administrativeLawMeta.find(m=>m.title.startsWith("Lei nº 14.133")).annulled,2);
  assert.ok(administrativeLawRows.find(r=>r[0].startsWith("Lei nº 14.133"))[5].includes("P8 Q42 e P37 Q38"));
});

const constitutionalLawRows = JSON.parse(source.split("export const constitutionalLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = ")[1].split(";\n\nconst constitutionalLawReviewMeta")[0]);
const constitutionalLawMeta = JSON.parse(source.split("const constitutionalLawReviewMeta = ")[1].split(";\n\nexport const constitutionalLawAudit:")[0]);
test("Verbena Direito Constitucional: reauditoria, aderência ampla, anulações e vínculos", () => {
  assert.equal(constitutionalLawRows.length,13);
  assert.equal(new Set(constitutionalLawRows.map(r=>r[0])).size,13);
  assert.equal(constitutionalLawRows.reduce((s,r)=>s+r[1],0),56);
  assert.equal(constitutionalLawRows.reduce((s,r)=>s+r[2],0),71);
  assert.equal(new Set(constitutionalLawRows.flatMap(r=>r[4]?r[4].split(" | "):[])).size,56);
  for(const [title,count,raw,priority,refs,focus] of constitutionalLawRows) {
    assert.ok(links.includes(JSON.stringify(title)));
    assert.equal(refs?refs.split(" | ").length:0,count);
    assert.ok(raw>=count && focus.length>0);
    assert.ok(["Alta","Média","Baixa"].includes(priority));
    const m=constitutionalLawMeta.find(x=>x.title===title);
    assert.equal(m.valid+m.annulled,count);
    assert.equal(m.gabaritos,count);
  }
  assert.deepEqual(["Alta","Média","Baixa"].map(p=>constitutionalLawRows.filter(r=>r[3]===p).length),[7,5,1]);
  assert.equal(constitutionalLawRows.filter(r=>r[3]==="Alta").reduce((s,r)=>s+r[1],0),47);
  for(const [key,total] of [["valid",53],["annulled",3],["target",5],["broad",31],["partial",24]]) assert.equal(constitutionalLawMeta.reduce((s,m)=>s+m[key],0),total);
  assert.deepEqual(constitutionalLawMeta.flatMap(m=>m.annulledRefs).sort(),["14:32","36:35","37:31"]);
  assert.equal(constitutionalLawRows.find(r=>r[0]==="Poder constituinte.")[3],"Alta");
  assert.equal(constitutionalLawRows.find(r=>r[0]==="Princípios e garantias dos membros do poder judiciário.")[3],"Média");
  assert.equal(constitutionalLawRows.find(r=>r[0]==="Constituição Federal.")[1],0);
});

const complementaryLawRows = JSON.parse(source.split("export const complementaryLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = ")[1].split(";\n\nconst complementaryLawReviewMeta")[0]);
const complementaryLawMeta = JSON.parse(source.split("const complementaryLawReviewMeta = ")[1].split(";\n\nexport const complementaryLawAudit:")[0]);
test("Verbena Legislação Complementar: reauditoria, anulações e vínculos", () => {
  assert.equal(complementaryLawRows.length,5);
  assert.equal(new Set(complementaryLawRows.map(r=>r[0])).size,5);
  assert.equal(complementaryLawRows.reduce((s,r)=>s+r[1],0),11);
  assert.equal(complementaryLawRows.reduce((s,r)=>s+r[2],0),21);
  assert.equal(new Set(complementaryLawRows.flatMap(r=>r[4]?r[4].split(" | "):[])).size,11);
  for(const [title,count,raw,priority,refs,focus] of complementaryLawRows) {
    assert.ok(links.includes(JSON.stringify(title)));
    assert.equal(refs?refs.split(" | ").length:0,count);
    assert.ok(raw>=count && focus.length>0);
    const m=complementaryLawMeta.find(x=>x.title===title);
    assert.equal(m.valid+m.annulled,count);
    assert.equal(m.gabaritos,count);
    assert.equal(m.applications,count?1:0);
  }
  assert.deepEqual(["Alta","Média","Baixa"].map(p=>complementaryLawRows.filter(r=>r[3]===p).length),[3,1,1]);
  for(const [key,total] of [["valid",9],["annulled",2],["target",10]]) assert.equal(complementaryLawMeta.reduce((s,m)=>s+m[key],0),total);
  assert.deepEqual(complementaryLawMeta.flatMap(m=>m.annulledRefs).sort(),["36:24","36:25"]);
  assert.ok(complementaryLawRows.find(r=>r[0].startsWith("Resolução 325"))[5].includes("692/2026"));
  assert.ok(complementaryLawRows.find(r=>r[0].startsWith("Lei Estadual"))[5].includes("revogada"));
});


const goiasHistoryRows = JSON.parse(source.split("export const goiasHistoryAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = ")[1].split(";\n\nexport const goiasHistoryAudit:")[0]);
test("Verbena História e Geografia de Goiás: reauditoria e vínculos", () => {
  assert.equal(goiasHistoryRows.length,9);
  assert.equal(new Set(goiasHistoryRows.map(r=>r[0])).size,9);
  assert.equal(goiasHistoryRows.reduce((s,r)=>s+r[1],0),9);
  assert.equal(goiasHistoryRows.reduce((s,r)=>s+r[2],0),15);
  assert.deepEqual(goiasHistoryRows.map(r=>r[1]),[3,2,2,1,1,0,0,0,0]);
  assert.equal(new Set(goiasHistoryRows.flatMap(r=>r[4]?r[4].split(" | "):[])).size,9);
  for(const [title,count,raw,priority,refs,focus] of goiasHistoryRows) {
    assert.ok(links.includes(JSON.stringify(title)));
    assert.equal(refs?refs.split(" | ").length:0,count);
    assert.ok(raw>=count && focus.length>0);
  }
});
