import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpenCheck, CheckCircle2, ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTjgoAuditBank } from "@/lib/tjgo-audit-bank";
import { fgvGoSubjects, findFgvTheme, isFgvHistoryWithoutDirectSample } from "@/lib/tjgo-fgv-audit";
import { BankExamSelector, useBankExam } from "@/components/bank-exam-provider";
import { getEditalCatalog } from "@/lib/edital-catalog";
import { filteredEditalGroups } from "@/lib/edital-view-filter";
import { cleanGoTitle } from "@/lib/tjgo-clean-syllabus";
import { auditedGoSubjects, studyPriority } from "@/lib/tjgo-verbena-audit";
import { auditedTopicIds, auditedTopicCompleted } from "@/lib/tjgo-audit-progress-links";
import { getEditalCompletedTopics } from "@/lib/edital-auto-progress";

export const Route = createFileRoute("/_authenticated/app/edital")({
  head: () => ({ meta: [{ title: "Edital Verticalizado — TJGO e TJDFT | O Plano" }] }),
  component: EditalPage,
});

type StudyPriority = ReturnType<typeof studyPriority>;
type Topic = { key: string; title: string; priority?: StudyPriority; focus?: string; focusList?: string[]; observed?: boolean; qualitative?: boolean; uncomputed?: boolean; completed: boolean };
type Discipline = { matter: number; name: string; topics: Topic[] };

const priorityStyle: Record<StudyPriority, string> = {
  Alta: "text-red-700 bg-red-500/10 dark:text-red-300",
  Média: "text-amber-700 bg-amber-500/10 dark:text-amber-300",
  Baixa: "text-emerald-700 bg-emerald-500/10 dark:text-emerald-300",
};

function TopicRow({ topic }: { topic: Topic }) {
  return (
    <details className="group/topic rounded-lg border bg-card">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg p-3 sm:p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 break-words text-sm font-medium leading-relaxed">
          {topic.title}
          {topic.qualitative && !topic.uncomputed && <span className="mt-1 block text-xs text-muted-foreground">Prioridade qualitativa · sem amostra direta</span>}
          {topic.completed && <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="size-4 shrink-0" aria-hidden="true" /> Concluído</span>}
        </span>
        {topic.uncomputed ? (
          <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">Sem amostra direta</span>
        ) : topic.priority ? (
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyle[topic.priority]}`}>Prioridade {topic.priority.toLowerCase()}</span>
        ) : <span className="shrink-0 text-xs text-muted-foreground">Sem auditoria</span>}
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open/topic:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-2 border-t px-4 py-3 sm:px-5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Subtópicos</h3>
        {topic.focusList?.length ? <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">{topic.focusList.map((line, idx) => <li key={idx}>{line}</li>)}</ul> : null}
        {topic.focus && <p className="text-sm leading-relaxed text-muted-foreground">{topic.focusList?.length ? "Foco de estudo: " : ""}{topic.focus}</p>}
        {!topic.focusList?.length && !topic.focus && <p className="text-sm text-muted-foreground">Ainda sem subtópicos auditados nesta banca.</p>}
        {topic.observed === false && !topic.qualitative && <p className="text-xs text-muted-foreground">Sem ocorrência principal na amostra.</p>}
      </div>
    </details>
  );
}

function DisciplineCard({ group }: { group: Discipline }) {
  return (
    <Card className="min-w-0 overflow-hidden">
      <details className="group/discipline">
        <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg p-4 sm:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <h2 className="min-w-0 flex-1 break-words text-base font-bold sm:text-lg">{group.name}</h2>
          <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-open/discipline:rotate-180" aria-hidden="true" />
        </summary>
        <div className="space-y-2 border-t p-3 sm:p-4">
          {group.topics.map(topic => <TopicRow key={topic.key} topic={topic} />)}
        </div>
      </details>
    </Card>
  );
}

function EditalPage() {
  const { bank } = useBankExam();
  const [auditBank, setAuditBank] = useTjgoAuditBank();
  const auditLabel = auditBank === "fgv" ? "FGV" : "Instituto Verbena";
  const { user } = Route.useRouteContext();
  const progress = useQuery({ queryKey: ["edital-auto-progresso", "conteudo", user.id], queryFn: getEditalCompletedTopics, refetchOnMount: "always", refetchOnWindowFocus: true, refetchInterval: 10000 });
  const completed = progress.data ?? {};
  const catalog = useQuery({ queryKey: ["edital-catalog"], queryFn: getEditalCatalog, enabled: bank !== "bb" });
  // No TJGO, os títulos e prioridades vêm diretamente das mesmas linhas do Mapa de Incidência.
  const groups: Discipline[] = bank === "caixa" ? [] : auditedGoSubjects.map(({ matter, subject, rows }) => ({
    matter,
    name: subject.name,
    topics: rows.map(([title, , , priority, , focus]) => {
      const fgvTheme = auditBank === "fgv" ? findFgvTheme(matter, title) : undefined;
      const selectedPriority = auditBank === "fgv" ? fgvTheme?.priority : priority;
      return {
        key: "tjgo:" + matter + ":" + title,
        title: fgvTheme?.title ?? title,
        priority: selectedPriority ? studyPriority(selectedPriority) : undefined,
        focus: auditBank === "verbena" ? focus : fgvTheme?.subtopics.find(sub => sub.title === "Foco de estudo")?.description,
        focusList: fgvTheme?.subtopics.find(sub => sub.title === "Subtópicos identificados")?.description.split(" | "),
        completed: auditedTopicCompleted(auditedTopicIds(matter, title), completed),
        observed: selectedPriority === "Não observado" || fgvTheme?.questions === 0 ? false : undefined,
        qualitative: auditBank === "fgv" && fgvGoSubjects.some(item => item.matter === matter && item.subject.audited && item.subject.total === 0),
        uncomputed: auditBank === "fgv" && isFgvHistoryWithoutDirectSample(fgvGoSubjects.find(item => item.matter === matter)?.subject),
      };
    }),
  }));

  // A visão conjunta mantém os assuntos exclusivos do TJDFT, sem atribuir-lhes
  // prioridades da Verbena/TJGO. Nenhuma gravação em progresso ou no catálogo.
  if (bank !== "bb" && catalog.data) {
    for (const group of filteredEditalGroups(catalog.data, "caixa")) {
      const matter = group.m.numero;
      const topics = group.all
        .filter(topic => bank === "caixa" || cleanGoTitle(matter, topic.id) === undefined)
        .map(topic => ({ key: "tjdft:" + matter + ":" + topic.id, title: topic.topico_central, completed: auditedTopicCompleted([topic.id], completed) }));
      if (!topics.length) continue;
      const existing = groups.find(item => item.matter === matter);
      if (existing) existing.topics.push(...topics);
      else groups.push({ matter, name: group.m.titulo_central, topics });
    }
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-5 px-4 py-6 pb-24 sm:px-6 md:pb-8">
      <header className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <BookOpenCheck className="size-6 text-primary" aria-hidden="true" /> Edital Verticalizado
        </h1>
        <p className="text-sm text-muted-foreground">{bank === "bb" ? `TJGO 2021 · ${auditLabel}` : bank === "caixa" ? "TJDFT 2022" : `TJGO 2021 · ${auditLabel} | TJDFT 2022`}</p>
      </header>
      <BankExamSelector />
      {bank !== "caixa" && <div className="space-y-2">
        <div role="group" aria-label="Banca de referência do TJGO" className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground">Banca TJGO</span>
          <Button type="button" size="sm" variant={auditBank === "verbena" ? "default" : "outline"} aria-pressed={auditBank === "verbena"} onClick={() => setAuditBank("verbena")}>Instituto Verbena</Button>
          <Button type="button" size="sm" variant={auditBank === "fgv" ? "default" : "outline"} aria-pressed={auditBank === "fgv"} onClick={() => setAuditBank("fgv")}>FGV</Button>
        </div>
        {auditBank === "fgv" && <p className="text-xs text-muted-foreground">{fgvGoSubjects.length} de {auditedGoSubjects.length} matérias mapeadas na FGV · {fgvGoSubjects.filter(item => item.subject.total === 0).length} sem amostra direta (prioridades qualitativas).</p>}
      </div>}
      {progress.isError && <p role="alert" className="text-xs text-destructive">Não foi possível sincronizar as conclusões do Bora Estudar.</p>}
      {bank !== "bb" && catalog.isPending && <p className="text-sm text-muted-foreground">Carregando assuntos do TJDFT...</p>}
      {bank !== "bb" && catalog.isError && <p role="alert" className="text-sm text-destructive">Não foi possível carregar o edital do TJDFT.</p>}
      <div key={bank} className="space-y-3">
        {groups.map(group => <DisciplineCard key={group.matter} group={group} />)}
      </div>
    </main>
  );
}
