// Tracker local complementar ao progresso oficial do planner. Sem escrita no Supabase.
export const trackerStages=["teoria","resumo","questoes","revisao"] as const;
export type TrackerStage=typeof trackerStages[number];
export const trackerPriorities=["Alta","Média","Baixa","Não classificada"] as const;
export type TrackerPriority=typeof trackerPriorities[number];
export type TrackerEntry={checks?:Partial<Record<TrackerStage,boolean>>;accuracy?:number;notes?:string;priority?:TrackerPriority;practical?:string};
export type TrackerState=Record<string,TrackerEntry>;
export const trackerKey=(userId:string)=>"oplano.edital-tracker.v1:"+userId;
export const topicTrackerKey=(matter:number,viewKey:string,official:boolean)=>(official?"tjgo":"tjdft")+":"+matter+":"+viewKey;
export function parseTracker(value:unknown):TrackerState{
 if(!value||typeof value!=="object"||Array.isArray(value))return {};
 const result:TrackerState={};
 for(const [key,raw] of Object.entries(value)){
  if(!/^(tjgo|tjdft):\d+:\d+(?::competencia)?$/.test(key)||!raw||typeof raw!=="object"||Array.isArray(raw))continue;
  const item=raw as TrackerEntry;const entry:TrackerEntry={};
  if(item.checks&&typeof item.checks==="object")entry.checks=Object.fromEntries(trackerStages.filter(s=>typeof item.checks?.[s]==="boolean").map(s=>[s,item.checks![s]]));
  if(typeof item.accuracy==="number"&&Number.isFinite(item.accuracy))entry.accuracy=Math.min(100,Math.max(0,item.accuracy));
  if(typeof item.notes==="string")entry.notes=item.notes;
  if(typeof item.practical==="string")entry.practical=item.practical;
  if(trackerPriorities.includes(item.priority as TrackerPriority))entry.priority=item.priority;
  result[key]=entry;
 }
 return result;
}
export function trackerComplete(entry:TrackerEntry|undefined,officialComplete:boolean){return officialComplete||trackerStages.every(s=>entry?.checks?.[s]===true);}
export function trackerProgress(rows:readonly {complete:boolean}[]){const done=rows.filter(r=>r.complete).length;return {done,total:rows.length,percent:rows.length?Math.round(done*100/rows.length):0};}
export function trackerAccuracyTone(value:number|undefined){return value===undefined?"empty":value>=85?"green":value>=70?"yellow":"red";}
export const suppliedPractical:Readonly<Record<string,{name:string;focus:string}>>={
 "201:20107":{name:"Evolução da Administração Pública e PDRAE 1995",focus:"Patrimonialismo x Burocracia x Gerencial. Setores do Estado no PDRAE/95."},
 "201:20121":{name:"Lei de Acesso à Informação (LAI)",focus:"Linguagem simples, conceito de autenticidade, proibição de sigilo em violação de direitos humanos."},
 "201:20123":{name:"Terceiro Setor (OS e OSCIPs)",focus:"OS (Contrato de Gestão / Decreto do Executivo) vs OSCIP (Termo de Parceria / Vínculo Legal)."},
 "202:20209":{name:"Sintaxe do Período Composto (Orações Adjetivas e Adverbiais)",focus:"Diferença restritiva x explicativa e valores semânticos de causa, condição e concessão."},
 "202:20215":{name:"Uso da Vírgula por Inversão Sintática",focus:"Deslocamento de adjuntos adverbiais e orações subordinadas antepostas."},
 "203:20303":{name:"Atos Administrativos (Elementos, Atributos e Convalidação)",focus:"Presunção de legitimidade, convalidação ex tunc para vício de competência e forma."},
 "203:20307":{name:"Nova Lei de Licitações (Lei 14.133/21)",focus:"Agentes de contratação (nepotismo), Diálogo Competitivo e margem de preferência PCD."},
 "205:20501":{name:"Regimento Interno do TJGO",focus:"Competências do Pleno, Seção Cível, substituição do relator sem sorteio e sustentação oral."},
 "204:20401":{name:"Direitos e Garantias Fundamentais",focus:"Inafastabilidade da jurisdição, impenhorabilidade da propriedade rural e vedação ao anonimato."}
};
