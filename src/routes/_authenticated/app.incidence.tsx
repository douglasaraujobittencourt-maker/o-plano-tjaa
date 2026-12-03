import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChartBar, ChevronDown, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { incidenceMaps, type Tribunal, type Banca, type Subject, type Theme } from "@/lib/incidence-data";
import { tribunalGroups } from "@/lib/tribunal-catalog";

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

// A auditoria é exclusiva do Mapa de Incidência (TJGO / Verbena).
// Não altera o edital verticalizado nem a fonte compartilhada das demais telas.
type Priority = "Alta" | "Média" | "Baixa" | "Não observado";
type DisplayTheme = Theme & { rawOccurrences?: number; priority?: Priority };
type DisplaySubject = Omit<Subject, "themes"> & { themes: DisplayTheme[]; audited?: boolean; auditSummary?: string; compactNote?: string };
const portugueseAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Leitura e análise de textos de diferentes gêneros textuais.",
    17,
    88,
    "Alta",
    "P1 Q1/Q5; P6 Q1/Q2; P13 Q1/Q2/Q6/Q7; P16 Q1/Q6; P36 Q1/Q2/Q4/Q5/Q9/Q11/Q12",
    "Compreensão global, tema central, finalidade, gênero textual, tese e interlocutor."
  ],
  [
    "Organização da frase: Processos de coordenação e de subordinação.",
    6,
    36,
    "Alta",
    "P1 Q7; P6 Q7; P11 Q3; P13 Q8; P16 Q3/Q10",
    "Orações coordenadas e subordinadas, relações semânticas e classificação das orações."
  ],
  [
    "Organização do texto: Fatores de textualidade (coesão, coerência, intertextualidade, informatividade, intencionalidade, aceitabilidade, situacionalidade).",
    5,
    35,
    "Alta",
    "P1 Q3; P6 Q4; P11 Q5; P16 Q4/Q8",
    "Coesão referencial, retomada por pronomes, elipse e intertextualidade. Estude também coerência e os demais fatores do edital."
  ],
  [
    "Pontuação.",
    5,
    33,
    "Alta",
    "P1 Q8; P13 Q3/Q5; P16 Q9; P36 Q8",
    "Emprego de aspas, vírgulas e pontuação associada à estrutura da oração."
  ],
  [
    "Linguagem verbal e não-verbal.",
    4,
    34,
    "Alta",
    "P1 Q9; P6 Q9; P11 Q4; P36 Q15",
    "Interpretação de charges, ilustrações, humor e linguagem mista."
  ],
  [
    "Mecanismos de produção de sentidos nos textos: polissemia, ironia, comparação, ambiguidade, citação, inferência, pressuposto.",
    4,
    34,
    "Alta",
    "P1 Q6; P6 Q5; P11 Q1; P36 Q14",
    "Inferência, modalização e produção de sentidos. Revise também polissemia, ironia, comparação, ambiguidade, citação e pressuposto."
  ],
  [
    "Sequências textuais: descritiva, narrativa, argumentativa, injuntiva, dialogal.",
    4,
    32,
    "Alta",
    "P1 Q2; P13 Q4; P16 Q2; P36 Q7",
    "Sequências narrativas e dialogais; inclua descritiva, argumentativa e injuntiva no estudo."
  ],
  [
    "Ortografia oficial. Fonemas. Acentuação gráfica.",
    3,
    4,
    "Média",
    "P13 Q9; P16 Q5/Q7",
    "Acentuação gráfica e identificação do acento grave indicativo de crase. Crase também exige conhecimento de regência."
  ],
  [
    "Classes de palavras.",
    2,
    31,
    "Média",
    "P1 Q10; P6 Q6",
    "Interjeições, classificação morfológica e relação entre classe e função sintática."
  ],
  [
    "Significados contextuais das expressões linguísticas.",
    2,
    7,
    "Média",
    "P6 Q8; P36 Q3",
    "Sinonímia e sentido contextual de palavras e expressões."
  ],
  [
    "Formação das palavras. Composição, derivação.",
    2,
    3,
    "Média",
    "P11 Q2; P36 Q6",
    "Processos de formação de palavras."
  ],
  [
    "Uso dos pronomes.",
    1,
    2,
    "Média",
    "P13 Q10",
    "Identificação e emprego de pronomes. Também registrado como habilidade secundária em P1 Q3, P6 Q4 e P16 Q8, sem dupla contagem."
  ],
  [
    "Tipos de argumento.",
    1,
    5,
    "Baixa",
    "P6 Q3",
    "Argumentação por comparação."
  ],
  [
    "Variação linguística: estilística, sociocultural, geográfica, histórica.",
    1,
    5,
    "Baixa",
    "P6 Q10",
    "Variação linguística e registro informal; também habilidade secundária em P13 Q3."
  ],
  [
    "Características dos diferentes discursos (jornalístico, político, acadêmico, publicitário, literário, científico, etc.).",
    1,
    2,
    "Baixa",
    "P36 Q10",
    "Características discursivas; as questões específicas de Comunicação Social não integram esta base comum."
  ],
  [
    "Funcionalidade e características dos gêneros textuais oficiais: ofício, memorando, e-mail, carta comercial, aviso, e-mail etc.",
    1,
    2,
    "Baixa",
    "P36 Q13",
    "Características dos gêneros oficiais. Estude ofício, memorando, e-mail, carta comercial e aviso."
  ],
  [
    "Concordância verbal e nominal.",
    0,
    0,
    "Não observado",
    "",
    "Regras de concordância verbal e nominal."
  ],
  [
    "Regência dos nomes e dos verbos.",
    0,
    0,
    "Não observado",
    "",
    "Regência nominal e verbal, inclusive sua relação com a crase."
  ],
  [
    "Tempos e modos verbais.",
    0,
    0,
    "Não observado",
    "",
    "Emprego dos tempos e modos verbais."
  ],
  [
    "Constituição e funcionalidade do Sujeito.",
    0,
    0,
    "Não observado",
    "",
    "Identificação e função do sujeito."
  ],
  [
    "Verbos que constituem predicado e verbos que não constituem predicado.",
    0,
    0,
    "Não observado",
    "",
    "Verbos e estrutura do predicado."
  ],
  [
    "Progressão temática.",
    0,
    0,
    "Não observado",
    "",
    "Continuidade temática e desenvolvimento das ideias no texto."
  ],
  [
    "5.1. Variação entre modalidades da língua (fala e escrita). Norma e uso.",
    0,
    0,
    "Não observado",
    "",
    "Modalidades oral e escrita, norma e uso."
  ]
];
const portugueseAudit: DisplaySubject = {
  name: "Língua Portuguesa",
  total: 59,
  audited: true,
  compactNote: "40 cadernos (38 com Português) · 380 ocorrências brutas · 353 compatíveis · 59 questões distintas compatíveis.",
  note: "Auditoria de 03/12/2026: 40 cadernos (38 com Português), 380 ocorrências brutas, 60 questões representativas; 59 diretamente compatíveis (353 ocorrências) e 1 de afinidade (27 ocorrências). Incidência por questões distintas, sem dupla contagem. Gabaritos e cada duplicata não foram validados independentemente.",
  themes: portugueseAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / 59,
    subtopics: [{
      title: questions ? "Foco de estudo e questões de referência" : "Conteúdo previsto no edital",
      description: questions
        ? focus + " Referências representativas: " + refs + "."
        : focus + " Nenhuma ocorrência principal identificada nesta seleção; isso não exclui a possibilidade de cobrança.",
    }],
  })),
};

// Consolidação de Administração Pública: mesma metodologia de Português,
// com prioridade recomendada ajustada à prova-alvo de 2021.
const administrationAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "17. Gestão por processos em organizações públicas.",
    12,
    12,
    "Média",
    "P1 Q33–36/Q38–44; P30 Q56",
    "Estrutura por processos, mapeamento, modelagem, fluxogramas, documentação, KPIs, monitoramento e melhoria. Onze das doze questões vieram de um único caderno; a concentração justifica a prioridade média."
  ],
  [
    "Ferramentas de planejamento no setor público: planos; programas de governo; processo orçamentário; Plano Plurianual – PPA; Lei de Diretrizes Orçamentárias – LDO; Lei Orçamentária Anual – LOA.",
    9,
    9,
    "Alta",
    "P11 Q33; P12 Q1; P16 Q53/Q54; P24 Q54; P25 Q60; P26 Q55; P37 Q59; P40 Q41",
    "PPA, LDO, LOA, esferas orçamentárias, etapas da receita e despesa, restos a pagar e distinção entre plano, programa e projeto."
  ],
  [
    "Transparência no setor público: Lei de acesso à informação (Lei nº 12.527, de 18 de novembro de 2011) e Lei da transparência (Lei nº 12.527, de 18 de novembro de 2011).",
    9,
    35,
    "Alta",
    "P11 Q17; P13 Q28; P1 Q23; P28 Q57/Q58; P36 Q39; P37 Q56/Q57; P6 Q23",
    "LAI: gratuidade, custos de reprodução, prazos, extravio de informação, classificação e sigilo, procedimentos e recursos, autenticidade e linguagem acessível."
  ],
  [
    "Terceiro setor: organizações sociais e organizações da sociedade civil de interesse público.",
    4,
    4,
    "Alta",
    "P11 Q35; P37 Q48/Q49/Q52",
    "Organizações sociais e OSCIP: natureza jurídica, qualificação, contrato de gestão e termo de parceria."
  ],
  [
    "Planejamento estratégico no setor público e indicadores de desempenho.",
    4,
    4,
    "Média",
    "P1 Q37; P30 Q34/Q35/Q58",
    "Planejamento orientado a resultados, valores organizacionais, Balanced Scorecard (BSC), matriz SWOT e indicadores."
  ],
  [
    "O processo das políticas públicas.",
    3,
    3,
    "Alta",
    "P25 Q58; P37 Q51/Q54",
    "Ciclo de políticas públicas, formulação de alternativas, implementação e modelos top-down e bottom-up."
  ],
  [
    "Estado, Governo e Administração Pública.",
    3,
    3,
    "Alta",
    "P37 Q44/Q45/Q47",
    "Conceitos de Estado, governo e administração; sentido objetivo/material e organização administrativa."
  ],
  [
    "Administração pública burocrática.",
    2,
    2,
    "Alta",
    "P37 Q53/Q60",
    "Modelo burocrático weberiano, dominação racional-legal, origem, características e controles."
  ],
  [
    "Governança: princípios da governança; fundamentos e governança pública.",
    2,
    2,
    "Alta",
    "P37 Q58; P11 Q34",
    "Capacidade financeira e administrativa para executar decisões e gestão de riscos na governança. A questão 58 de 2021 foi reclassificada de governabilidade para governança."
  ],
  [
    "Parcerias público-privadas.",
    2,
    2,
    "Média",
    "P11 Q32; P25 Q41",
    "Modalidades de PPP, concessão administrativa e patrocinada."
  ],
  [
    "Paradigmas da Administração Pública e reformas administrativas.",
    1,
    1,
    "Alta",
    "P37 Q50",
    "Reforma do Estado, PDRAE, publicização e terceiro setor; estudar também a evolução dos paradigmas."
  ],
  [
    "Nova gestão pública.",
    1,
    1,
    "Alta",
    "P37 Q55",
    "Modelo gerencial, PDRAE, gestão por resultados e controle a posteriori."
  ],
  [
    "Princípios e fundamentos da administração pública.",
    1,
    1,
    "Alta",
    "P37 Q46",
    "Princípio da eficiência e demais princípios administrativos."
  ],
  [
    "Accountability.",
    1,
    1,
    "Média",
    "P25 Q59",
    "Answerability, enforcement, prestação de contas e responsabilização."
  ],
  [
    "Estado do bem-estar social.",
    1,
    1,
    "Média",
    "P37 Q43",
    "Características do Estado de bem-estar social."
  ],
  [
    "Governabilidade.",
    0,
    0,
    "Média",
    "",
    "Condições políticas para governar; distinção em relação à governança."
  ],
  [
    "Burocracia e disfunções burocráticas.",
    0,
    0,
    "Baixa",
    "",
    "Disfunções burocráticas, formalismo excessivo e relação com o modelo burocrático."
  ],
  [
    "Controles na administração pública.",
    0,
    0,
    "Baixa",
    "",
    "Controle interno, externo e social; estudar em conjunto com os modelos administrativos."
  ],
  [
    "Inovação no setor público.",
    0,
    0,
    "Baixa",
    "",
    "Inovação de serviços, processos e gestão pública."
  ]
];
const administrationAudit: DisplaySubject = {
  name: "Noções de Administração Pública",
  total: 55,
  audited: true,
  compactNote: "40 cadernos · 224 ocorrências brutas · 81 compatíveis · 55 questões distintas compatíveis.",
  note: "Auditoria de 03/12/2026: 40 cadernos, 224 ocorrências brutas relacionadas à matéria, 157 grupos representativos; 55 diretamente compatíveis (81 ocorrências) e 102 parcialmente compatíveis (143 ocorrências). Percentuais sobre as 55 distintas. Auditoria dirigida dos grupos identificados; não houve nova leitura manual integral das 2.460 questões nem validação independente de todos os gabaritos.",
  auditSummary: "A prova-alvo TJGO 2021 teve 18 questões (36 pontos). A prioridade de estudo considera também essa prova e a concentração de questões em cadernos especializados, não apenas o percentual bruto. Gestão por processos: 11 de 12 questões distintas vieram de um único caderno, por isso a prioridade é média. Nenhum assunto do edital foi excluído.",
  themes: administrationAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / 55,
    subtopics: [{
      title: questions ? "Foco de estudo e questões de referência" : "Conteúdo previsto no edital",
      description: questions
        ? focus + " Referências representativas: " + refs + "."
        : focus + " Nenhuma ocorrência principal identificada nesta seleção; isso não exclui a possibilidade de cobrança.",
    }],
  })),
};

// Direito Administrativo: auditoria dirigida com títulos literais do Anexo IV.
// Organizações sociais também têm incidência na auditoria de Administração Pública.
const administrativeLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Lei nº 14.133, de 01 de abril de 2021.",
    12,
    13,
    "Alta",
    "P11 Q20; P13 Q26; P14 Q40; P23 Q41/Q42/Q44/Q57; P25 Q38; P37 Q38; P38 Q36; P6 Q30; P8 Q42",
    "Modalidades (diálogo competitivo, entre outras), contratação direta, ETP, termo de referência, agentes, objetivos, âmbito de aplicação e regimes de execução."
  ],
  [
    "Contratos administrativos: formalização e espécies.",
    7,
    16,
    "Alta",
    "P11 Q29; P16 Q30; P1 Q30; P23 Q43/Q58/Q59/Q60",
    "Alterações unilaterais, garantias, cláusulas, recebimento, irregularidades e eficácia/publicação no PNCP. Questões de contratos foram classificadas aqui, e não novamente na Lei 14.133."
  ],
  [
    "Da Administração Pública: direta e indireta.",
    6,
    7,
    "Alta",
    "P12 Q31/Q7/Q8; P14 Q36; P38 Q37; P8 Q38",
    "Órgãos públicos, administração direta e indireta, autarquias, empresas estatais, personalidade jurídica e criação por lei."
  ],
  [
    "Controle da Administração Pública.",
    6,
    8,
    "Alta",
    "P13 Q22; P14 Q38; P16 Q41; P26 Q56; P38 Q29; P8 Q37",
    "Controle interno e externo, autotutela, controle administrativo, competências do TCU e termo de ajustamento de gestão. Excluído do cômputo direto o requisito constitucional de idade dos ministros do TCU (P38 Q28)."
  ],
  [
    "Agentes públicos: agentes políticos e servidores públicos.",
    4,
    14,
    "Alta",
    "P13 Q24; P14 Q39; P1 Q29; P37 Q37",
    "Espécies de agentes públicos (inclusive honoríficos e particulares em colaboração), independência das esferas de responsabilização e disponibilidade de servidor estável."
  ],
  [
    "Atos Administrativos: elementos e atributos.",
    4,
    5,
    "Alta",
    "P13 Q25; P14 Q37; P16 Q26; P37 Q42",
    "Elementos e atributos: motivo, tipicidade, presunção de legitimidade, competência, finalidade, forma e objeto."
  ],
  [
    "Processos administrativos.",
    4,
    27,
    "Alta",
    "P11 Q16; P13 Q21; P16 Q27; P1 Q22",
    "Processo administrativo: legitimados, impedimentos, competência para iniciar o processo e decisão coordenada. Um grupo se repetiu em 23 cadernos."
  ],
  [
    "Anulação, revogação e convalidação dos atos administrativos Competência.",
    3,
    3,
    "Alta",
    "P13 Q30; P37 Q40; P38 Q34",
    "Convalidação, vícios sanáveis de competência não exclusiva e forma, efeitos retroativos, anulação, decadência e revogação."
  ],
  [
    "Princípios de Direito Administrativo.",
    3,
    12,
    "Alta",
    "P16 Q29; P1 Q28; P37 Q36",
    "Legalidade, impessoalidade (proibição de promoção pessoal) e eficiência; estudar também moralidade e publicidade."
  ],
  [
    "Recursos administrativos: critérios e prazos.",
    3,
    7,
    "Alta",
    "P37 Q41; P38 Q35; P6 Q22",
    "Prazo, legitimidade, cabimento e tramitação dos recursos administrativos."
  ],
  [
    "Organizações sociais.",
    3,
    3,
    "Média",
    "P11 Q35; P37 Q48/Q49",
    "Qualificação de organizações sociais, natureza jurídica, requisitos estatutários e contrato de gestão (Lei 9.637/1998). Três questões também constam da auditoria de Administração Pública; não constituem três questões adicionais no total global."
  ],
  [
    "Classificações e espécies dos atos administrativos.",
    1,
    2,
    "Média",
    "P13 Q23",
    "Classificação dos atos administrativos, formação, perfeição, eficácia e espécies."
  ],
  [
    "Lei n. 8.666/93.",
    1,
    1,
    "Baixa",
    "P37 Q39",
    "Registro histórico do edital de 2021: margem de preferência. Lei revogada em 30/12/2023, conforme art. 193, II, da Lei 14.133/2021, com redação da LC 198/2023. Preservar somente para estudo histórico e situações de transição, conforme o futuro edital."
  ],
  [
    "Licitação.",
    0,
    0,
    "Alta",
    "",
    "Sem contagem autônoma: a cobrança de licitações está nas questões da Lei 14.133 e de contratos administrativos. Prioridade alta apesar de zero neste agrupamento; estudar em conjunto."
  ],
  [
    "Regime Jurídico-Administrativo.",
    0,
    0,
    "Média",
    "",
    "Prerrogativas e sujeições do regime jurídico-administrativo. P8 Q41 (poder de polícia) tem afinidade, mas não foi incluída na contagem direta, pois poderes administrativos não constam expressamente do edital."
  ],
  [
    "Prescrição administrativa.",
    0,
    0,
    "Baixa",
    "",
    "Prescrição administrativa. Sem ocorrência principal nesta classificação; não confundir com decadência na anulação de atos administrativos."
  ]
];
const administrativeLawAudit: DisplaySubject = {
  name: "Noções de Direito Administrativo",
  total: 57,
  audited: true,
  compactNote: "40 cadernos · 185 ocorrências brutas · 118 compatíveis · 57 questões distintas compatíveis.",
  note: "Auditoria de 03/12/2026: 40 cadernos considerados; 185 ocorrências relacionadas em 74 grupos (incluindo três questões também classificadas em Administração Pública); 57 diretamente compatíveis (118 ocorrências) e 17 parciais (67 ocorrências). Percentuais sobre 57 distintas. Conferência textual dos 74 representantes e revisão dirigida; não houve nova leitura manual integral das 2.460 questões, conferência manual de todas as duplicidades nem validação independente dos gabaritos.",
  auditSummary: "TJGO 2021: 7 questões, 14 pontos. Lei 14.133/2021 e contratos somam 19 de 57 questões (33,33%). Prioridade de estudo considera também a prova-alvo e a legislação vigente: Lei 8.666/93 mantida como histórico, pois revogada em 30/12/2023. Licitação tem prioridade alta embora sem contagem autônoma; suas questões estão classificadas na legislação e nos contratos. Organizações sociais compartilham três questões com Administração Pública; não somar as disciplinas como total de questões únicas.",
  themes: administrativeLawAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / 57,
    subtopics: [{
      title: questions ? "Foco de estudo e questões de referência" : "Conteúdo previsto no edital",
      description: questions
        ? focus + " Referências representativas: " + refs + "."
        : focus,
    }],
  })),
};

// Direito Constitucional: revisão dirigida dos grupos da consolidação original; títulos literais do Anexo IV.
const constitutionalLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Poder Judiciário: juízes, Tribunais Estaduais e Regionais, do Supremo Tribunal Federal, do Superior Tribunal de Justiça, dos Tribunais e Juízes dos Estados.",
    13,
    15,
    "Alta",
    "P8 Q31/Q32; P11 Q26; P12 Q29/Q30; P14 Q35; P25 Q31; P36 Q33/Q35/Q36/Q37; P37 Q35; P38 Q32",
    "Órgãos e competências, CNJ, STF e STJ, repercussão geral, súmula vinculante, reserva de plenário e organização judiciária. P37 Q35 é da prova-alvo."
  ],
  [
    "Direitos e deveres fundamentais. Direitos e deveres individuais e coletivos, direito à vida, à liberdade, à igualdade, à segurança e à propriedade.",
    7,
    12,
    "Alta",
    "P6 Q25; P8 Q35; P14 Q32; P25 Q37; P36 Q32; P37 Q31; P38 Q25",
    "Art. 5º: direitos individuais e coletivos, aplicabilidade, liberdade de reunião e associação, crimes inafiançáveis e imprescritíveis. P37 Q31 é da prova-alvo."
  ],
  [
    "Normas constitucionais relativas à Administração Pública e aos servidores públicos da Administração Pública.",
    7,
    9,
    "Alta",
    "P6 Q28; P8 Q34/Q40; P11 Q31; P12 Q5/Q6; P37 Q33",
    "Arts. 37 a 41: remuneração, teto, responsabilidade estatal, mandato eletivo, estabilidade e perda do cargo. P37 Q33 é da prova-alvo."
  ],
  [
    "Direitos sociais.",
    6,
    6,
    "Alta",
    "P6 Q26; P12 Q33; P19 Q32/Q42/Q59; P37 Q32",
    "Direitos dos trabalhadores, educação, financiamento, universidades e ensino privado. P37 Q32 é da prova-alvo."
  ],
  [
    "Constituição do Estado de Goiás.",
    3,
    5,
    "Alta",
    "P36 Q26/Q27; P37 Q34",
    "Emendas estaduais, autonomia do TJGO e limites de despesas do Legislativo municipal. P37 Q34 é da prova-alvo. Duas questões também pertencem à Legislação Complementar."
  ],
  [
    "Princípios constitucionais: individuais e da administração pública.",
    3,
    3,
    "Alta",
    "P16 Q29; P37 Q46; P38 Q23",
    "Princípios do art. 37, especialmente eficiência; duas referências também pertencem a Direito Administrativo ou Administração Pública."
  ],
  [
    "Princípios e garantias dos membros do poder judiciário.",
    3,
    3,
    "Alta",
    "P6 Q29; P25 Q32; P38 Q31",
    "Estatuto da magistratura, promoção, garantias, publicidade e fundamentação; estudar junto à organização do Judiciário."
  ],
  [
    "Direitos políticos.",
    3,
    4,
    "Média",
    "P8 Q33; P11 Q25; P38 Q22",
    "Partidos políticos, suspensão de direitos políticos e impugnação de mandato eletivo."
  ],
  [
    "Nacionalidade e cidadania.",
    3,
    3,
    "Média",
    "P11 Q19; P25 Q33; P38 Q21",
    "Nacionalidade originária e adquirida, brasileiro nato e naturalizado, cargos privativos."
  ],
  [
    "Poder constituinte.",
    2,
    2,
    "Média",
    "P14 Q34; P38 Q26",
    "Poder constituinte derivado, rigidez constitucional e cláusulas pétreas."
  ],
  [
    "Garantias constitucionais individuais, sociais e políticas.",
    1,
    1,
    "Média",
    "P12 Q28",
    "Habeas corpus; estudar também mandado de segurança, habeas data, mandado de injunção e ação popular. Questões de prazos e procedimentos de leis específicas ficaram fora da seleção estrita."
  ],
  [
    "Direitos Difusos.",
    1,
    1,
    "Baixa",
    "P12 Q34",
    "Proteção constitucional do meio ambiente e interesses transindividuais."
  ],
  [
    "Constituição Federal.",
    0,
    0,
    "Média",
    "",
    "24 questões distintas (43 ocorrências) têm aderência ampla a este item genérico: princípios fundamentais, organização do Estado, competências, eficácia das normas e outros dispositivos. Não entram no denominador estrito; zero indica ausência de contagem específica, não ausência de cobrança. Estude a Constituição de forma integrada aos demais tópicos."
  ]
];
const constitutionalLawAudit: DisplaySubject = {
  name: "Noções de Direito Constitucional",
  total: 52,
  audited: true,
  compactNote: "40 cadernos · 121 ocorrências brutas · 64 compatíveis · 52 questões distintas compatíveis.",
  note: "Auditoria de 03/12/2026: 40 cadernos considerados, 26 com ocorrências relacionadas; 121 ocorrências em 89 grupos representativos. 52 diretamente compatíveis (64 ocorrências), 13 parciais (14 ocorrências), 24 de aderência ampla à Constituição Federal (43 ocorrências). Percentuais sobre as 52 distintas diretamente compatíveis. Revisão dirigida dos enunciados extraídos da consolidação e conferência seletiva dos PDFs; não houve releitura integral das 2.460 questões, revisão manual de cada duplicata nem validação independente dos gabaritos.",
  auditSummary: "TJGO 2021: 5 questões, 10 pontos (P37 Q31–35). Prioridade combina incidência e prova-alvo. Questões de conteúdo constitucional amplo foram separadas para não inflar os tópicos específicos. Há cinco grupos recuperados de outras disciplinas/triagem, sem dupla contagem dentro desta matéria; não somar as disciplinas como questões únicas. Todos os 13 agrupamentos oficiais estão presentes.",
  themes: constitutionalLawAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / 52,
    subtopics: [{
      title: questions ? "Foco de estudo e questões de referência" : "Aderência ampla — fora do percentual estrito",
      description: refs ? focus + " Referências representativas: " + refs + "." : focus,
    }],
  })),
};

// Legislação Complementar: revisão dirigida dos 1.500 grupos textuais da base dos 40 cadernos.
const complementaryLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Regimento Interno do Tribunal de Justiça do Estado de Goiás.",
    5,
    10,
    "Alta",
    "P36/P37 Q21–25",
    "Tribunal Pleno, conflitos de competência, Seção Cível, distribuição e vacância de relator, acesso ao cargo de desembargador e sustentação oral. Priorize as competências e a organização dos órgãos com o Regimento vigente; a redação de 2021 não deve ser usada como norma atual."
  ],
  [
    "Constituição do Estado de Goiás.",
    4,
    7,
    "Alta",
    "P36/P37 Q26–28; P37 Q34",
    "Competências do Tribunal de Justiça, limites de despesas do Legislativo municipal, prazos da LDO estadual e iniciativa de emendas constitucionais. Q34 pertence ao bloco de Constitucional; três grupos também aparecem na auditoria de Constitucional."
  ],
  [
    "Código de Organização Judiciária de Goiás.",
    1,
    2,
    "Alta",
    "P36/P37 Q30",
    "Criação de comarca, divisão judiciária, estrutura e competências. Para estudo pré-edital, use a Lei nº 21.268/2022 atualizada. A questão histórica incidiu sobre o código anterior (Lei nº 9.129/1981), sem dupla contagem."
  ],
  [
    "Resolução 325 de 29 de junho de 2020 do Conselho Nacional de Justiça (CNJ).",
    1,
    2,
    "Média",
    "P36/P37 Q29",
    "Estratégia Nacional do Poder Judiciário 2021–2026: conceito de diretriz estratégica e distinção entre meta, macrodesafio, programas e projetos. Conferir o próximo ciclo estratégico e o futuro edital."
  ],
  [
    "Lei Estadual nº 9.129 de 22 de dezembro de 1981 (com atualizações da Lei nº 20.816/2020).",
    0,
    0,
    "Baixa",
    "",
    "Lei revogada pela Lei nº 21.268/2022. Mantida apenas como nomenclatura histórica do edital. A questão sobre criação de comarca foi contada em Código de Organização Judiciária de Goiás. Não estudar o texto revogado como legislação vigente."
  ]
];
const complementaryLawAudit: DisplaySubject = {
  name: "Legislação Complementar",
  total: 11,
  audited: true,
  compactNote: "40 cadernos (2 compatíveis) · 21 ocorrências brutas · 11 questões distintas compatíveis. Amostra limitada ao TJGO 2021.",
  note: "Auditoria de 03/12/2026: 40 cadernos considerados; 2 com questões diretamente compatíveis, 21 ocorrências brutas e 11 grupos distintos (10 questões do bloco próprio e 1 do bloco de Direito Constitucional). Dez questões comuns de P36/P37 foram agrupadas. Percentuais calculados sobre as 11 distintas. Triagem temática dos grupos da base consolidada e conferência dos enunciados nos cadernos 36/37; sem releitura integral de cada prova nem validação independente de gabaritos.",
  auditSummary: "TJGO 2021: 10 questões, 20 pontos. Regimento Interno: 5; Constituição de Goiás: 3; Resolução CNJ 325: 1; Código de Organização Judiciária: 1. A amostra de 11 distintas está toda concentrada no concurso de 2021 e não permite generalizar a frequência para outros concursos. A questão P37 Q34 é adicional e de Direito Constitucional; três grupos são compartilhados com aquela matéria. Lei nº 9.129/1981 revogada: estudar o código vigente (Lei nº 21.268/2022 e alterações). Prioridade alta do Código vigente é recomendação qualitativa, não consequência de frequência elevada.",
  themes: complementaryLawAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / 11,
    subtopics: [{
      title: questions ? "Foco de estudo e questões de referência" : "Referência histórica do edital",
      description: refs ? focus + " Referências representativas: " + refs + "." : focus,
    }],
  })),
};

// História e Geografia de Goiás: títulos oficiais e revisão dirigida da base de 40 cadernos.
const goiasHistoryAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Aspectos históricos e urbanísticos de Goiás e de Goiânia.",
    3,
    4,
    "Alta",
    "P13/P14 Q19; P16 Q17/Q20",
    "Acidente radiológico com césio-137 em 1987 e consequências institucionais; arquitetura Art Déco; transferência de capitais e discurso de modernidade. São três questões distintas em três cadernos, duas delas em P16."
  ],
  [
    "Aspectos da História Social de Goiás: o povoamento branco, os grupos indígenas, a escravidão e cultura negra, os movimentos sociais no campo e a cultura popular.",
    2,
    3,
    "Alta",
    "P16 Q16; P36/P37 Q16",
    "Bandeirantismo, identidade regional, violência da conquista, escravidão e abolicionismo. A questão sobre patrimônio Kalunga também se relaciona à história social, mas foi contabilizada em Cultura Goiana."
  ],
  [
    "Aspectos da história política de Goiás: a independência em Goiás, o Coronelismo na República Velha, as oligarquias, a Revolução de 1930, a administração política de 1930 até os dias atuais.",
    2,
    4,
    "Alta",
    "P36/P37 Q17/Q18",
    "Organização político-administrativa e judiciária provincial em 1835; campanha eleitoral de 1954 e relação entre população e política oficial. Estudar também independência, coronelismo, oligarquias e Revolução de 1930."
  ],
  [
    "Aspectos da história econômica de Goiás: a mineração no século XVIII, a agropecuária nos séculos XIX e XX, a estrada de ferro e a modernização da economia goiana, as transformações econômicas com a construção de Goiânia e Brasília, industrialização, infraestrutura e planejamento; modernização da agricultura e urbanização do território goiano.",
    1,
    2,
    "Alta",
    "P36/P37 Q19",
    "Expansão sucroenergética e condições edafoclimáticas favoráveis; relações entre agropecuária e modernização econômica. Também envolve aspectos físicos, sem dupla contagem."
  ],
  [
    "Aspectos da Cultura Goiana: a culinária regional, as festas religiosas, o folclore goiano, o patrimônio histórico-cultural e o turismo.",
    1,
    2,
    "Alta",
    "P36/P37 Q20",
    "Patrimônio Kalunga, turismo, etnodesenvolvimento e fortalecimento comunitário. Completar com folclore, culinária e festas."
  ],
  [
    "Aspectos físicos do território goiano: hidrografia, clima, relevo e vegetação.",
    0,
    0,
    "Média",
    "",
    "Clima, Cerrado, hidrografia, relevo e solos; estudar em conjunto com a agricultura. P36/P37 Q19 envolve condições edafoclimáticas, mas foi computada em história econômica."
  ],
  [
    "Atualidades econômicas, políticas e sociais do Estado de Goiás.",
    0,
    0,
    "Média",
    "",
    "Acompanhar fatos econômicos, políticos e sociais do estado com fontes atualizadas. O acidente de 1987 foi classificado em história e urbanismo, não em atualidades contemporâneas."
  ],
  [
    "População goiana: povoamento, movimentos migratórios, densidade e distribuição demográfica, população economicamente ativa.",
    0,
    0,
    "Baixa",
    "",
    "Povoamento, migração, urbanização e indicadores demográficos de Goiás."
  ],
  [
    "As regiões goianas e as desigualdades regionais.",
    0,
    0,
    "Baixa",
    "",
    "Regionalização, diferenças econômicas e sociais e desigualdades territoriais de Goiás."
  ]
];
const goiasHistoryAudit: DisplaySubject = {
  name: "História e Geografia de Goiás",
  total: 9,
  audited: true,
  compactNote: "40 cadernos (5 compatíveis) · 15 ocorrências brutas · 9 questões distintas compatíveis. Amostra pequena.",
  note: "Auditoria de 03/12/2026: 40 cadernos considerados, 5 com questões diretamente compatíveis (P13, P14, P16, P36 e P37); 15 ocorrências brutas, 9 questões distintas e 6 ocorrências repetidas. Percentuais sobre as 9 distintas. Triagem temática dos 1.500 grupos da base consolidada e conferência textual das questões selecionadas nos cinco cadernos originais. Não houve nova leitura manual integral das 2.460 questões nem validação independente dos gabaritos.",
  auditSummary: "TJGO 2021: 5 questões, 5 pontos (P37 Q16–20): história social 1, história política 2, história econômica 1, cultura 1. As cinco questões da prova-alvo foram repetidas em P36; P13/P14 também compartilham uma questão. Cinco temas tiveram ocorrência principal; os outros quatro continuam no edital. A amostra é pequena, com três blocos distintos de questões, portanto o ranking não é previsão estatística. A prioridade média de aspectos físicos e atualidades é qualitativa, e ausência de ocorrência principal não significa ausência de cobrança futura.",
  themes: goiasHistoryAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / 9,
    subtopics: [{
      title: questions ? "Foco de estudo e questões de referência" : "Conteúdo previsto no edital",
      description: refs ? focus + " Referências representativas: " + refs + "." : focus + " Nenhuma ocorrência principal identificada nesta seleção.",
    }],
  })),
};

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

function SubjectCard({ subject, approximate, number }: { subject: DisplaySubject; approximate: boolean; number: number }) {
  const prefix = approximate ? "≈ " : "";
  // Empates conservam a ordem do levantamento; os subtópicos não mudam de tema.
  const themes = [...subject.themes].sort((a, b) => b.percent - a.percent);
  let accumulated = 0;
  return (
    <Card className="min-w-0 overflow-hidden">
      <details className="group/subject">
        <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg p-4 sm:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1 break-words text-lg font-bold leading-snug">{number}. {subject.name}</span>
          <span className="shrink-0 rounded-lg border bg-muted/40 px-3 py-2 text-right">
            <span className="block text-lg font-bold tabular-nums">{prefix}{format(subject.total)}</span>
            <span className="block text-xs text-muted-foreground">{subject.audited ? "questões distintas compatíveis" : "questões na matéria"}</span>
          </span>
          <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open/subject:rotate-180" aria-hidden="true" />
        </summary>
        <div className="space-y-4 border-t px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
          <p className="text-xs text-muted-foreground">{subject.compactNote ?? subject.note}</p>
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
                        <span className="shrink-0 text-sm font-bold tabular-nums">{prefix}{formatPercent(theme.percent)}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted" role="img" aria-label={`Incidência ${prefix}${formatPercent(theme.percent)}%`}>
                        <div className="h-full rounded-full bg-primary" style={{ width: `${theme.percent}%` }} />
                      </div>
                      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground tabular-nums">
                        {count !== null && <span>{`${theme.questions == null ? "≈ " : prefix}${format(count)} ${subject.audited ? "distintas" : "questões"}`}{theme.rawOccurrences != null ? ` · ${format(theme.rawOccurrences)} ocorrências brutas` : ""}</span>}
                        <span>Acumulado: {prefix}{formatPercent(accumulated)}%</span>
                        {theme.priority && <span className="basis-full font-medium">{theme.priority === "Não observado" ? "Sem ocorrência principal na seleção" : `Prioridade ${theme.priority.toLowerCase()}`}</span>}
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
                          <p className="text-sm leading-relaxed text-muted-foreground">{sub.description}</p>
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
  const [bank, setBank] = useState<Banca>("verbena");
  const available = banks[tribunal];
  const selected = available.find(item => item.id === bank) ?? available[0];
  const map = selected ? incidenceMaps[tribunal]?.[selected.id] : undefined;
  const showPortugueseAudit = tribunal === "tjgo" && selected?.id === "verbena";
  const subjects = rankSubjects((map?.subjects ?? []).map(s => {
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
            <p className="text-sm text-muted-foreground">{showPortugueseAudit ? "Revisão dirigida (03/12/2026). Incidência por questões distintas; prioridades orientativas. Gabaritos sem validação independente." : map.source}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="rounded-lg bg-muted/50 p-3"><p className="text-xl font-bold tabular-nums">{map.exams}</p><p className="text-xs text-muted-foreground">provas analisadas</p></div>
              <div className="rounded-lg bg-muted/50 p-3"><p className="text-xl font-bold tabular-nums">{subjects.length}</p><p className="text-xs text-muted-foreground">matérias mapeadas</p></div>
              <div className="col-span-2 rounded-lg bg-muted/50 p-3 sm:col-span-1"><p className="text-xl font-bold tabular-nums">{map.approximate ? "≈ " : ""}{format(subjects.reduce((sum,s) => sum+s.total,0))}</p><p className="text-xs text-muted-foreground">{showPortugueseAudit ? "soma de bases distintas (não comparável)" : "soma dos totais por matéria"}</p></div>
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
