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

// Fonte: fgv_administracao_publica_revisao_visual_mapa.csv e classificação individual.
// Mantém os 19 títulos do Anexo IV, incluindo itens sem ocorrência direta.
type AdministrationRow = readonly [title: string, distinct: number, raw: number, priority: Priority, books: number, focus: string, refs: string, contests: number, partial: number, studyFocus: string, rationale: string, overlap: number];
export const fgvAdministrationRows: readonly AdministrationRow[] = [
  [
    "Ferramentas de planejamento no setor público: planos; programas de governo; processo orçamentário; Plano Plurianual – PPA; Lei de Diretrizes Orçamentárias – LDO; Lei Orçamentária Anual – LOA.",
    57,
    58,
    "Alta",
    12,
    "Classificação institucional da despesa | Estágios da despesa e restos a pagar | Princípio da especificação orçamentária | Receitas e ingressos extraorçamentários | Classificação por elemento de despesa | Abertura de crédito especial | Emendas parlamentares ao projeto de LOA | Classificação da receita por natureza | Suprimento de fundos e prestação de contas | Encaminhamento da proposta orçamentária do Judiciário ao Executivo | Programas temáticos do planejamento público | Superávit financeiro e créditos adicionais | Suprimento de fundos e execução da despesa | Quadro de cotas da programação da despesa | Funções das unidades orçamentárias | Classificação da receita por natureza e origem | Classificação da ação orçamentária: atividade | Classificação de ação orçamentária de infraestrutura | Proposta orçamentária do Poder Judiciário e encaminhamento ao Executivo | Orçamento-programa e programação financeira | Princípios orçamentários | Esferas da LOA | Conteúdo da LDO | Classificação orçamentária da amortização da dívida | Princípios e contabilização de receitas e despesas orçamentárias | Créditos adicionais e excesso de arrecadação | LDO e objetivo fiscal | Classificação de despesas correntes e de capital | Despesas de exercícios anteriores e reconhecimento | Créditos adicionais e detalhamento da despesa | Plano Plurianual e ciclo orçamentário | Origens dos recursos públicos: patrimônio estatal e particular, transferências e ingressos temporários | Previsão da receita segundo LRF | Grupo de natureza da despesa orçamentária | Planejamento da despesa e licitação | Proposta orçamentária do Poder Judiciário: elaboração e encaminhamento | Instrumentos de planejamento: PPA | Modelos orçamentários | Plano Plurianual: vigência e iniciativa | Execução orçamentária e créditos | Revisão remuneratória e previsão orçamentária | LDO e anexo de riscos fiscais | Emendas do relator e princípios orçamentários | Vedação de despesa acima do crédito orçamentário | Iniciativa e vinculação orçamentária | Princípio da não afetação de receitas | Orçamento-programa: etapas da elaboração | LOA: princípio da exclusividade e operações de crédito | Créditos suplementares: condições de abertura | Emendas impositivas e aplicação de recursos em saúde | PPA: regionalização dos objetivos e programas | LDO: Anexo de Riscos Fiscais | Classificação programática da despesa: projetos | Receitas primárias e financeiras | Empenho e nota de empenho na execução da despesa",
    "P01 Q59 | P01 Q60 | P02 Q52 | P02 Q53 | P02 Q54 | P02 Q56 | P03 Q25 | P03 Q26 | P03 Q27 | P03 Q31 | P08 Q56 | P08 Q60 | P08 Q62 | P08 Q63 | P08 Q64 | P08 Q67 | P08 Q69 | P08 Q70 | P10 Q37 | P11 Q55 | P11 Q57 | P11 Q59 | P11 Q60 | P11 Q61 | P11 Q62 | P11 Q63 | P11 Q64 | P11 Q71 | P14 Q48 | P14 Q54 | P14 Q55 | P15 Q41 | P15 Q42 | P15 Q52 | P15 Q53 | P15 Q54 | P16 Q45 | P17 Q60 | P17 Q67 | P17 Q68 | P17 Q69 | P17 Q70 | P17 Q71 | P17 Q72 | P17 Q73 | P17 Q75 | P17 Q76 | P21 Q64 | P21 Q65 | P21 Q66 | P21 Q67 | P21 Q68 | P21 Q69 | P21 Q70 | P21 Q71 | P21 Q72 | P21 Q73",
    7,
    16,
    "PPA, LDO, LOA, programas, ciclo e princípios orçamentários, orçamento-programa, receitas e despesas, créditos adicionais, empenho, liquidação, pagamento e restos a pagar. LRF apenas quando vinculada ao edital; contabilidade patrimonial especializada separada.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    3
  ],
  [
    "Estado, Governo e Administração Pública.",
    14,
    14,
    "Alta",
    11,
    "Descentralização por serviços e desconcentração | Organização da administração e natureza das fundações públicas | Desconcentração na administração direta e descentralização para autarquia | Organização da administração direta e indireta | Autarquia e descentralização | Características dos órgãos públicos | Sociedade de economia mista e administração indireta | Empresa pública: natureza e organização administrativa | Estrutura administrativa: empresa sob controle acionário do Estado | Desconcentração e secretaria municipal | Desconcentração de órgãos públicos | Órgãos independentes e posição na estrutura estatal | Descentralização e autonomia das entidades da administração indireta | Classificação de órgãos: independentes",
    "P02 Q11 | P02 Q36 | P04 Q34 | P05 Q37 | P06 Q41 | P10 Q41 | P10 Q46 | P13 Q55 | P15 Q32 | P16 Q35 | P18 Q31 | P21 Q30 | P22 Q45 | P22 Q57",
    11,
    9,
    "Estado, governo, administração em sentido subjetivo e objetivo, órgãos e entidades, direta/indireta, centralização, descentralização e desconcentração; estudar junto ao Direito Administrativo.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    14
  ],
  [
    "Controles na administração pública.",
    12,
    12,
    "Alta",
    11,
    "Tutela e controle finalístico de ente descentralizado | Limites do controle judicial do mérito administrativo | Controle externo: registro dos atos de admissão pelo Tribunal de Contas | Controle judicial dos atos administrativos: anulação por ilegalidade e impossibilidade de revogação pelo Judiciário | Controle externo: competência do Tribunal de Contas sobre atos de pessoal | Controle interno e autotutela | Finalidades constitucionais do sistema de controle interno | Portal da Transparência como controle social | Controle legislativo de ato regulamentar exorbitante | Controle externo do Tribunal de Contas sobre edital de licitação | Controle interno: comunicação de irregularidade ao TCU | Controle judicial de atos discricionários",
    "P02 Q42 | P04 Q37 | P04 Q38 | P05 Q40 | P09 Q33 | P10 Q45 | P11 Q56 | P17 Q79 | P18 Q42 | P19 Q38 | P20 Q27 | P21 Q29",
    9,
    15,
    "Controle interno, externo e social, autotutela, controle legislativo/judicial, Tribunais de Contas, transparência como instrumento de controle.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    11
  ],
  [
    "Princípios e fundamentos da administração pública.",
    11,
    11,
    "Alta",
    8,
    "Impessoalidade e vedação à promoção pessoal | Princípios administrativos e consensualidade | Publicidade como requisito de eficácia dos atos | Impessoalidade na publicidade de projeto público | Princípios expressos do art. 37 da CF | Eficiência na prestação de serviços públicos | Publicidade institucional: finalidade e vedação de promoção pessoal | Publicidade institucional e impessoalidade | Eficiência e gestão de recursos públicos | Princípios expressos e implícitos; consensualidade | Economicidade e redução de gastos sem perda de qualidade",
    "P06 Q42 | P10 Q43 | P15 Q31 | P16 Q19 | P16 Q36 | P17 Q57 | P18 Q41 | P21 Q27 | P21 Q56 | P22 Q44 | P22 Q54",
    7,
    1,
    "Legalidade, impessoalidade, moralidade, publicidade, eficiência, economicidade e consensualidade; estudar junto a Direito Administrativo.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    9
  ],
  [
    "Transparência no setor público: Lei de acesso à informação (Lei nº 12.527, de 18 de novembro de 2011) e Lei da transparência (Lei nº 12.527, de 18 de novembro de 2011).",
    8,
    8,
    "Alta",
    4,
    "Transparência fiscal, participação popular e publicidade da execução | LAI: definição de informação sigilosa | LAI: tratamento de informações pessoais | Transparência pública e acesso à informação | Transparência ativa e passiva: LAI e LC 131 | Transparência fiscal: divulgação obrigatória do RGF | LAI: direito de acesso a resultados de inspeções e auditorias | LAI: proteção de informações pessoais e prazo de restrição",
    "P14 Q53 | P14 Q56 | P15 Q47 | P17 Q77 | P17 Q78 | P21 Q74 | P21 Q75 | P21 Q76",
    3,
    0,
    "LAI: transparência ativa/passiva, direito de acesso, informações pessoais, sigilo, publicidade da execução orçamentária e participação social.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    0
  ],
  [
    "O processo das políticas públicas.",
    7,
    7,
    "Alta",
    3,
    "Fases do ciclo de políticas públicas | Influência das instituições nas políticas públicas | Centralidade do Estado na formulação de políticas públicas | Avaliação e monitoramento de programas públicos | Problemas públicos e políticas formuladas para enfrentá-los | Arranjos institucionais e capacidades políticas/técnico-administrativas na implementação",
    "P08 Q53 | P08 Q54 | P08 Q55 | P08 Q61 | P17 Q58 | P17 Q59 | P21 Q62",
    3,
    0,
    "Problemas públicos, agenda, alternativas, tomada de decisão, implementação, monitoramento, avaliação, extinção e arranjos institucionais.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    0
  ],
  [
    "Planejamento estratégico no setor público e indicadores de desempenho.",
    6,
    7,
    "Alta",
    4,
    "Missão institucional no planejamento estratégico municipal | Análise SWOT e risco no planejamento estratégico | Gestão por resultados e planejamento estratégico público | Características do planejamento estratégico público | Indicadores de eficácia de serviço público digital: usabilidade | Planejamento estratégico situacional (PES)",
    "P11 Q47 | P11 Q48 | P14 Q22 | P15 Q34 | P21 Q57 | P21 Q63",
    3,
    64,
    "Missão, visão, diagnóstico SWOT, gestão por resultados, indicadores de eficiência/eficácia/efetividade, planejamento estratégico situacional. BSC genérico como prática complementar, sem incidência direta atribuída.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    0
  ],
  [
    "Governança: princípios da governança; fundamentos e governança pública.",
    6,
    6,
    "Alta",
    4,
    "Gestão de riscos e governança pública | Instâncias de governança segundo o TCU | Dimensões IFAC de governança pública | Governança pública e responsividade | Mecanismos de governança pública | Mecanismos de governança do TCU: liderança, estratégia e controle; gestão de riscos",
    "P02 Q38 | P02 Q39 | P02 Q40 | P08 Q58 | P17 Q61 | P21 Q59",
    4,
    1,
    "Princípios da governança, liderança, estratégia, controle, responsividade, instâncias, gestão de riscos, boas práticas TCU/IFAC.",
    "Frequência mínima de 4% e presença em pelo menos três concursos-ano.",
    0
  ],
  [
    "Parcerias público-privadas.",
    4,
    4,
    "Média",
    4,
    "Elementos comuns das modalidades de PPP | Cláusulas de contratos de PPP | Parcerias público-privadas | Finalidades das PPPs: infraestrutura, capital privado e eficiência",
    "P08 Q57 | P09 Q40 | P17 Q63 | P21 Q61",
    3,
    0,
    "Concessão patrocinada e administrativa, finalidade, requisitos, repartição de riscos, sociedade de propósito específico, cláusulas contratuais.",
    "Frequência mínima de 1,5% e presença em pelo menos dois concursos-ano.",
    0
  ],
  [
    "Accountability.",
    4,
    4,
    "Média",
    4,
    "Accountability, transparência e participação social | Conceito de accountability | Accountability societal | Accountability: informação, acesso e prestação de contas",
    "P11 Q54 | P15 Q48 | P17 Q80 | P21 Q60",
    4,
    0,
    "Prestação de contas e responsabilização, acesso à informação, participação cidadã, accountability vertical, horizontal e societal.",
    "Frequência mínima de 1,5% e presença em pelo menos dois concursos-ano.",
    0
  ],
  [
    "Paradigmas da Administração Pública e reformas administrativas.",
    1,
    1,
    "Média",
    1,
    "Paradigmas e reformas: Estado neoweberiano",
    "P17 Q66",
    1,
    0,
    "Patrimonialismo, burocracia, gerencialismo, nova governança pública, reformas brasileiras e Estado neoweberiano.",
    "Ajuste qualitativo: relevância no edital-alvo/histórico TJGO 2021 ou importância como fundamento; não equivale a alta frequência FGV.",
    0
  ],
  [
    "Nova gestão pública.",
    1,
    1,
    "Média",
    1,
    "Valores da Nova Gestão Pública",
    "P08 Q50",
    1,
    1,
    "Nova Gestão Pública, valores, resultados, flexibilização, eficiência e reforma gerencial/PDRAE.",
    "Ajuste qualitativo: relevância no edital-alvo/histórico TJGO 2021 ou importância como fundamento; não equivale a alta frequência FGV.",
    0
  ],
  [
    "Governabilidade.",
    1,
    1,
    "Média",
    1,
    "Governabilidade e accountability: distinção conceitual",
    "P17 Q62",
    1,
    0,
    "Capacidade política de governar, legitimidade, relação com governança e accountability.",
    "Ajuste qualitativo: relevância no edital-alvo/histórico TJGO 2021 ou importância como fundamento; não equivale a alta frequência FGV.",
    0
  ],
  [
    "Terceiro setor: organizações sociais e organizações da sociedade civil de interesse público.",
    1,
    1,
    "Média",
    1,
    "Organizações sociais: requisitos de qualificação e ato constitutivo (Lei 9.637)",
    "P11 Q79",
    1,
    2,
    "OS e OSCIP: qualificação, natureza jurídica, contratos de gestão e termos de parceria. Lei 13.019/2014 apenas como afinidade; não confundir regimes.",
    "Ajuste qualitativo: relevância no edital-alvo/histórico TJGO 2021 ou importância como fundamento; não equivale a alta frequência FGV.",
    1
  ],
  [
    "Administração pública burocrática.",
    1,
    1,
    "Média",
    1,
    "Separação público/privado e profissionalização da burocracia em oposição ao patrimonialismo",
    "P08 Q52",
    1,
    0,
    "Modelo burocrático, racionalidade legal, profissionalização, impessoalidade e separação público/privado.",
    "Ajuste qualitativo: relevância no edital-alvo/histórico TJGO 2021 ou importância como fundamento; não equivale a alta frequência FGV.",
    0
  ],
  [
    "17. Gestão por processos em organizações públicas.",
    0,
    0,
    "Média",
    0,
    "",
    "",
    0,
    17,
    "Mapeamento, modelagem, fluxogramas/BPMN, padronização, tempos, monitoramento e melhoria de processos em órgãos públicos. Afinidades de ferramentas da qualidade identificadas; nenhum item estrito.",
    "Ajuste qualitativo: relevância no edital-alvo/histórico TJGO 2021 ou importância como fundamento; não equivale a alta frequência FGV.",
    0
  ],
  [
    "Estado do bem-estar social.",
    0,
    0,
    "Média",
    0,
    "",
    "",
    0,
    0,
    "Estado de bem-estar social, direitos sociais, intervenção estatal e proteção social. Conteúdo previsto, sem questão direta identificada.",
    "Ajuste qualitativo: relevância no edital-alvo/histórico TJGO 2021 ou importância como fundamento; não equivale a alta frequência FGV.",
    0
  ],
  [
    "Burocracia e disfunções burocráticas.",
    0,
    0,
    "Baixa",
    0,
    "",
    "",
    0,
    0,
    "Formalismo excessivo, resistência à mudança, rigidez e demais disfunções burocráticas. Conteúdo previsto, sem questão direta identificada.",
    "Baixa incidência direta ou amostra concentrada/sem observação.",
    0
  ],
  [
    "Inovação no setor público.",
    0,
    0,
    "Baixa",
    0,
    "",
    "",
    0,
    3,
    "Inovação em serviços, processos e gestão pública, transformação digital e criação de valor público. Conteúdo previsto, sem questão direta identificada.",
    "Baixa incidência direta ou amostra concentrada/sem observação.",
    0
  ]
];

const administrationTotal = fgvAdministrationRows.reduce((sum, row) => sum + row[1], 0);
export const fgvAdministrationAudit: DisplaySubject = {
  name: "Noções de Administração Pública",
  total: administrationTotal,
  audited: true,
  compactNote: "22 cadernos · 270 ocorrências relacionadas · 136 diretamente compatíveis · 134 distintas compatíveis.",
  note: "22 cadernos; 1.560 questões na triagem geral; 96 páginas selecionadas inspecionadas visualmente. 270 ocorrências relacionadas, 7 repetidas, 263 distintas: 134 diretamente compatíveis e 129 parciais. 136 ocorrências diretas e 134 parciais. Gabaritos oficiais não validados independentemente; páginas fora da triagem não foram todas reinspecionadas visualmente.",
  auditSummary: "Planejamento e orçamento: 57 distintas, das quais 49 em provas de analista e 8 em provas de técnico. A concentração não deve determinar automaticamente a proporção de horas de estudo. Há 38 questões distintas com sobreposição registrada com outras disciplinas. Prioridades consideram incidência, dispersão e histórico TJGO 2021.",
  themes: fgvAdministrationRows.map(([title, questions, rawOccurrences, priority, books, focus, refs, contests, partial, studyFocus, rationale, overlap]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / administrationTotal,
    subtopics: [
      ...(focus ? [{ title: "Subtópicos identificados", description: focus }] : []),
      { title: "Foco de estudo", description: studyFocus },
      { title: "Questões de referência", description: questions > 0 ? "Presente em " + contests + " de 13 concursos-ano; " + books + " cadernos com ocorrência direta. " + refs : "Nenhuma questão diretamente compatível identificada. O conteúdo permanece no edital." },
      { title: "Critério de prioridade", description: rationale + " Questões distintas parcialmente compatíveis (fora do percentual): " + partial + ". Sobreposição registrada com outras matérias: " + overlap + "." + (title.startsWith("Ferramentas de planejamento") ? " Das 57 distintas, 49 são de provas de analista e 8 de técnico; não traduzir a incidência diretamente em horas de estudo." : "") },
    ],
  })),
};

// Fonte: fgv_direito_administrativo_mapa.csv e classificação individual revisada.
// Preserva os 16 agrupamentos do edital oficial de 2021 e os vínculos existentes.
type AdministrativeLawRow = readonly [title: string, distinct: number, raw: number, priority: Priority, books: number, focus: string, refs: string, contests: number, partial: number, studyFocus: string, rationale: string, overlapPublicAdministration: number];
export const fgvAdministrativeLawRows: readonly AdministrativeLawRow[] = [
  [
    "Lei nº 14.133, de 01 de abril de 2021.",
    21,
    22,
    "Alta",
    19,
    "Inexigibilidade para serviço técnico de treinamento | Transição legislativa e extinção da modalidade convite | Diálogo competitivo | Regime de transição da Lei 14.133 | Procedimento de manifestação de interesse na Lei 14.133 | Apuração conjunta de infrações na Lei de Licitações e Anticorrupção | Modalidade de licitação na Lei 14.133 | Critério de desempate na Lei 14.133 | Âmbito de aplicação da Lei 14.133 | Regras do edital de licitação e padronização | Procedimentos eletrônicos e presenciais de licitação | Dispensa para contratação de especialista para comissão de avaliação de critérios de técnica | Hipótese de inexigibilidade de licitação | Critérios de desempate na Lei 14.133 | Dispensa de licitação em serviços de engenharia | Agente de contratação e pregoeiro | Contratação direta e publicidade sob Lei 14.133 | Impedimentos e participação em consórcio na licitação | Modalidades pregão e concurso na Lei 14.133 | Contratação direta: distinção entre dispensa e inexigibilidade",
    "P01 Q35 | P02 Q48 | P02 Q49 | P03 Q35 | P04 Q41 | P06 Q46 | P07 Q42 | P08 Q31 | P09 Q41 | P10 Q40 | P11 Q76 | P13 Q60 | P14 Q59 | P15 Q43 | P16 Q34 | P18 Q34 | P18 Q38 | P20 Q33 | P21 Q80 | P22 Q46 | P22 Q56",
    12,
    0,
    "Lei 14.133/2021: princípios, fases, modalidades, contratação direta, hipóteses de dispensa e inexigibilidade, critérios de julgamento/desempate, edital, agentes de contratação e sanções; estudar redação vigente no novo edital.",
    "Incidência >=4% e presença em >=3 concursos-ano.",
    0
  ],
  [
    "Agentes públicos: agentes políticos e servidores públicos.",
    20,
    22,
    "Alta",
    15,
    "Reintegração e recondução de servidor estável | Reversão de servidor | Vedação de incorporação de vantagem de função de confiança | Reintegração do servidor | Investidura e posse de servidor | Reversão de servidor aposentado | Aproveitamento de servidor em disponibilidade | Recondução de servidor estável | Teto remuneratório de servidores estaduais | Espécies de agente público e estabilidade | Estabilidade e regime constitucional de servidor efetivo | Exercício de mandato eletivo de vereador por servidor efetivo e compatibilidade de horários | Acesso a cargos, funções de confiança, cargos em comissão e associação sindical | Disponibilidade de servidor estável após extinção do cargo | Recondução prevista no regime federal | Reversão segundo Lei 8.112 | Vitaliciedade de agentes políticos; distinção de estabilidade | Recondução de servidor após reintegração do ocupante anterior | Regime constitucional de agentes públicos e vedação de equiparação remuneratória | Cargo efetivo e cargo vitalício",
    "P01 Q38 | P02 Q12 | P02 Q15 | P03 Q33 | P04 Q14 | P04 Q15 | P06 Q29 | P08 Q12 | P10 Q36 | P10 Q39 | P11 Q73 | P16 Q33 | P16 Q39 | P19 Q32 | P20 Q21 | P20 Q34 | P21 Q31 | P21 Q35 | P22 Q47 | P22 Q53",
    11,
    63,
    "Espécies de agentes públicos, cargos e empregos, provimento e vacância, estabilidade/vitaliciedade, reintegração, recondução, reversão, direitos e deveres gerais; regras locais não extrapoladas.",
    "Incidência >=4% e presença em >=3 concursos-ano.",
    0
  ],
  [
    "Da Administração Pública: direta e indireta.",
    17,
    17,
    "Alta",
    12,
    "Entidades administrativas e desconcentração | Natureza e controle de fundações públicas | Órgãos administrativos e autarquias | Autorização legal para instituição de empresa pública | Administração direta e indireta; descentralização | Autarquia e personalidade de direito público | Características dos órgãos públicos | Sociedade de economia mista | Criação de entidades da administração indireta | Empresa sob controle acionário do Estado | Desconcentração administrativa | Criação de subsidiária de sociedade de economia mista | Classificação dos órgãos públicos: órgãos independentes | Descentralização e ausência de hierarquia nas entidades da administração indireta | Criação e extinção de órgãos públicos colegiados | Classificação de órgãos públicos quanto à posição estatal",
    "P02 Q11 | P02 Q36 | P04 Q34 | P05 Q33 | P05 Q37 | P06 Q41 | P10 Q41 | P10 Q46 | P13 Q55 | P15 Q32 | P16 Q35 | P18 Q31 | P19 Q33 | P21 Q30 | P22 Q45 | P22 Q51 | P22 Q57",
    11,
    1,
    "Administração direta e indireta, órgãos e entidades, desconcentração e descentralização, autarquias, fundações, empresas públicas e sociedades de economia mista.",
    "Incidência >=4% e presença em >=3 concursos-ano.",
    14
  ],
  [
    "Controle da Administração Pública.",
    15,
    15,
    "Alta",
    11,
    "Controle finalístico sobre entidade descentralizada | Limites do controle judicial do mérito | Controle de admissões pelo Tribunal de Contas | Controle externo e competência do Tribunal de Contas | Controle administrativo do Judiciário: revisão de PAD pelo CNJ | Controle interno da Administração Pública | Finalidades do controle interno constitucional | Controle administrativo do Judiciário: competência revisional disciplinar do CNJ | Portal da Transparência como instrumento de controle social | Controle social e fiscalização pela sociedade civil: accountability societal | Controle legislativo de ato regulamentar | Controle administrativo do Judiciário: revisão de arquivamento de PAD pelo CNJ | Controle externo de licitação pelo Tribunal de Contas | Controle interno e comunicação de irregularidade ao TCU | Controle judicial da discricionariedade, teoria dos motivos determinantes e desvio de finalidade",
    "P02 Q42 | P04 Q37 | P04 Q38 | P09 Q33 | P10 Q38 | P10 Q45 | P11 Q56 | P16 Q48 | P17 Q79 | P17 Q80 | P18 Q42 | P18 Q45 | P19 Q38 | P20 Q27 | P21 Q29",
    8,
    4,
    "Controle administrativo, interno, externo, judicial e legislativo; Tribunais de Contas, tutela/supervisão e limites do controle do mérito.",
    "Incidência >=4% e presença em >=3 concursos-ano.",
    12
  ],
  [
    "Contratos administrativos: formalização e espécies.",
    13,
    13,
    "Alta",
    10,
    "Características e cláusulas dos contratos | Responsabilidade trabalhista em contrato administrativo | Suspensão de contrato e direitos do contratado | Contrato para ampliação de autonomia gerencial, orçamentária e financeira de órgão público | Fato do príncipe e equilíbrio econômico-financeiro | Modalidades de parceria público-privada e elementos comuns | Cláusulas dos contratos de parceria público-privada | Meios alternativos de resolução de litígios em contratos administrativos | Meios alternativos de resolução de controvérsias contratuais | Convocação de licitantes remanescentes e celebração do contrato | Fiscalização e acompanhamento contratual | Ordem cronológica de pagamentos contratuais | Nulidade de contrato administrativo e análise de interesse público segundo Lei 14.133",
    "P02 Q44 | P02 Q45 | P02 Q46 | P06 Q39 | P07 Q41 | P08 Q57 | P09 Q40 | P09 Q46 | P13 Q68 | P14 Q60 | P15 Q44 | P16 Q40 | P22 Q49",
    8,
    4,
    "Formalização, espécies, cláusulas exorbitantes, alteração/extinção, equilíbrio econômico-financeiro, execução, fiscalização, nulidade e resolução de controvérsias.",
    "Incidência >=4% e presença em >=3 concursos-ano.",
    2
  ],
  [
    "Princípios de Direito Administrativo.",
    11,
    11,
    "Alta",
    8,
    "Impessoalidade e vedação de promoção pessoal | Princípios implícitos e consensualidade administrativa | Publicidade como requisito de eficácia do ato | Impessoalidade na publicidade institucional | Princípios expressos no art. 37 da CF | Eficiência na prestação de serviços públicos | Publicidade institucional e vedação à promoção pessoal | Publicidade institucional e impessoalidade | Princípio da eficiência na gestão de recursos | Princípios expressos e implícitos: consensualidade, juridicidade e segurança jurídica | Princípio da economicidade",
    "P06 Q42 | P10 Q43 | P15 Q31 | P16 Q19 | P16 Q36 | P17 Q57 | P18 Q41 | P21 Q27 | P21 Q56 | P22 Q44 | P22 Q54",
    7,
    1,
    "Princípios expressos e implícitos: legalidade, impessoalidade, moralidade, publicidade, eficiência, supremacia/indisponibilidade do interesse público, economicidade, segurança jurídica.",
    "Incidência >=4% e presença em >=3 concursos-ano.",
    11
  ],
  [
    "Atos Administrativos: elementos e atributos.",
    5,
    5,
    "Alta",
    4,
    "Imperatividade dos atos administrativos | Autoexecutoriedade dos atos administrativos | Autoexecutoriedade de ato administrativo em situação de urgência | Elementos discricionários do ato administrativo: motivo e objeto | Imperatividade e autoexecutoriedade na aplicação de multa",
    "P02 Q43 | P05 Q36 | P18 Q32 | P22 Q43 | P22 Q48",
    4,
    0,
    "Elementos (competência, finalidade, forma, motivo e objeto) e atributos (presunção, imperatividade, autoexecutoriedade, tipicidade).",
    "Incidência >=4% e presença em >=3 concursos-ano.",
    0
  ],
  [
    "Anulação, revogação e convalidação dos atos administrativos Competência.",
    4,
    4,
    "Média",
    4,
    "Extinção de ato administrativo | Anulação e revogação pelo Poder Judiciário | Motivação da invalidação de atos administrativos pela LINDB | Decadência do poder de autotutela, anulação de ato favorável e má-fé",
    "P04 Q36 | P05 Q40 | P07 Q40 | P21 Q78",
    4,
    0,
    "Anulação, revogação, convalidação e competência, limites da autotutela e vícios sanáveis/insanáveis.",
    "Incidência >=1,5% e presença em >=2 concursos-ano.",
    1
  ],
  [
    "Classificações e espécies dos atos administrativos.",
    3,
    3,
    "Média",
    2,
    "Espécies de atos administrativos | Espécies de atos normativos: decretos autônomo e executivo | Regimento interno como ato normativo",
    "P16 Q37 | P22 Q50 | P22 Q55",
    2,
    0,
    "Classificações dos atos administrativos, espécies normativas, ordinatórias, negociais, enunciativas e punitivas; atos vinculados/discricionários.",
    "Incidência >=1,5% e presença em >=2 concursos-ano.",
    0
  ],
  [
    "Processos administrativos.",
    3,
    3,
    "Média",
    3,
    "Motivação por remissão em processo administrativo | Decisão coordenada no processo administrativo | Forma, prazo e horário dos atos do processo administrativo",
    "P01 Q31 | P03 Q34 | P13 Q65",
    3,
    15,
    "Processo administrativo, motivação, contraditório, ampla defesa, formalidades, prazos, decisão e revisão; distinguir regras gerais e estatutos locais.",
    "Incidência >=1,5% e presença em >=2 concursos-ano.",
    0
  ],
  [
    "Licitação.",
    1,
    1,
    "Média",
    1,
    "Modalidade licitatória de alienação de bem imóvel: leilão",
    "P21 Q79",
    1,
    0,
    "Licitação: finalidade, princípios, modalidades, procedimento e distinção entre dispensa e inexigibilidade em nível geral.",
    "Ajuste qualitativo: fundamento, relevância para o conteúdo oficial ou conexão com tema frequente; não representa alta frequência observada.",
    0
  ],
  [
    "Organizações sociais.",
    1,
    1,
    "Média",
    1,
    "Requisitos estatutários de qualificação de organização social",
    "P11 Q79",
    1,
    2,
    "Organizações sociais: qualificação, requisitos, natureza jurídica e contrato de gestão; diferenciar OSC e OSCIP.",
    "Ajuste qualitativo: fundamento, relevância para o conteúdo oficial ou conexão com tema frequente; não representa alta frequência observada.",
    1
  ],
  [
    "Prescrição administrativa.",
    1,
    1,
    "Média",
    1,
    "Prescrição administrativa disciplinar: prazo associado à penalidade",
    "P03 Q11",
    1,
    2,
    "Prescrição administrativa: prazos e efeitos no âmbito administrativo; não confundir com prescrição de ação judicial de improbidade.",
    "Ajuste qualitativo: fundamento, relevância para o conteúdo oficial ou conexão com tema frequente; não representa alta frequência observada.",
    0
  ],
  [
    "Recursos administrativos: critérios e prazos.",
    1,
    1,
    "Média",
    1,
    "Recurso contra anulação de licitação: cabimento e prazo na Lei 14.133",
    "P16 Q31",
    1,
    3,
    "Cabimento, legitimidade, critérios e prazos de recursos administrativos, inclusive recurso licitatório quando objeto central.",
    "Ajuste qualitativo: fundamento, relevância para o conteúdo oficial ou conexão com tema frequente; não representa alta frequência observada.",
    0
  ],
  [
    "Lei n. 8.666/93.",
    0,
    0,
    "Baixa",
    0,
    "",
    "",
    0,
    0,
    "Lei 8.666/93 conforme o edital histórico de 2021; não presumir repetição no novo edital. Separar questões da lei antiga e transição da Lei 14.133.",
    "Incidência direta baixa ou concentrada; conteúdo permanece no edital.",
    0
  ],
  [
    "Regime Jurídico-Administrativo.",
    0,
    0,
    "Média",
    0,
    "",
    "",
    0,
    23,
    "Regime jurídico-administrativo: prerrogativas e sujeições, supremacia e indisponibilidade; poderes e responsabilidade civil como afinidades, não contabilizados automaticamente como incidência direta.",
    "Ajuste qualitativo: fundamento, relevância para o conteúdo oficial ou conexão com tema frequente; não representa alta frequência observada.",
    0
  ]
];

const administrativeLawTotal = fgvAdministrativeLawRows.reduce((sum, row) => sum + row[1], 0);
export const fgvAdministrativeLawAudit: DisplaySubject = {
  name: "Noções de Direito Administrativo",
  total: administrativeLawTotal,
  audited: true,
  compactNote: "22 cadernos · 251 ocorrências relacionadas · 119 diretamente compatíveis · 116 distintas compatíveis.",
  note: "22 cadernos; 1.560 questões na triagem geral; 118 páginas selecionadas inspecionadas visualmente (110 de início e 8 de continuação/transição). 251 ocorrências relacionadas, 17 repetidas, 234 distintas: 116 diretamente compatíveis e 118 parciais. 119 ocorrências diretas e 132 parciais. Gabaritos oficiais não validados independentemente; páginas fora da triagem não foram todas reinspecionadas visualmente.",
  auditSummary: "Lei 14.133/2021 e contratos administrativos: 34 questões distintas. Há 41 questões distintas diretamente compatíveis também com Administração Pública; não são questões adicionais na base global. A incidência direta exclui conteúdos apenas afins, como improbidade, poderes administrativos e responsabilidade civil, quando não correspondem a assunto expresso do edital. Prioridades orientativas consideram frequência, dispersão e relevância qualitativa.",
  themes: fgvAdministrativeLawRows.map(([title, questions, rawOccurrences, priority, books, focus, refs, contests, partial, studyFocus, rationale, overlap]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / administrativeLawTotal,
    subtopics: [
      ...(focus ? [{ title: "Subtópicos identificados", description: focus }] : []),
      { title: "Foco de estudo", description: studyFocus },
      { title: "Questões de referência", description: questions > 0 ? "Presente em " + contests + " de 13 concursos-ano; " + books + " cadernos com ocorrência direta. " + refs : "Nenhuma questão diretamente compatível identificada. O conteúdo permanece no edital histórico." },
      { title: "Critério de prioridade", description: rationale + " Questões distintas parcialmente compatíveis (fora do percentual): " + partial + ". Questões distintas também compatíveis com Administração Pública: " + overlap + "." },
    ],
  })),
};

// Adicionar novas matérias somente depois de auditadas, sem estimativas.
export const fgvGoSubjects: readonly { matter: number; subject: DisplaySubject }[] = [
  { matter: 202, subject: fgvPortugueseAudit },
  { matter: 201, subject: fgvAdministrationAudit },
  { matter: 203, subject: fgvAdministrativeLawAudit },
];
export const fgvGoMap: IncidenceMap = {
  exams: 22,
  approximate: false,
  source: "FGV · 22 cadernos. Português, Administração Pública e Direito Administrativo revisados. Incidência por questões distintas; prioridades orientativas. Gabaritos: validação parcial em Português, não realizada nas outras duas matérias. Demais matérias aguardam auditoria.",
  subjects: fgvGoSubjects.map(({ subject }) => subject),
};

// Conserva a chave original e os IDs de conclusão do Bora Estudar.
export function findFgvTheme(matter: number, canonicalTitle: string) {
  const title = matter === 202 ? canonicalTitle.replace(/^5\.1\. /, "") : canonicalTitle;
  return fgvGoSubjects.find(item => item.matter === matter)?.subject.themes.find(theme => theme.title === title);
}
