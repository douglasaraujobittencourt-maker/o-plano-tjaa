import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChartBar, ChevronDown, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { incidenceMaps, type Tribunal, type Banca } from "@/lib/incidence-data";
import { tribunalGroups } from "@/lib/tribunal-catalog";
import { fgvGoMap, fgvGoSubjects, isFgvHistoryWithoutDirectSample } from "@/lib/tjgo-fgv-audit";
import { useTjgoAuditBank } from "@/lib/tjgo-audit-bank";

export const Route = createFileRoute("/_authenticated/app/incidence")({
  head: () => ({ meta: [{ title: "Mapa de Incidência — O Plano" }] }),
  component: IncidencePage,
});

const tribunals = [{ id: "tjgo", label: "TJ Goiás" }, { id: "tjdft", label: "TJDFT" }] as const;
const banks: Record<Tribunal, { id: Banca; label: string }[]> = {
  tjgo: [{ id: "verbena", label: "Instituto Verbena (UFG)" }, { id: "fgv", label: "FGV" }],
  tjdft: [],
};
const format = (value: number) => value.toLocaleString("pt-BR");
const formatPercent = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

import { portugueseAudit, administrationAudit, administrativeLawAudit, constitutionalLawAudit, complementaryLawAudit, goiasHistoryAudit, studyPriority, type DisplaySubject } from "@/lib/tjgo-verbena-audit";

// Ordenação exclusiva desta tela: pontos do edital, depois número de questões
// da prova e, por último, volume do levantamento. Não modifica a fonte compartilhada.
const subjectKey = (name: string) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^nocoes de /, "").replace(/\s*\(.*\)\s*$/, "").trim();
function rankSubjects(subjects: readonly DisplaySubject[], tribunal: Tribunal): DisplaySubject[] {
  const weight = (subject: DisplaySubject) => tribunal === "tjgo"
    ? tribunalGroups.find(group => subjectKey(group.name) === subjectKey(subject.name))
    : undefined;
  return [...subjects].sort((a, b) => {
    const wa = weight(a), wb = weight(b);
    return (wb?.points ?? -1) - (wa?.points ?? -1)
      || (wb?.questions ?? -1) - (wa?.questions ?? -1)
      || b.total - a.total;
  });
}

const showFocusList = (title: string) => title === "Subtópicos identificados" || title === "Subtópicos observados em normas análogas" || title === "Outras resoluções do CNJ — excluídas" || title === "Subtópicos observados em outras regiões";

function SubjectCard({ subject, approximate, number }: { subject: DisplaySubject; approximate: boolean; number: number }) {
  const prefix = approximate ? "≈ " : "";
  const noDirectSample = subject.audited === true && subject.total === 0;
  const uncomputed = isFgvHistoryWithoutDirectSample(subject);
  // Empates conservam a ordem do levantamento; os subtópicos não mudam de tema.
  const themes = [...subject.themes].sort((a, b) => b.percent - a.percent);
  let accumulated = 0;
  return (
    <Card className="min-w-0 overflow-hidden">
      <details className="group/subject">
        <summary className="grid grid-cols-[minmax(0,1fr)_auto] cursor-pointer list-none items-center gap-x-3 gap-y-3 sm:flex sm:gap-3 rounded-lg p-4 sm:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <span className="col-start-1 row-start-1 min-w-0 text-base font-bold leading-snug [overflow-wrap:break-word] sm:flex-1 sm:text-lg">{number}. {subject.name}</span>
          <span className="col-span-2 row-start-2 flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-lg border bg-muted/40 px-3 py-2 text-left sm:block sm:shrink-0 sm:text-right">
            <span className="block text-lg font-bold tabular-nums">{noDirectSample ? "—" : `${prefix}${format(subject.total)}`}</span>
            <span className="min-w-0 text-xs text-muted-foreground sm:block">{noDirectSample ? "Sem amostra direta" : subject.audited ? "questões distintas compatíveis" : "questões na matéria"}</span>
          </span>
          <ChevronDown className="col-start-2 row-start-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open/subject:rotate-180" aria-hidden="true" />
        </summary>
        <div className="space-y-4 border-t px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
          <p className="text-xs text-muted-foreground">{subject.compactNote ?? subject.note}</p>
          {(subject === portugueseAudit || subject === administrationAudit || subject === administrativeLawAudit || subject === constitutionalLawAudit || subject === complementaryLawAudit || subject === goiasHistoryAudit || fgvGoSubjects.some(item => item.subject === subject)) && subject.auditSummary && <details className="text-xs text-muted-foreground"><summary className="cursor-pointer font-medium">Notas da auditoria</summary><p className="mt-2">{subject.auditSummary}</p><p className="mt-2">{subject.note}</p></details>}
          <div className="space-y-2">
            {themes.map((theme, index) => {
              accumulated += theme.percent;
              const count = theme.questions ?? (approximate ? Math.round(subject.total * theme.percent / 100) : null);
              return (
                <details key={theme.title} className="group rounded-lg border bg-card">
                  <summary className="flex cursor-pointer list-none items-start gap-3 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg [&::-webkit-details-marker]:hidden">
                    <span className="mt-0.5 shrink-0 text-xs font-semibold text-muted-foreground tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                        <span className="text-sm font-semibold break-words">{theme.title}</span>
                        <span className="shrink-0 text-sm font-bold tabular-nums">{noDirectSample ? "—" : `${prefix}${formatPercent(theme.percent)}%`}</span>
                      </div>
                      {!noDirectSample && <div className="h-2 overflow-hidden rounded-full bg-muted" role="img" aria-label={`Incidência ${prefix}${formatPercent(theme.percent)}%`}>
                        <div className="h-full rounded-full bg-primary" style={{ width: `${theme.percent}%` }} />
                      </div>}
                      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground tabular-nums">
                        {!noDirectSample && count !== null && <span>{`${theme.questions == null ? "≈ " : prefix}${format(count)} ${subject.audited ? "distintas" : "questões"}`}{theme.rawOccurrences != null ? ` · ${format(theme.rawOccurrences)} ocorrências brutas` : ""}</span>}
                        {uncomputed ? <span className="rounded-full bg-muted px-2.5 py-1 font-semibold text-muted-foreground">Sem amostra direta</span> : noDirectSample ? <span>Sem amostra diretamente compatível</span> : <span>Acumulado: {prefix}{formatPercent(accumulated)}%</span>}
                        {!uncomputed && theme.priority && <span className="basis-full font-medium">{theme.priority === "Não observado" ? "Prioridade baixa · sem ocorrência principal na seleção" : `Prioridade ${studyPriority(theme.priority).toLowerCase()}${noDirectSample ? " · qualitativa" : ""}`}</span>}
                      </div>
                    </div>
                    <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="space-y-3 border-t px-4 py-3 sm:px-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Subtópicos</p>
                    {theme.subtopics.map((sub, subIndex) => (
                      <details key={sub.title} className="group/sub rounded-md border border-border/70 bg-muted/20">
                        <summary className="flex cursor-pointer list-none items-start gap-2 rounded-md p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                          <span className="shrink-0 text-xs font-semibold text-muted-foreground tabular-nums">{index+1}.{subIndex+1}</span>
                          <span className="min-w-0 flex-1 break-words text-sm font-semibold">{sub.title}</span>
                          <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open/sub:rotate-180" aria-hidden="true" />
                        </summary>
                        <div className="border-t border-border/60 px-3 pb-3 pt-2">
                          {showFocusList(sub.title) ? <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">{sub.description.split(" | ").map((line, idx) => <li key={idx}>{line}</li>)}</ul> : <p className="text-sm leading-relaxed text-muted-foreground">{sub.description}</p>}
                          {(sub.questions != null || sub.percent != null) && <p className="mt-1 text-xs text-muted-foreground">{sub.questions != null ? `${prefix}${sub.questions} questões` : ""}{sub.questions != null && sub.percent != null ? " · " : ""}{sub.percent != null ? `${prefix}${sub.percent}%` : ""}</p>}
                        </div>
                      </details>
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </details>
    </Card>
  );
}

function IncidencePage() {
  const [tribunal, setTribunal] = useState<Tribunal>("tjgo");
  const [bank, setBank] = useTjgoAuditBank();
  const available = banks[tribunal];
  const selected = available.find(item => item.id === bank) ?? available[0];
  const showFgvAudit = tribunal === "tjgo" && selected?.id === "fgv";
  const map = showFgvAudit ? fgvGoMap : selected ? incidenceMaps[tribunal]?.[selected.id] : undefined;
  const showPortugueseAudit = tribunal === "tjgo" && selected?.id === "verbena";
  const subjects = rankSubjects(showFgvAudit ? fgvGoSubjects.map(({ subject }) => subject) : (map?.subjects ?? []).map(s => {
    if (!showPortugueseAudit) return s;
    if (s.name === portugueseAudit.name) return portugueseAudit;
    if (s.name === administrationAudit.name) return administrationAudit;
    if (s.name === administrativeLawAudit.name) return administrativeLawAudit;
    if (s.name === constitutionalLawAudit.name) return constitutionalLawAudit;
    if (s.name === "Legislação Complementar (TJGO e Estado de Goiás)" || s.name === complementaryLawAudit.name) return complementaryLawAudit;
    if (s.name === goiasHistoryAudit.name) return goiasHistoryAudit;
    return s;
  }), tribunal);
  return (
    <section className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
      <header className="md:pr-16">
        <h1 className="text-2xl font-bold tracking-tight">Mapa de Incidência</h1>
        <p className="mt-1 text-sm text-muted-foreground">Matérias por pontuação no edital do TJGO (desempate por questões da prova e volume do levantamento); temas por incidência decrescente. Valores conforme a fonte indicada em cada levantamento.</p>
      </header>
      <Card className="space-y-4 p-4">
        <div role="group" aria-label="Selecionar tribunal" className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground">Tribunal</p>
          <div className="flex flex-wrap gap-2">
            {tribunals.map(t => <Button key={t.id} type="button" variant={tribunal === t.id ? "default" : "outline"} aria-pressed={tribunal === t.id} onClick={() => setTribunal(t.id)}>{t.label}</Button>)}
          </div>
        </div>
        {available.length > 0 && (
          <div role="group" aria-label="Selecionar banca" className="space-y-2 border-t pt-3">
            <p className="text-xs font-semibold text-muted-foreground">Banca organizadora</p>
            <div className="flex flex-wrap gap-2">
              {available.map(b => <Button key={b.id} type="button" variant={selected?.id === b.id ? "default" : "outline"} aria-pressed={selected?.id === b.id} onClick={() => setBank(b.id)}>{b.label}</Button>)}
            </div>
          </div>
        )}
      </Card>
      {map ? (
        <div key={`${tribunal}-${selected?.id}`} className="space-y-4">
          <Card className="space-y-3 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold">TJ Goiás · {selected?.label}</h2>
              <span className="text-xs text-muted-foreground">Edital 2021 · Apoio Judiciário e Administrativo</span>
            </div>
            <p className="text-sm text-muted-foreground">{showPortugueseAudit ? "Verbena · 40 arquivos (39 cadernos digitais distintos). Seis matérias reauditadas; gabaritos conferidos no recorte. Legislação Complementar e História e Geografia de Goiás têm representatividade limitada. Prioridades orientativas." : map.source}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="rounded-lg bg-muted/50 p-3"><p className="text-xl font-bold tabular-nums">{map.exams}</p><p className="text-xs text-muted-foreground">{showPortugueseAudit ? "arquivos de prova (39 distintos)" : "provas analisadas"}</p></div>
              <div className="rounded-lg bg-muted/50 p-3"><p className="text-xl font-bold tabular-nums">{subjects.length}</p><p className="text-xs text-muted-foreground">matérias mapeadas</p></div>
              <div className="col-span-2 rounded-lg bg-muted/50 p-3 sm:col-span-1"><p className="text-xl font-bold tabular-nums">{map.approximate ? "≈ " : ""}{format(subjects.reduce((sum,s) => sum+s.total,0))}</p><p className="text-xs text-muted-foreground">{showFgvAudit ? "soma das questões distintas por matéria" : showPortugueseAudit ? "soma de bases distintas (não comparável)" : "soma dos totais por matéria"}</p></div>
            </div>
          </Card>
          {subjects.map((subject,index) => <SubjectCard key={subject.name} subject={subject} approximate={map.approximate && !subject.audited} number={index+1} />)}
        </div>
      ) : (
        <Card className="flex flex-col items-center gap-3 p-8 text-center" aria-live="polite">
          {tribunal === "tjdft" ? <BookOpen className="h-8 w-8 text-muted-foreground" /> : <ChartBar className="h-8 w-8 text-muted-foreground" />}
          <h2 className="font-bold">{tribunal === "tjdft" ? "Mapa do TJDFT em preparação" : `Mapa da ${selected?.label} em preparação`}</h2>
          <p className="max-w-md text-sm text-muted-foreground">{tribunal === "tjdft" ? "As bancas e seus levantamentos serão adicionados posteriormente." : "Aguardando o levantamento de incidência desta banca. Nenhum dado foi estimado para preencher esta página."}</p>
        </Card>
      )}
    </section>
  );
}
