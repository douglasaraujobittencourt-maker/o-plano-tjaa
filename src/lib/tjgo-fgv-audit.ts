import type { DisplaySubject, Priority } from "./tjgo-verbena-audit";
import type { IncidenceMap } from "./incidence-data";

// Fonte: fgv_portugues_reauditoria_mapa.csv; 22 cadernos, 77 páginas selecionadas.
// Títulos literais do edital. O vínculo legado 5.1. é normalizado somente na consulta.
type FgvRow = readonly [title: string, distinct: number, raw: number, priority: Priority, representativeBooks: number, focus: string, refs: string, contests: number];
export const fgvPortugueseRows: readonly FgvRow[] = [
  [
    "Organização do texto: Fatores de textualidade (coesão, coerência, intertextualidade, informatividade, intencionalidade, aceitabilidade, situacionalidade).",
    39,
    42,
    "Alta",
    16,
    "Coerência e contradição interna | Coerência textual em piada | Progressão informacional e relação entre períodos | Conectores textuais aditivos e relação entre segmentos | Paralelismo sintático e coesão | Enumeração e relação entre partes de um período | Coerência lógica de enunciados | Justificativa entre segmentos textuais | Coesão e relações entre enunciados | Paralelismo sintático | Coesão referencial e classe gramatical | Coerência e conhecimento de mundo | Conectores textuais e oposição | Coesão e coerência | Coesão referencial e antecedente pronominal | Coerência e relações lógicas entre enunciados | Retomada lexical e referenciação | Retomada por hiperônimo | Relação de causa e consequência entre segmentos | Conectivo de exemplificação | Hiperonímia como recurso de coesão lexical | Elipse como mecanismo de coesão | Coesão por substituição pronominal | Coerência: pertinência do último período em relação ao tema. | Ênfase informacional por operador de destaque (até). | Reescrita com realce informacional. | Coesão inferencial e conhecimento de mundo | Coesão referencial: retomadas por artigo definido, hiperônimo, sinônimo e conhecimento de mundo. | Introdução e retomada de referente | Elipse e coesão | Repetição intencional como recurso textual | Redundância e coerência | Coesão e relação entre períodos | Clareza, intencionalidade e ordenação textual | Marcadores textuais e relações de sentido | Paralelismo semântico | Paralelismo, clareza e adequação formal; concordância como habilidade secundária | Coerência lógica",
    "P01 Q19 | P01 Q21 | P02 Q1 | P02 Q4 | P02 Q7 | P03 Q2 | P03 Q5 | P04 Q3 | P05 Q3 | P05 Q11 | P05 Q18 | P05 Q19 | P06 Q15 | P07 Q3 | P07 Q15 | P07 Q18 | P07 Q19 | P08 Q1 | P10 Q2 | P10 Q6 | P11 Q3 | P11 Q13 | P13 Q7 | P18 Q2 | P18 Q4 | P18 Q5 | P18 Q16 | P19 Q6 | P19 Q7 | P19 Q8 | P19 Q12 | P19 Q16 | P19 Q18 | P20 Q4 | P21 Q4 | P21 Q15 | P21 Q23 | P21 Q24 | P22 Q1",
    12
  ],
  [
    "Significados contextuais das expressões linguísticas.",
    39,
    44,
    "Alta",
    15,
    "Reescrita e preservação do sentido temporal | Sentido contextual de substantivo repetido | Carga semântica contextual de adjetivos | Equivalência contextual do verbo haver | Equivalência contextual do verbo dizer | Sentido contextual de neologismo | Sinonímia contextual | Equivalência lexical de expressão preposicionada | Preservação do sentido em reescrita | Equivalência de sentido em reescrita | Equivalência lexical entre substantivo e infinitivo | Antonímia contextual | Equivalência de expressões em reescrita | Sentido contextual de inclusive | Distinção semântica entre ao encontro de e de encontro a | Parônimos descrição e discrição | Equivalência semântica entre locução e vocábulo | Equivalência de sentido entre locução e advérbio | Relações semânticas entre palavras | Sentido contextual de expressões populares | Precisão vocabular | Gradação semântica | Paronímia | Distinção de sentido entre costumar e acostumar | Sentido contextual de ganhar | Campo semântico circense | Substituição semântica de verbo | Equivalência lexical na reescrita | Parônimos | Substituição lexical contextual | Substituição lexical e sentido original | Equivalência semântica de substantivo e adjetivo | Sentido contextual de locução | Sentido contextual do adjetivo grande | Campo semântico da medicina | Significados de cardíaco e hepático | Valor relativo de expressão | Equivalência de expressões e precisão semântica",
    "P01 Q11 | P01 Q14 | P04 Q9 | P05 Q16 | P05 Q17 | P06 Q1 | P06 Q9 | P07 Q4 | P08 Q2 | P08 Q8 | P10 Q5 | P10 Q8 | P10 Q9 | P10 Q10 | P11 Q7 | P11 Q19 | P11 Q20 | P13 Q9 | P13 Q10 | P13 Q11 | P13 Q12 | P13 Q13 | P13 Q14 | P13 Q15 | P13 Q16 | P16 Q7 | P17 Q3 | P18 Q13 | P18 Q14 | P19 Q4 | P19 Q10 | P19 Q13 | P19 Q14 | P20 Q2 | P20 Q5 | P20 Q7 | P20 Q8 | P20 Q9 | P21 Q14",
    11
  ],
  [
    "Leitura e análise de textos de diferentes gêneros textuais.",
    31,
    33,
    "Alta",
    16,
    "Informação central do texto informativo | Hierarquia de informações em notícia | Interlocução e estrutura do horóscopo | Função explicativa de trecho de notícia | Informações explícitas em texto | Informação de maior relevância | Relação entre informações da notícia | Interpretação da recomendação do autor | Interpretação global de pensamento | Interpretação de pensamento de Nietzsche | Interpretação de recomendação | Sentido global de pensamento de Cervantes | Compreensão global do texto 1 | Identificação de ponto de vista e enunciador | Compreensão de texto de Montaigne | Comparação entre discurso direto e informações narradas | Estrutura de verbete de dicionário | Finalidade do texto | Identificação da tese do texto | Estrutura e características de texto informativo | Interpretação de pensamento sobre sabedoria | Interpretação global de crônica | Estrutura e sentido de definição de pacifista | Objetivo comunicativo de notícia | Finalidade de divulgação literária | Finalidade de perfil biográfico | Finalidade comunicativa de introdução de livro didático | Finalidade comunicativa | Definição objetiva e criativa | Estratégias de introdução de texto | Finalidade comunicativa de texto",
    "P01 Q1 | P01 Q2 | P01 Q5 | P01 Q6 | P01 Q15 | P01 Q16 | P01 Q17 | P02 Q3 | P03 Q1 | P03 Q8 | P03 Q9 | P03 Q10 | P04 Q1 | P04 Q6 | P05 Q2 | P06 Q4 | P07 Q1 | P07 Q6 | P07 Q8 | P08 Q6 | P10 Q1 | P13 Q28 | P14 Q4 | P16 Q3 | P16 Q8 | P17 Q9 | P18 Q6 | P18 Q15 | P21 Q2 | P21 Q8 | P22 Q6",
    13
  ],
  [
    "Sequências textuais: descritiva, narrativa, argumentativa, injuntiva, dialogal.",
    29,
    32,
    "Alta",
    12,
    "Sequência narrativa e cronologia verbal | Identificação de texto argumentativo pela defesa de tese | Estratégia de descrição literária | Limitações do observador na descrição | Finalidade da descrição | Sequências descritivas e narrativas | Texto injuntivo | Estratégias de introdução de descrição | Estrutura narrativa e temporalidade | Cronologia, narrador e ritmo narrativo | Estruturação da narrativa | Estrutura do texto descritivo | Ponto de vista do narrador | Identificação da sequência descritiva | Estrutura descritiva e comparação entre personagens | Sequências descritiva e narrativa | Combinação de narrativa e descrição | Sequência descritiva em narrativa | Procedimentos narrativos | Classificação de narrativa | Sequência cronológica em narrativa | Identificação de gênero narrativo | Estrutura de sequência descritiva | Limitações do observador em descrição | Modos de organização narrativa e pontos de vista | Identificação de sequência narrativa | Distinção entre acontecimentos e ações na narrativa | Estrutura de texto descritivo | Identificação de sequência argumentativa",
    "P01 Q4 | P04 Q5 | P05 Q7 | P05 Q8 | P05 Q9 | P05 Q10 | P05 Q12 | P05 Q20 | P07 Q5 | P07 Q12 | P07 Q16 | P07 Q20 | P08 Q4 | P08 Q5 | P13 Q1 | P13 Q3 | P14 Q7 | P17 Q2 | P18 Q1 | P18 Q7 | P18 Q8 | P20 Q10 | P21 Q9 | P21 Q13 | P21 Q16 | P22 Q2 | P22 Q3 | P22 Q4 | P22 Q8",
    11
  ],
  [
    "Tipos de argumento.",
    24,
    25,
    "Alta",
    10,
    "Argumento por exemplificação ou testemunho | Credibilidade da fonte argumentativa | Conclusão dedutiva de premissas em argumento | Argumentação indutiva | Apelo argumentativo à vaidade | Relevância de argumento | Opinião, tese e argumentos | Estratégia argumentativa e articulação de argumentos | Distinção entre argumento e exemplo | Estratégias de argumentação | Argumentação e refutação de apelo à maioria | Tese argumentativa passível de defesa objetiva | Contra-argumentação | Argumentação por indução | Argumentação por dados verificáveis | Tipos de raciocínio argumentativo | Tipos de exemplos na argumentação | Falácias e tipos de argumento | Persuasão por sedução | Identificação do tipo de argumento | Argumento por dados estatísticos | Argumento de causa e efeito | Estrutura indutiva e dedutiva da argumentação",
    "P01 Q9 | P01 Q20 | P01 Q23 | P02 Q2 | P05 Q5 | P05 Q14 | P07 Q7 | P07 Q9 | P07 Q10 | P13 Q23 | P14 Q1 | P18 Q17 | P18 Q18 | P19 Q1 | P21 Q7 | P21 Q17 | P21 Q18 | P21 Q22 | P22 Q5 | P22 Q9 | P22 Q10 | P22 Q11 | P22 Q13 | P22 Q15",
    9
  ],
  [
    "Mecanismos de produção de sentidos nos textos: polissemia, ironia, comparação, ambiguidade, citação, inferência, pressuposto.",
    22,
    25,
    "Alta",
    13,
    "Inferência e força pragmática de expressão | Pressuposição lexical e inferência | Ambiguidade de estrutura sintática | Analogia e interpretação de comparação | Inferência em texto figurado | Ambiguidade referencial | Humor e sentido literal ou figurado | Inferência de informação implícita | Inferência de intenção comunicativa | Polissemia e ambiguidade | Pressuposto e inferência pelo verbo admitir | Ironia como estratégia argumentativa | Inferência a partir de analogia | Ambiguidade decorrente de colocação de modificador | Ambiguidade decorrente de ordem de palavras | Clareza e deslocamento de termos | Inferência sobre interlocução na escrita | Comparação e interpretação de sentido figurado | Analogia e interpretação de linguagem figurada | Inferência e ironia em fragmento textual | Humor e ironia no texto literário | Polissemia e comparação em anúncio",
    "P01 Q7 | P01 Q10 | P01 Q13 | P02 Q9 | P02 Q10 | P03 Q6 | P04 Q2 | P04 Q7 | P05 Q4 | P05 Q15 | P06 Q6 | P07 Q11 | P10 Q7 | P13 Q5 | P13 Q8 | P13 Q18 | P14 Q2 | P14 Q3 | P14 Q6 | P19 Q2 | P21 Q11 | P22 Q7",
    12
  ],
  [
    "Organização da frase: Processos de coordenação e de subordinação.",
    17,
    22,
    "Alta",
    13,
    "Valor semântico da conjunção e | Interrogação indireta e oração subordinada | Valor aditivo da conjunção mas | Reescrita de relação concessiva e sintaxe | Relação semântica concessiva entre orações | Relação lógica e conector causal | Reescrita de relação adversativa em concessiva | Relação semântica de oração reduzida de gerúndio | Função de orações adjetivas restritivas | Valor modal de oração reduzida de gerúndio | Oração adjetiva e substituição por adjetivo | Reescrita de oração com valor final | Substituição de oração adjetiva | Nominalização de oração reduzida | Valores semânticos de conectores lógicos | Emprego de oração reduzida de gerúndio | Relação lógica aditiva entre orações",
    "P01 Q3 | P02 Q5 | P03 Q7 | P04 Q8 | P06 Q7 | P07 Q13 | P11 Q4 | P11 Q5 | P11 Q10 | P11 Q17 | P14 Q5 | P17 Q8 | P19 Q17 | P20 Q3 | P21 Q19 | P21 Q21 | P22 Q19",
    11
  ],
  [
    "Uso dos pronomes.",
    17,
    22,
    "Alta",
    11,
    "Valor de quando como pronome relativo temporal | Funções da partícula se | Pronomes e seus referentes; outros aspectos lexicais | Substituição por pronome pessoal | Pronome pessoal catafórico | Referentes dos pronomes pessoais | Pronomes referenciais e mudança de tratamento | Referente pronominal em quadrinhos | Emprego de demonstrativos | Emprego de pronome relativo na união de orações | Valor referencial do pronome você | Colocação pronominal | Identificação do antecedente de pronome relativo | Emprego de pronome relativo | Pronomes demonstrativos | Emprego de onde e quando",
    "P01 Q12 | P03 Q4 | P05 Q13 | P06 Q11 | P07 Q14 | P08 Q10 | P11 Q1 | P11 Q11 | P11 Q14 | P11 Q21 | P13 Q20 | P13 Q21 | P16 Q2 | P16 Q9 | P18 Q10 | P19 Q11 | P19 Q15",
    9
  ],
  [
    "Tempos e modos verbais.",
    10,
    12,
    "Média",
    7,
    "Correlação temporal de formas verbais | Futuro do pretérito e modalização | Correlação de tempos e modos verbais | Anterioridade e posterioridade verbal | Imperativo e intenção comunicativa de campanha | Alternância de tempos verbais na narrativa | Flexão e desinências verbais | Efeito de sentido do futuro verbal | Formas verbais: particípios abundantes",
    "P01 Q18 | P06 Q13 | P06 Q18 | P08 Q3 | P11 Q6 | P13 Q4 | P13 Q19 | P13 Q26 | P17 Q6 | P22 Q18",
    6
  ],
  [
    "Pontuação.",
    9,
    10,
    "Média",
    7,
    "Pontuação de período composto | Funções textuais das aspas | Vírgula para desfazer ambiguidade | Função das aspas | Função dos dois-pontos | Pontuação e distinção de orações adjetivas | Emprego da vírgula | Pontuação e construção da subjetividade | Vírgula e deslocamento sintático",
    "P03 Q3 | P04 Q10 | P06 Q14 | P06 Q16 | P06 Q17 | P13 Q25 | P14 Q8 | P17 Q5 | P18 Q3",
    7
  ],
  [
    "Classes de palavras.",
    9,
    11,
    "Média",
    7,
    "Valor semântico da preposição em | Valor semântico da preposição com | Identificação de adjetivos | Emprego de pronome indefinido e adjetivo | Função de adjetivo e demais classes gramaticais | Substantivação | Classes gramaticais e sentidos de palavras repetidas | Grau superlativo absoluto do adjetivo | Funções sintático-semânticas da preposição de",
    "P01 Q8 | P10 Q4 | P13 Q2 | P14 Q9 | P14 Q10 | P18 Q12 | P19 Q20 | P22 Q17 | P22 Q20",
    6
  ],
  [
    "Ortografia oficial. Fonemas. Acentuação gráfica.",
    7,
    7,
    "Média",
    7,
    "Grafia dos porquês | Grafia e uso de mau e mal | Acentuação de paroxítona com ditongo aberto | Regra de acentuação gráfica | Maiúsculas na denominação de agente viral | Acentuação gráfica | Emprego e grafia de baixo, por baixo, embaixo e abaixo",
    "P06 Q20 | P10 Q3 | P13 Q27 | P16 Q5 | P17 Q10 | P18 Q20 | P22 Q22",
    6
  ],
  [
    "Regência dos nomes e dos verbos.",
    7,
    8,
    "Média",
    7,
    "Crase e regência | Onde e aonde: regência | Emprego de preposição e regência | Onde/aonde: adequação à regência e à noção de movimento.",
    "P06 Q10 | P11 Q18 | P13 Q17 | P16 Q10 | P18 Q11 | P19 Q5 | P20 Q6",
    5
  ],
  [
    "Linguagem verbal e não-verbal.",
    5,
    7,
    "Média",
    4,
    "Relação de recursos verbais e visuais em cartaz | Integração entre imagem e texto em charge | Relação entre foto e texto verbal | Articulação verbal e visual em campanha turística | Vestuário como linguagem não verbal",
    "P11 Q2 | P11 Q9 | P16 Q1 | P17 Q1 | P21 Q6",
    3
  ],
  [
    "Variação linguística: estilística, sociocultural, geográfica, histórica.",
    5,
    7,
    "Média",
    4,
    "Registro semiformal e interlocução | Marcas de registro semiformal | Variação sociocultural e marcas identitárias no diário | Variação sociocultural e norma culta | Registro popular e variação sociocultural",
    "P04 Q4 | P06 Q8 | P11 Q8 | P11 Q12 | P22 Q21",
    4
  ],
  [
    "Variação entre modalidades da língua (fala e escrita). Norma e uso.",
    5,
    5,
    "Média",
    3,
    "Marcas de oralidade na escrita | Funções da língua escrita | Finalidade da aprendizagem da escrita | Função social da língua escrita e língua de cultura | Limites da comunicação escrita",
    "P16 Q4 | P19 Q3 | P19 Q9 | P21 Q1 | P21 Q3",
    3
  ],
  [
    "Formação das palavras. Composição, derivação.",
    4,
    5,
    "Baixa",
    3,
    "Derivação nominal de adjetivos | Significado do sufixo -ista | Criação lexical e antonímia | Famílias de palavras e derivação",
    "P02 Q6 | P06 Q2 | P06 Q3 | P08 Q9",
    3
  ],
  [
    "Características dos diferentes discursos (jornalístico, político, acadêmico, publicitário, literário, científico, etc.).",
    4,
    4,
    "Baixa",
    3,
    "Discurso literário de ficção e informativo | Discurso jornalístico: precisão, objetividade e dados numéricos | Estilo literário: frases curtas e ritmo | Estratégia discursiva publicitária",
    "P07 Q2 | P17 Q4 | P17 Q7 | P21 Q20",
    3
  ],
  [
    "Funcionalidade e características dos gêneros textuais oficiais: ofício, memorando, e-mail, carta comercial, aviso, e-mail etc.",
    3,
    3,
    "Baixa",
    2,
    "Clareza, concisão e objetividade da redação oficial | Objetividade no Manual de Redação da Presidência | Ofício: caráter prescritivo",
    "P15 Q59 | P15 Q60 | P16 Q6",
    2
  ],
  [
    "Concordância verbal e nominal.",
    3,
    3,
    "Baixa",
    3,
    "Concordância verbal em reescrita; também regência e vocabulário | Concordância verbal com haver impessoal | Concordância do verbo ser",
    "P05 Q6 | P13 Q22 | P18 Q19",
    3
  ],
  [
    "Progressão temática.",
    3,
    3,
    "Baixa",
    2,
    "Progressão e função dos parágrafos | Progressão temática | Continuidade temática",
    "P20 Q1 | P22 Q12 | P22 Q14",
    2
  ],
  [
    "Constituição e funcionalidade do Sujeito.",
    2,
    3,
    "Baixa",
    2,
    "Índice de indeterminação do sujeito | Identificação do sujeito posposto e comparação da função sintática; destaque verificado visualmente.",
    "P11 Q16 | P13 Q24",
    1
  ],
  [
    "Verbos que constituem predicado e verbos que não constituem predicado.",
    1,
    2,
    "Baixa",
    1,
    "Distinção entre verbo ser auxiliar da voz passiva e verbo de ligação.",
    "P11 Q15",
    1
  ]
];

const portugueseTotal = fgvPortugueseRows.reduce((sum, row) => sum + row[1], 0);
export const fgvPortugueseAudit: DisplaySubject = {
  name: "Língua Portuguesa",
  total: portugueseTotal,
  audited: true,
  compactNote: "22 cadernos · 353 ocorrências brutas · 335 diretamente compatíveis · 295 distintas compatíveis.",
  note: "Reauditoria: 22 cadernos, 77 páginas examinadas (76 com questões pertinentes e uma de transição), 353 ocorrências, 42 repetidas, 311 distintas: 295 diretamente compatíveis e 16 parciais. 335 ocorrências diretas e 18 parciais. 12 questões distintas reclassificadas (13 ocorrências). Gabaritos oficiais validados apenas parcialmente.",
  themes: fgvPortugueseRows.map(([title, questions, rawOccurrences, priority, books, focus, refs, contests]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / portugueseTotal,
    subtopics: [
      { title: "Subtópicos identificados", description: focus },
      { title: "Questões de referência", description: "Presente em " + contests + " de 13 concursos-ano. " + books + " cadernos representantes. " + refs },
      { title: "Critério de prioridade", description: "Alta: incidência mínima de 4% e presença em pelo menos 5 concursos-ano; média: incidência mínima de 1,5% e presença em pelo menos 3, sem atender ao critério de alta; baixa: demais. Prioridade orientativa, não exclusão do edital." },
    ],
  })),
};

// Adicionar novas matérias somente depois de auditadas, sem estimativas.
export const fgvGoSubjects: readonly { matter: number; subject: DisplaySubject }[] = [
  { matter: 202, subject: fgvPortugueseAudit },
];
export const fgvGoMap: IncidenceMap = {
  exams: 22,
  approximate: false,
  source: "FGV · Português reauditoria de 22 cadernos. Incidência por questões distintas; prioridades orientativas. Gabaritos oficiais validados parcialmente. Demais matérias aguardam auditoria.",
  subjects: fgvGoSubjects.map(({ subject }) => subject),
};

// Conserva a chave original e os IDs de conclusão do Bora Estudar.
export function findFgvTheme(matter: number, canonicalTitle: string) {
  const title = matter === 202 ? canonicalTitle.replace(/^5\.1\. /, "") : canonicalTitle;
  return fgvGoSubjects.find(item => item.matter === matter)?.subject.themes.find(theme => theme.title === title);
}
