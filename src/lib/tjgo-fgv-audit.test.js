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

const administration = JSON.parse(source.split("export const fgvAdministrationRows: readonly AdministrationRow[] = ")[1].split(";\n\nconst administrationTotal")[0]);

test("FGV Administração Pública: integridade da revisão visual e cobertura do edital", () => {
  const canon = verbena.slice(verbena.indexOf("export const administrationAuditRows"), verbena.indexOf("export const administrationAudit:"));
  assert.equal(administration.length, 19);
  assert.equal(new Set(administration.map(r => r[0])).size, 19);
  assert.equal(administration.reduce((s,r)=>s+r[1],0), 134);
  assert.equal(administration.reduce((s,r)=>s+r[2],0), 136);
  assert.equal(administration.reduce((s,r)=>s+r[8],0), 129);
  assert.equal(administration.reduce((s,r)=>s+r[11],0), 38);
  assert.equal(new Set(administration.flatMap(r=>r[6] ? r[6].split(" | ") : [])).size, 134);
  for (const [title, count, raw, priority, , focus, refs, contests, , studyFocus, rationale] of administration) {
    assert.ok(canon.includes(JSON.stringify(title)));
    assert.ok(links.includes(JSON.stringify(title)));
    assert.ok(raw >= count && studyFocus.length > 0 && rationale.length > 0);
    assert.equal(refs ? refs.split(" | ").length : 0, count);
    assert.equal(Boolean(focus), count > 0);
    const pct = 100 * count / 134;
    const base = pct >= 4 && contests >= 3 ? "Alta" : pct >= 1.5 && contests >= 2 ? "Média" : "Baixa";
    assert.equal(priority, rationale.startsWith("Ajuste qualitativo:") ? "Média" : base);
  }
  assert.deepEqual(["Alta", "Média", "Baixa"].map(p=>administration.filter(r=>r[3]===p).length), [8,9,2]);
  assert.equal(administration.filter(r=>r[3]==="Alta").reduce((s,r)=>s+r[1],0),121);
  assert.ok(source.includes("{ matter: 201, subject: fgvAdministrationAudit }"));
});

const administrativeLaw = JSON.parse(source.split("export const fgvAdministrativeLawRows: readonly AdministrativeLawRow[] = ")[1].split(";\n\nconst administrativeLawTotal")[0]);

test("FGV Direito Administrativo: integridade da revisão visual e cobertura do edital", () => {
  const canon = verbena.slice(verbena.indexOf("export const administrativeLawAuditRows"), verbena.indexOf("export const administrativeLawAudit:"));
  assert.equal(administrativeLaw.length, 16);
  assert.equal(new Set(administrativeLaw.map(r => r[0])).size, 16);
  assert.equal(administrativeLaw.reduce((s,r)=>s+r[1],0), 116);
  assert.equal(administrativeLaw.reduce((s,r)=>s+r[2],0), 119);
  assert.equal(administrativeLaw.reduce((s,r)=>s+r[8],0), 118);
  assert.equal(administrativeLaw.reduce((s,r)=>s+r[11],0), 41);
  assert.equal(new Set(administrativeLaw.flatMap(r=>r[6] ? r[6].split(" | ") : [])).size, 116);
  for (const [title, count, raw, priority, , focus, refs, contests, , studyFocus, rationale] of administrativeLaw) {
    assert.ok(canon.includes(JSON.stringify(title)));
    assert.ok(links.includes(JSON.stringify(title)));
    assert.ok(raw >= count && studyFocus.length > 0 && rationale.length > 0);
    assert.equal(refs ? refs.split(" | ").length : 0, count);
    assert.equal(Boolean(focus), count > 0);
    const pct = 100 * count / 116;
    const base = pct >= 4 && contests >= 3 ? "Alta" : pct >= 1.5 && contests >= 2 ? "Média" : "Baixa";
    assert.equal(priority, rationale.startsWith("Ajuste qualitativo:") ? "Média" : base);
  }
  assert.deepEqual(["Alta", "Média", "Baixa"].map(p=>administrativeLaw.filter(r=>r[3]===p).length), [7,8,1]);
  assert.equal(administrativeLaw.filter(r=>r[3]==="Alta").reduce((s,r)=>s+r[1],0),102);
  assert.ok(source.includes("{ matter: 203, subject: fgvAdministrativeLawAudit }"));
});

const constitutionalLaw = JSON.parse(source.split("export const fgvConstitutionalLawRows: readonly ConstitutionalLawRow[] = ")[1].split(";\n\nconst constitutionalLawTotal")[0]);

test("FGV Direito Constitucional: integridade, cobertura e aderência ampla separada", () => {
  const canon = verbena.slice(verbena.indexOf("export const constitutionalLawAuditRows"), verbena.indexOf("export const constitutionalLawAudit:"));
  assert.equal(constitutionalLaw.length, 13);
  assert.equal(new Set(constitutionalLaw.map(r => r[0])).size, 13);
  for (const [column, total] of [[1,124],[2,129],[8,42],[11,53],[13,16],[14,28]]) {
    assert.equal(constitutionalLaw.reduce((s,r)=>s+r[column],0),total);
  }
  assert.equal(new Set(constitutionalLaw.flatMap(r=>r[6] ? r[6].split(" | ") : [])).size,124);
  for (const [title, count, raw, priority, , focus, refs, contests, , studyFocus, rationale, broad, broadFocus] of constitutionalLaw) {
    assert.ok(canon.includes(JSON.stringify(title)));
    assert.ok(links.includes(JSON.stringify(title)));
    assert.ok(raw >= count && studyFocus.length > 0 && rationale.length > 0);
    assert.equal(refs ? refs.split(" | ").length : 0, count);
    assert.equal(Boolean(focus), count > 0);
    assert.equal(Boolean(broadFocus), broad > 0);
    const pct = 100 * count / 124;
    const base = pct >= 4 && contests >= 3 ? "Alta" : pct >= 1.5 && contests >= 2 ? "Média" : "Baixa";
    assert.equal(priority, rationale.startsWith("Ajuste qualitativo:") ? "Média" : base);
  }
  assert.deepEqual(["Alta", "Média", "Baixa"].map(p=>constitutionalLaw.filter(r=>r[3]===p).length), [7,4,2]);
  assert.equal(constitutionalLaw.filter(r=>r[3]==="Alta").reduce((s,r)=>s+r[1],0),117);
  assert.equal(constitutionalLaw.find(r=>r[0]==="Constituição Federal.")[1],0);
  assert.equal(constitutionalLaw.find(r=>r[0]==="Constituição Federal.")[11],53);
  assert.ok(source.includes("{ matter: 204, subject: fgvConstitutionalLawAudit }"));
});

const complementaryLaw = JSON.parse(source.split("export const fgvComplementaryLawRows: readonly ComplementaryLawRow[] = ")[1].split(";\n\nexport const fgvComplementaryLawAudit")[0]);
test("FGV Legislação Complementar: títulos oficiais, evidências indiretas e denominador zero", () => {
  const canon = verbena.slice(verbena.indexOf("export const complementaryLawAuditRows"), verbena.indexOf("export const complementaryLawAudit:"));
  assert.equal(complementaryLaw.length,5);
  assert.equal(new Set(complementaryLaw.map(r=>r[0])).size,5);
  assert.equal(complementaryLaw.reduce((s,r)=>s+r[2],0),75);
  assert.equal(complementaryLaw.reduce((s,r)=>s+r[3],0),66);
  assert.equal(complementaryLaw.filter(r=>!r[4].startsWith("Outras resoluções")).reduce((s,r)=>s+r[3],0),60);
  assert.equal(complementaryLaw.filter(r=>r[4].startsWith("Outras resoluções")).reduce((s,r)=>s+r[3],0),6);
  assert.equal(new Set(complementaryLaw.flatMap(r=>r[6]?r[6].split(" | "):[])).size,66);
  for(const [title, priority, raw, count, , focus, refs] of complementaryLaw){
    assert.ok(canon.includes(JSON.stringify(title)));
    assert.ok(links.includes(JSON.stringify(title)));
    assert.ok(raw>=count && focus.length>0);
    assert.equal(refs?refs.split(" | ").length:0,count);
    assert.ok(["Alta","Média","Baixa"].includes(priority));
  }
  assert.deepEqual(["Alta","Média","Baixa"].map(p=>complementaryLaw.filter(r=>r[1]===p).length),[3,1,1]);
  assert.ok(source.includes("{ matter: 205, subject: fgvComplementaryLawAudit }"));
  assert.ok(source.includes("title, priority, questions: 0, rawOccurrences: 0, percent: 0"));
});

const goiasHistory = JSON.parse(source.split("export const fgvGoiasHistoryRows: readonly GoiasHistoryRow[] = ")[1].split(";\n\nexport const fgvGoiasHistoryAudit")[0]);
test("FGV História e Geografia de Goiás: cobertura oficial e ausência de amostra direta", () => {
  const canon = verbena.slice(verbena.indexOf("export const goiasHistoryAuditRows"), verbena.indexOf("export const goiasHistoryAudit:"));
  assert.equal(goiasHistory.length,9);
  assert.equal(new Set(goiasHistory.map(r=>r[0])).size,9);
  assert.equal(goiasHistory.reduce((s,r)=>s+r[2],0),7);
  assert.equal(new Set(goiasHistory.flatMap(r=>r[3]?r[3].split(" | "):[])).size,7);
  for(const [title,priority,analogous,refs,focus,rationale,observedElsewhere] of goiasHistory){
    assert.ok(canon.includes(JSON.stringify(title)));
    assert.ok(links.includes(JSON.stringify(title)));
    assert.ok(focus.length>0 && rationale.length>0);
    assert.ok(["Alta","Média"].includes(priority));
    assert.equal(refs?refs.split(" | ").length:0,analogous);
    assert.equal(observedElsewhere?observedElsewhere.split(" | ").length:0,analogous);
  }
  assert.deepEqual(["Alta","Média","Baixa"].map(p=>goiasHistory.filter(r=>r[1]===p).length),[5,4,0]);
  assert.ok(source.includes("{ matter: 206, subject: fgvGoiasHistoryAudit }"));
  const block = source.slice(source.indexOf("export const fgvGoiasHistoryAudit:"),source.indexOf("// Adicionar novas matérias"));
  assert.ok(block.includes("total: 0"));
  assert.ok(block.includes("questions: 0, rawOccurrences: 0, percent: 0"));
});
test("FGV: seis matérias e 85 agrupamentos, com ausência de amostra explícita", () => {
  assert.equal(rows.length+administration.length+administrativeLaw.length+constitutionalLaw.length+complementaryLaw.length+goiasHistory.length,85);
  const registered = source.slice(source.indexOf("export const fgvGoSubjects:"),source.indexOf("export const fgvGoMap:"));
  assert.equal(new Set([...registered.matchAll(/matter: (\d+), subject:/g)].map(m=>m[1])).size,6);
});


test("FGV História e Geografia de Goiás: rótulo neutro nas duas abas, sem alterar as demais prioridades", () => {
  const edital = readFileSync(new URL("../routes/_authenticated/app.edital.tsx", import.meta.url), "utf8");
  const incidence = readFileSync(new URL("../routes/_authenticated/app.incidence.tsx", import.meta.url), "utf8");
  assert.ok(source.includes("return subject === fgvGoiasHistoryAudit && subject.audited === true && subject.total === 0;"));
  assert.ok(edital.includes('uncomputed: auditBank === "fgv" && isFgvHistoryWithoutDirectSample('));
  assert.ok(edital.includes("{topic.uncomputed ? ("));
  assert.ok(edital.includes("Sem amostra direta</span>"));
  assert.ok(incidence.includes("const uncomputed = isFgvHistoryWithoutDirectSample(subject);"));
  assert.ok(incidence.includes("{!uncomputed && theme.priority &&"));
  assert.ok(incidence.includes("Sem amostra direta</span>"));
});
