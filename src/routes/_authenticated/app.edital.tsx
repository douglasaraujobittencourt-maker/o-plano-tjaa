import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpenCheck, CheckCircle2, ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { fgvGoSubjects, findFgvTheme, isFgvHistoryWithoutDirectSample } from "@/lib/tjgo-fgv-audit";
import { BankExamSelector, useBankExam } from "@/components/bank-exam-provider";
import { getEditalCatalog } from "@/lib/edital-catalog";
import { filteredEditalGroups } from "@/lib/edital-view-filter";
import { cleanGoTitle } from "@/lib/tjgo-clean-syllabus";
import { auditedGoSubjects, studyPriority, type DisplayTheme } from "@/lib/tjgo-verbena-audit";
import { auditedTopicIds, auditedTopicCompleted } from "@/lib/tjgo-audit-progress-links";
import { getEditalCompletedTopics } from "@/lib/edital-auto-progress";

export const Route = createFileRoute("/_authenticated/app/edital")({
  head: () => ({ meta: [{ title: "Edital Verticalizado — TJGO e TJDFT | O Plano" }] }),
  component: EditalPage,
});

type StudyPriority = ReturnType<typeof studyPriority>;
type BankEvidence = {
  label: string;
  theme?: DisplayTheme;
  qualitative?: boolean;
  uncomputed?: boolean;
  fallbackFocus?: string;
};
type Topic = { key: string; title: string; banks?: BankEvidence[]; completed: boolean };
type Discipline = { matter: number; name: string; topics: Topic[] };

const priorityStyle: Record<StudyPriority, string> = {
  Alta: "text-red-700 bg-red-500/10 dark:text-red-300",
  Média: "text-amber-700 bg-amber-500/10 dark:text-amber-300",
  Baixa: "text-emerald-700 bg-emerald-500/10 dark:text-emerald-300",
};
const neutralStyle = "bg-muted text-muted-foreground";

function PriorityTag({ evidence }: { evidence: BankEvidence }) {
  const priority = evidence.theme?.priority;
  const computed = !evidence.uncomputed && priority;
  const label = evidence.uncomputed ? "Sem amostra direta" : !priority ? "Sem auditoria" : priority === "Não observado" ? "Baixa · não observado" : priority + (evidence.qualitative ? " · qualitativa" : "");
  return <span className={`inline-flex max-w-full flex-wrap items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold ${computed ? priorityStyle[studyPriority(priority)] : neutralStyle}`}>{evidence.label}: {label}</span>;
}

function BankSubtopics({ evidence }: { evidence: BankEvidence }) {
  const { theme, label, qualitative, uncomputed, fallbackFocus } = evidence;
  const observed = theme?.subtopics.find(sub => sub.title === "Subtópicos identificados")?.description;
  const focus = theme?.subtopics.find(sub => sub.title === "Foco de estudo")?.description ?? fallbackFocus;
  const indirect = theme?.subtopics.filter(sub => /análog|outras regiões|evidência indireta/i.test(sub.title)) ?? [];
  const rationale = theme?.subtopics.find(sub => sub.title === "Critério de prioridade")?.description;
  return (
    <details className="group/bank rounded-md border bg-muted/20">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 text-sm font-semibold">Subtópicos — {label}</span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open/bank:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-3 border-t p-3 text-sm leading-relaxed text-muted-foreground">
        {!theme && <p>Sem levantamento disponível para este assunto.</p>}
        {theme && (uncomputed || qualitative) && <p className="font-medium">Sem amostra diretamente compatível. Orientação qualitativa, não frequência comprovada.</p>}
        {theme && !uncomputed && !qualitative && theme.questions != null && <p className="text-xs font-medium">{theme.questions} questões distintas · {theme.percent.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}% na matéria{theme.questions === 0 ? " · sem ocorrência principal" : ""}</p>}
        {observed && !uncomputed && !qualitative ? <div className="space-y-1"><h4 className="text-xs font-semibold text-foreground">Subtópicos identificados nas questões</h4><ul className="list-disc space-y-1 pl-5">{observed.split(" | ").filter(Boolean).map((line, idx) => <li key={idx}>{line}</li>)}</ul></div> : theme && !uncomputed && !qualitative && <p className="text-xs">Não há lista separada de subtópicos observados neste registro; consulte o foco de estudo abaixo.</p>}
        {focus && <div className="space-y-1"><h4 className="text-xs font-semibold text-foreground">Foco de estudo (orientativo)</h4><p>{focus}</p></div>}
        {indirect.map(sub => <div key={sub.title} className="space-y-1"><h4 className="text-xs font-semibold text-foreground">{sub.title} — não contabilizado como cobrança direta</h4><ul className="list-disc space-y-1 pl-5">{sub.description.split(" | ").filter(Boolean).map((line, idx) => <li key={idx}>{line}</li>)}</ul></div>)}
        {rationale && <p className="text-xs">{rationale}</p>}
      </div>
    </details>
  );
}

function TopicRow({ topic }: { topic: Topic }) {
  return (
    <details className="group/topic rounded-lg border bg-card">
      <summary className="flex cursor-pointer list-none items-start gap-3 rounded-lg p-3 sm:p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1 space-y-2">
          <p className="break-words text-sm font-medium leading-relaxed">{topic.title}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            {topic.banks?.map(evidence => <PriorityTag key={evidence.label} evidence={evidence} />)}
            {!topic.banks?.length && <span className="text-xs text-muted-foreground">Sem auditoria para este edital</span>}
          </div>
          {topic.completed && <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="size-4 shrink-0" aria-hidden="true" /> Concluído</span>}
        </div>
        <ChevronDown className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-open/topic:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-2 border-t px-3 py-3 sm:px-5">
        {topic.banks?.map(evidence => <BankSubtopics key={evidence.label} evidence={evidence} />)}
        {!topic.banks?.length && <p className="text-sm text-muted-foreground">Ainda sem subtópicos auditados para este edital.</p>}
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
  const { user } = Route.useRouteContext();
  const progress = useQuery({ queryKey: ["edital-auto-progresso", "conteudo", user.id], queryFn: getEditalCompletedTopics, refetchOnMount: "always", refetchOnWindowFocus: true, refetchInterval: 10000 });
  const completed = progress.data ?? {};
  const catalog = useQuery({ queryKey: ["edital-catalog"], queryFn: getEditalCatalog, enabled: bank !== "bb" });
  // No TJGO, os títulos e prioridades vêm diretamente das mesmas linhas do Mapa de Incidência.
  const groups: Discipline[] = bank === "caixa" ? [] : auditedGoSubjects.map(({ matter, subject, rows }) => ({
    matter,
    name: subject.name,
    topics: rows.map(([title, , , , , focus]) => {
      const verbenaTheme = subject.themes.find(theme => theme.title === title);
      const fgvSubject = fgvGoSubjects.find(item => item.matter === matter)?.subject;
      const fgvTheme = findFgvTheme(matter, title);
      return {
        key: "tjgo:" + matter + ":" + title,
        title,
        banks: [
          { label: "Verbena", theme: verbenaTheme, fallbackFocus: focus },
          { label: "FGV", theme: fgvTheme, qualitative: fgvSubject?.audited === true && fgvSubject.total === 0, uncomputed: isFgvHistoryWithoutDirectSample(fgvSubject) },
        ],
        completed: auditedTopicCompleted(auditedTopicIds(matter, title), completed),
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
        <p className="text-sm text-muted-foreground">{bank === "bb" ? "TJGO 2021 · Instituto Verbena e FGV" : bank === "caixa" ? "TJDFT 2022" : "TJGO 2021 · Instituto Verbena e FGV | TJDFT 2022"}</p>
      </header>
      <BankExamSelector />
      {bank !== "caixa" && <p className="text-xs leading-relaxed text-muted-foreground">Compare as duas bancas em cada assunto: alta, média ou baixa prioridade de estudo conforme o Mapa de Incidência. Prioridades qualitativas e ausência de amostra são sinalizadas; não representam previsão de cobrança.</p>}
      {progress.isError && <p role="alert" className="text-xs text-destructive">Não foi possível sincronizar as conclusões do Bora Estudar.</p>}
      {bank !== "bb" && catalog.isPending && <p className="text-sm text-muted-foreground">Carregando assuntos do TJDFT...</p>}
      {bank !== "bb" && catalog.isError && <p role="alert" className="text-sm text-destructive">Não foi possível carregar o edital do TJDFT.</p>}
      <div key={bank} className="space-y-3">
        {groups.map(group => <DisciplineCard key={group.matter} group={group} />)}
      </div>
    </main>
  );
}
