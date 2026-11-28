import {createFileRoute} from "@tanstack/react-router";
import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import {BookOpenCheck} from "lucide-react";
import {EditalTracker,type TrackerRow} from "@/components/edital-tracker";
import {toast} from "sonner";
import {getSubjects,markEditalTopicsStudied} from "@/lib/planner-api";
import {topicsForSubject,subjectDefinition} from "@/lib/tribunal-subject-source";
import {getGoStudyDetail} from "@/lib/tjgo-study-details";
import {isGoHighIncidence} from "@/lib/tjgo-high-incidence";
import {BankExamSelector,useBankExam} from "@/components/bank-exam-provider";
import {getEditalCatalog} from "@/lib/edital-catalog";
import {filteredEditalGroups} from "@/lib/edital-view-filter";
import {cleanGoNames,groupCleanSyllabus} from "@/lib/tjgo-clean-syllabus";
import {getEtapasAutomaticasEdital,etapaDoAssunto} from "@/lib/edital-auto-progress";
export const Route=createFileRoute("/_authenticated/app/edital")({head:()=>({meta:[{title:"Edital Verticalizado — TJGO e TJDFT | O Plano"}]}),component:EditalPage});

function EditalPage(){
 const {bank}=useBankExam();
 const {user}=Route.useRouteContext();
 const qc=useQueryClient();
 const action=useMutation({
  mutationFn:async({matter,ids}:{matter:number;ids:number[]})=>{
   const subjects=await getSubjects();
   const targets=ids.map(id=>{
    const candidates=subjects.flatMap(s=>topicsForSubject(s,"bnb").filter(t=>t.id===id).map(t=>({subject:s,topic:t})));
    const target=candidates.find(x=>subjectDefinition(x.subject)?.number===matter)??candidates[0];
    if(!target)throw new Error("Assunto sem cadastro ativo no planner.");
    return target;
   });
   for(const {subject,topic} of targets){
    await markEditalTopicsStudied(subject.id,[topic.id]);
   }
  },onSuccess:async()=>{await qc.invalidateQueries();toast.success("Assunto concluído.");},onError:async(e)=>{await qc.invalidateQueries();toast.error(e instanceof Error?e.message:"Não foi possível atualizar o progresso.");}
 });
 const catalog=useQuery({queryKey:["edital-catalog"],queryFn:getEditalCatalog,staleTime:0,refetchInterval:5000});
 const progress=useQuery({queryKey:["edital-auto-progresso"],queryFn:getEtapasAutomaticasEdital,refetchInterval:10000,refetchOnWindowFocus:true});
 const groups=(catalog.data?filteredEditalGroups(catalog.data,bank):[])
 .filter(g=>bank!=="bb"||cleanGoNames[g.m.numero]!==undefined)
 .map(g=>{
  const name=bank!=="caixa"?(cleanGoNames[g.m.numero]??g.m.titulo_central):g.m.titulo_central;
  const topics=groupCleanSyllabus(g.m.numero,g.all,bank!=="caixa",true)
   .flatMap(a=>{const detail=bank!=="caixa"&&a.official?getGoStudyDetail(g.m.numero,a.id):undefined;const row={...a,viewKey:String(a.id),detail,displayTitle:detail?.title??a.displayTitle};if(g.m.numero!==203||a.id!==20312||!a.official||bank==="caixa")return [row];const competence=getGoStudyDetail(203,"20312:competencia");return [row,{...row,viewKey:"20312:competencia",detail:competence,displayTitle:competence?.title??"Competência administrativa"}];})
   ;
  return {...g,m:{...g.m,titulo_central:name},topics};
 }).filter(g=>g.topics.length>0);
 const rows:TrackerRow[]=groups.flatMap(({m,topics})=>topics.map(a=>{
  const stages=a.ids.map(id=>etapaDoAssunto(progress.data??{},id));const distinct=[...new Set(stages)];
  return {...a,matter:m.numero,matterName:m.titulo_central,high:isGoHighIncidence(m.numero,a,bank),officialComplete:stages.every(s=>s==="Concluído"),officialStatus:progress.isError?"Indisponível":distinct.length===1?distinct[0]:distinct.map(stage=>stages.filter(s=>s===stage).length+" "+stage).join(" · ")};
 }));
 return <main className="mx-auto w-full max-w-[1600px] space-y-5 px-4 py-5 pb-24 sm:px-6 md:pb-8">
  <header><h1 className="flex items-center gap-2 text-2xl font-bold"><BookOpenCheck className="text-primary"/> Edital Verticalizado</h1>
  <p className="text-sm text-muted-foreground">{bank==="bb"?"TJGO 2021 · Analista Judiciário – Área de Apoio Judiciário e Administrativo":bank==="caixa"?"TJDFT 2022 · Técnico Judiciário – Área Administrativa":"TJGO 2021 · Analista Judiciário – Área de Apoio Judiciário e Administrativo | TJDFT 2022 · Técnico Judiciário – Área Administrativa"}</p></header>
  <BankExamSelector/>
  {catalog.isPending&&<p>Carregando edital...</p>}{catalog.isError&&<p role="alert">Erro ao carregar o catálogo.</p>}
  {progress.isError&&<p role="alert" className="text-destructive text-sm">Não foi possível carregar o progresso. {String(progress.error)}</p>}
  <EditalTracker key={user.id} userId={user.id} rows={rows} bank={bank} loading={catalog.isPending} progressUnavailable={progress.isPending||progress.isError} busy={action.isPending} onComplete={r=>action.mutate({matter:r.matter,ids:r.ids})}/>
 </main>;
}
