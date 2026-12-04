import type { Subject, Theme } from "./incidence-data";

// Fonte única da auditoria TJGO / Verbena, usada no Mapa de Incidência e no Edital Verticalizado.
export type Priority = "Alta" | "Média" | "Baixa" | "Não observado";
export type DisplayTheme = Theme & { rawOccurrences?: number; priority?: Priority };
export type DisplaySubject = Omit<Subject, "themes"> & { themes: DisplayTheme[]; audited?: boolean; auditSummary?: string; compactNote?: string };
// Reauditoria de Português: verbena_portugues_reauditoria_mapa.csv.
// Contagens brutas excluem a cópia digital P09; títulos e IDs permanecem estáveis.
export const portugueseAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Leitura e análise de textos de diferentes gêneros textuais.",
    17,
    86,
    "Alta",
    "P01Q01 | P01Q05 | P06Q01 | P06Q02 | P13Q01 | P13Q02 | P13Q06 | P13Q07 | P16Q01 | P16Q06 | P36Q01 | P36Q02 | P36Q04 | P36Q05 | P36Q09 | P36Q11 | P36Q12",
    "Tema central de relato sobre gerações; Finalidade informativa e função social do texto; Função social de texto informativo-opinativo; Compreensão de informação sobre gerações; Identificação do gênero artigo; Compreensão da mudança de opinião da autora; Tema principal de texto sobre turismo espacial; Identificação do gênero notícia; Motivação de fato noticiado; Compreensão de relação causal explicitada na notícia; Compreensão da estratégia argumentativa inicial; Compreensão de tese e relação argumentativa; Identificação de interlocutor; Compreensão de informações explícitas; Relação entre texto informativo e campanha institucional; Função social da certidão de nascimento; Autenticidade do documento a partir de sua composição."
  ],
  [
    "Organização da frase: Processos de coordenação e de subordinação.",
    6,
    35,
    "Alta",
    "P01Q07 | P06Q07 | P11Q03 | P13Q08 | P16Q03 | P16Q10",
    "Coordenação assindética: adição e sequencialidade; Oração subordinada substantiva apositiva; Relação semântica de concessão; Oração subordinada adjetiva restritiva; Oração subordinada adverbial causal."
  ],
  [
    "Pontuação.",
    5,
    33,
    "Alta",
    "P01Q08 | P13Q03 | P13Q05 | P16Q09 | P36Q08",
    "Função das aspas para neologismo; Aspas para marcar gíria; Vírgula e inversão da ordem direta; Vírgula: inversão da ordem direta por oração adverbial anteposta; Pontuação estilística e fragmentação de período."
  ],
  [
    "Mecanismos de produção de sentidos nos textos: polissemia, ironia, comparação, ambiguidade, citação, inferência, pressuposto.",
    5,
    34,
    "Alta",
    "P01Q06 | P06Q05 | P11Q01 | P16Q04 | P36Q14",
    "Modalização epistêmica e indícios de evidência; Inferência da leitura sobre uso de celular; Inferência sobre ritmo de participação política; Inferência da autoria de discurso direto (gabarito oficial B); Pressuposto a partir de campos de filiação."
  ],
  [
    "Organização do texto: Fatores de textualidade (coesão, coerência, intertextualidade, informatividade, intencionalidade, aceitabilidade, situacionalidade).",
    4,
    33,
    "Alta",
    "P01Q03 | P06Q04 | P11Q05 | P16Q08",
    "Coesão referencial anafórica pelo demonstrativo; Elipse na retomada do referente; Elipse de formas verbais em campanha; Coesão anafórica pelo demonstrativo."
  ],
  [
    "Linguagem verbal e não-verbal.",
    4,
    33,
    "Alta",
    "P01Q09 | P06Q09 | P11Q04 | P36Q15",
    "Interpretação de charge e quebra de expectativa; Integração de imagem e texto em charge; Finalidade de campanha com linguagem verbal e visual; Interpretação de imagem: segurança dos dados."
  ],
  [
    "Sequências textuais: descritiva, narrativa, argumentativa, injuntiva, dialogal.",
    4,
    32,
    "Alta",
    "P01Q02 | P13Q04 | P16Q02 | P36Q07",
    "Identificação de sequência narrativa; Sequência dialogal; Sequência narrativa em notícia; Sequência dialogal e intenção comunicativa."
  ],
  [
    "Ortografia oficial. Fonemas. Acentuação gráfica.",
    3,
    4,
    "Média",
    "P13Q09 | P16Q05 | P16Q07",
    "Acento grave indicativo de crase; Acentuação de palavra proparoxítona."
  ],
  [
    "Classes de palavras.",
    2,
    30,
    "Média",
    "P01Q10 | P06Q06",
    "Interjeições e seus valores expressivos; Adjetivo e função de predicativo do sujeito."
  ],
  [
    "Significados contextuais das expressões linguísticas.",
    2,
    6,
    "Média",
    "P06Q08 | P36Q03",
    "Equivalência semântica de locução adverbial; Valor contextual de expressão figurada."
  ],
  [
    "Formação das palavras. Composição, derivação.",
    2,
    3,
    "Média",
    "P11Q02 | P36Q06",
    "Derivação nominal: paridade; Formação de palavra: elemento metria."
  ],
  [
    "Uso dos pronomes.",
    1,
    2,
    "Média",
    "P13Q10",
    "Identificação de pronome pessoal em coesão referencial."
  ],
  [
    "Tipos de argumento.",
    1,
    4,
    "Baixa",
    "P06Q03",
    "Argumentação por comparação."
  ],
  [
    "Variação linguística: estilística, sociocultural, geográfica, histórica.",
    1,
    4,
    "Baixa",
    "P06Q10",
    "Registro informal."
  ],
  [
    "Características dos diferentes discursos (jornalístico, político, acadêmico, publicitário, literário, científico, etc.).",
    1,
    2,
    "Baixa",
    "P36Q10",
    "Objetividade e acessibilidade da linguagem institucional."
  ],
  [
    "Funcionalidade e características dos gêneros textuais oficiais: ofício, memorando, e-mail, carta comercial, aviso, e-mail etc.",
    1,
    2,
    "Baixa",
    "P36Q13",
    "Concisão em gênero oficial."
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

const portugueseReviewMeta = [
  {
    "title": "Leitura e análise de textos de diferentes gêneros textuais.",
    "applications": 4,
    "blocks": 5,
    "rationale": "Incidência ≥4% e presença em pelo menos três aplicações distintas.",
    "complementary": 4,
    "complementaryRefs": "P27Q40 | P27Q58 | P27Q59 | P27Q60"
  },
  {
    "title": "Organização da frase: Processos de coordenação e de subordinação.",
    "applications": 4,
    "blocks": 5,
    "rationale": "Incidência ≥4% e presença em pelo menos três aplicações distintas.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Pontuação.",
    "applications": 4,
    "blocks": 4,
    "rationale": "Incidência ≥4% e presença em pelo menos três aplicações distintas.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Mecanismos de produção de sentidos nos textos: polissemia, ironia, comparação, ambiguidade, citação, inferência, pressuposto.",
    "applications": 4,
    "blocks": 5,
    "rationale": "Incidência ≥4% e presença em pelo menos três aplicações distintas.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Organização do texto: Fatores de textualidade (coesão, coerência, intertextualidade, informatividade, intencionalidade, aceitabilidade, situacionalidade).",
    "applications": 3,
    "blocks": 4,
    "rationale": "Incidência ≥4% e presença em pelo menos três aplicações distintas.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Linguagem verbal e não-verbal.",
    "applications": 3,
    "blocks": 4,
    "rationale": "Incidência ≥4% e presença em pelo menos três aplicações distintas.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Sequências textuais: descritiva, narrativa, argumentativa, injuntiva, dialogal.",
    "applications": 4,
    "blocks": 4,
    "rationale": "Incidência ≥4% e presença em pelo menos três aplicações distintas.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Ortografia oficial. Fonemas. Acentuação gráfica.",
    "applications": 2,
    "blocks": 2,
    "rationale": "Incidência ≥1,5% e presença em pelo menos duas aplicações distintas, sem atingir o critério de alta.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Classes de palavras.",
    "applications": 1,
    "blocks": 2,
    "rationale": "Duas versões independentes do bloco de março, embora na mesma data de aplicação.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Significados contextuais das expressões linguísticas.",
    "applications": 2,
    "blocks": 2,
    "rationale": "Incidência ≥1,5% e presença em pelo menos duas aplicações distintas, sem atingir o critério de alta.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Formação das palavras. Composição, derivação.",
    "applications": 2,
    "blocks": 2,
    "rationale": "Incidência ≥1,5% e presença em pelo menos duas aplicações distintas, sem atingir o critério de alta.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Uso dos pronomes.",
    "applications": 1,
    "blocks": 1,
    "rationale": "Uma questão direta e presença secundária em outros grupos de coesão.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Tipos de argumento.",
    "applications": 1,
    "blocks": 1,
    "rationale": "Pouca ocorrência e dispersão limitada na amostra.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Variação linguística: estilística, sociocultural, geográfica, histórica.",
    "applications": 1,
    "blocks": 1,
    "rationale": "Pouca ocorrência e dispersão limitada na amostra.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Características dos diferentes discursos (jornalístico, político, acadêmico, publicitário, literário, científico, etc.).",
    "applications": 1,
    "blocks": 1,
    "rationale": "Pouca ocorrência e dispersão limitada na amostra.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Funcionalidade e características dos gêneros textuais oficiais: ofício, memorando, e-mail, carta comercial, aviso, e-mail etc.",
    "applications": 1,
    "blocks": 1,
    "rationale": "Pouca ocorrência e dispersão limitada na amostra.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Concordância verbal e nominal.",
    "applications": 0,
    "blocks": 0,
    "rationale": "Sem ocorrência principal observada; item permanece no edital.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Regência dos nomes e dos verbos.",
    "applications": 0,
    "blocks": 0,
    "rationale": "Sem ocorrência principal observada; item permanece no edital.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Tempos e modos verbais.",
    "applications": 0,
    "blocks": 0,
    "rationale": "Sem ocorrência principal observada; item permanece no edital.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Constituição e funcionalidade do Sujeito.",
    "applications": 0,
    "blocks": 0,
    "rationale": "Sem ocorrência principal observada; item permanece no edital.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Verbos que constituem predicado e verbos que não constituem predicado.",
    "applications": 0,
    "blocks": 0,
    "rationale": "Sem ocorrência principal observada; item permanece no edital.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "Progressão temática.",
    "applications": 0,
    "blocks": 0,
    "rationale": "Sem ocorrência principal observada; item permanece no edital.",
    "complementary": 0,
    "complementaryRefs": ""
  },
  {
    "title": "5.1. Variação entre modalidades da língua (fala e escrita). Norma e uso.",
    "applications": 0,
    "blocks": 0,
    "rationale": "Sem ocorrência principal observada; item permanece no edital.",
    "complementary": 0,
    "complementaryRefs": ""
  }
];

export const portugueseAudit: DisplaySubject = {
  name: "Língua Portuguesa",
  total: 59,
  audited: true,
  compactNote: "40 arquivos · 39 cadernos distintos (37 com Português) · 370 ocorrências · 343 diretas · 59 distintas compatíveis.",
  note: "Reauditoria: triagem textual de 678 páginas e 2.460 questões de 40 arquivos; P08/P09 são cópias digitais idênticas. Conferência visual de 92 páginas pertinentes, com 31 imagens distintas e 61 reproduções idênticas verificadas. Comparação dos enunciados e alternativas das 380 ocorrências originais de Português; após excluir a cópia, 370 ocorrências, 310 repetições, 60 grupos distintos (59 diretamente compatíveis e 1 parcial). Gabaritos finais consultados de dez cadernos, cobrindo os seis blocos representantes; não validados de todos os cadernos. Páginas fora do recorte temático não passaram todas por leitura visual integral.",
  auditSummary: "Seis blocos de Português, cinco aplicações, dois tribunais. Leitura e análise de textos liderou os seis testes de exclusão de um bloco (22,73% a 31,48%). P16 Q04 reclassificada de fatores de textualidade para mecanismos de produção de sentidos (inferência). Quatro questões complementares de Comunicação Social ficam fora do denominador de 59 para evitar viés de cargo especializado. Prioridades orientativas: alta a partir de 4% e três aplicações; média a partir de 1,5% e duas aplicações, com ajustes qualitativos para classes de palavras e pronomes. Representatividade moderada.",
  themes: portugueseAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => {
    const detail = portugueseReviewMeta.find(item => item.title === title)!;
    return {
      title, questions, rawOccurrences, priority, percent: 100 * questions / 59,
      subtopics: [
        { title: questions ? "Foco de estudo e questões de referência" : "Conteúdo previsto no edital", description: questions ? focus + " Referências representativas: " + refs + "." : focus + " Nenhuma ocorrência principal identificada nesta seleção; isso não exclui a possibilidade de cobrança." },
        { title: "Critério de prioridade", description: detail.rationale + " Presente em " + detail.applications + " de 5 aplicações distintas e " + detail.blocks + " de 6 blocos." },
        ...(detail.complementary ? [{ title: "Questões complementares — fora da incidência", description: "Quatro questões de Comunicação Social sobre notícia, reportagem, crônica e charge jornalística. Referências: " + detail.complementaryRefs + ". Não integram os percentuais da base comum." }] : []),
      ],
    };
  }),
};

// Consolidação de Administração Pública: mesma metodologia de Português,
// com prioridade recomendada ajustada à prova-alvo de 2021.
// Reauditoria de Administração Pública: verbena_administracao_reauditoria_mapa.csv.
// Preserva os títulos e os identificadores de conclusão; questões compartilhadas entre disciplinas não são independentes.
export const administrationAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "17. Gestão por processos em organizações públicas.",
    15,
    15,
    "Média",
    "1:33 | 1:34 | 1:35 | 1:36 | 1:38 | 1:39 | 1:40 | 1:41 | 1:42 | 1:43 | 1:44 | 2:49 | 30:54 | 30:56 | 32:55",
    "Mapeamento, modelagem, BPMN, fluxogramas, KPIs, melhoria e mudança de processos; Estrutura por processos e colaboração interfuncional; Informatização de processos no setor público; Previsibilidade e consistência das decisões com gestão por processos; Mineração de processos aplicada à análise e alinhamento de processos (gabarito A); Gráficos de controle estatístico de processo (CEP); Indicadores (KPIs) e avaliação do valor agregado dos processos; Fluxogramas interfuncionais; Fluxogramas funcional e físico: fluxo de informações e localização espacial; Análise crítica de tempos de processo pela linha do tempo; Cartas de controle: variação de processos; Resistência organizacional e engajamento na gestão de mudanças; BPMN: evento de mensagem e evento de sinal; Kaizen: melhoria contínua; Fluxogramas: representação de processos; Seis Sigma e melhoria contínua de processos."
  ],
  [
    "Ferramentas de planejamento no setor público: planos; programas de governo; processo orçamentário; Plano Plurianual – PPA; Lei de Diretrizes Orçamentárias – LDO; Lei Orçamentária Anual – LOA.",
    12,
    13,
    "Alta",
    "11:33 | 12:1 | 16:44 | 16:53 | 16:54 | 24:54 | 25:60 | 26:46 | 26:55 | 36:28 | 37:59 | 40:41",
    "PPA, LDO, LOA, classificação e etapas de receitas e despesas, restos a pagar, plano/programa/projeto; PPA: diretrizes, objetivos e metas; LOA: dívida pública e dotações; Classificação de despesas orçamentárias correntes; Execução orçamentária: estágios da despesa e restos a pagar; Receita orçamentária: etapas; LDO: metas, prioridades e diretrizes fiscais; LOA: três esferas orçamentárias; Classificação da receita orçamentária corrente; LOA: orçamento fiscal; Prazos de tramitação da LDO na Constituição de Goiás; Distinção entre plano, programa e projeto de política pública."
  ],
  [
    "Transparência no setor público: Lei de acesso à informação (Lei nº 12.527, de 18 de novembro de 2011) e Lei da transparência (Lei nº 12.527, de 18 de novembro de 2011).",
    9,
    34,
    "Alta",
    "1:23 | 6:23 | 11:17 | 13:28 | 28:57 | 28:58 | 36:39 | 37:56 | 37:57",
    "LAI: extravio, prazo, sigilo, custos, autenticidade, linguagem clara e direitos de acesso; LAI: extravio de informação; LAI: prazos de classificação e sigilo; Gratuidade da informação e ressarcimento de custos de reprodução; LAI: prazo de atendimento do pedido; LAI: direito de acesso e orientação; Acesso a informações sobre violações de direitos humanos; vedação de restrição; LAI: conceitos e atributos da informação; LAI: dever de garantir acesso."
  ],
  [
    "Controles na administração pública.",
    8,
    9,
    "Alta",
    "8:32 | 8:37 | 13:22 | 14:38 | 16:41 | 26:44 | 26:56 | 38:29",
    "Controle interno, externo, judicial, CNJ, TCU, autotutela e prestação de contas; Fiscalização administrativa, financeira e disciplinar pelo CNJ; Autotutela administrativa: anulação e revogação; Termo de ajustamento de gestão e controle interno; Controle judicial da legalidade dos atos discricionários; Controle externo do orçamento do Distrito Federal; Prestação de contas e tomada de contas no suprimento de fundos; Parecer prévio do TCU sobre as contas presidenciais; Finalidades do sistema de controle interno."
  ],
  [
    "Estado, Governo e Administração Pública.",
    7,
    7,
    "Alta",
    "8:38 | 12:7 | 14:36 | 37:44 | 37:45 | 37:47 | 38:37",
    "Estado, governo, administração direta e indireta; órgãos e autarquias; Autarquias e administração indireta; Conceito e características da autarquia; Administração Pública em sentido subjetivo; Conceitos de Estado, governo e administração; Administração pública como executora de serviços e atos; Organização da administração pública: atuação por órgãos; Criação legal dos órgãos públicos."
  ],
  [
    "Planejamento estratégico no setor público e indicadores de desempenho.",
    5,
    6,
    "Média",
    "1:37 | 30:34 | 30:35 | 30:58 | 36:29",
    "Valores, BSC, SWOT, diretrizes e indicadores; Planejamento estratégico orientado a resultados; Diretrizes estratégicas: valores; Balanced Scorecard: perspectivas e mensuração do desempenho; Matriz SWOT: forças, fraquezas, oportunidades e ameaças; Diretriz estratégica na Estratégia Nacional do Poder Judiciário (Resolução CNJ 325/2020)."
  ],
  [
    "Princípios e fundamentos da administração pública.",
    5,
    14,
    "Alta",
    "1:28 | 16:29 | 37:36 | 37:46 | 38:23",
    "Legalidade, impessoalidade, publicidade, eficiência e demais princípios; Legalidade administrativa; Eficiência na prestação de serviços públicos; Impessoalidade e publicidade institucional; Princípio da eficiência; Princípios expressos do artigo 37 da Constituição."
  ],
  [
    "Terceiro setor: organizações sociais e organizações da sociedade civil de interesse público.",
    4,
    4,
    "Alta",
    "11:35 | 37:48 | 37:49 | 37:52",
    "OS, OSCIP, qualificação, contrato de gestão, termo de parceria; Qualificação e requisitos estatutários de OS; Organizações sociais: natureza jurídica privada e qualificação; Organizações sociais: contrato de gestão; OSCIP: termo de parceria."
  ],
  [
    "Governança: princípios da governança; fundamentos e governança pública.",
    3,
    3,
    "Alta",
    "11:20 | 11:34 | 37:58",
    "Governança pública, gestão de riscos, controles internos e execução das decisões; Governança das contratações: gestão de riscos e controles internos; Gestão de riscos na política de governança pública; Governança: condições financeiras e administrativas de execução das decisões."
  ],
  [
    "O processo das políticas públicas.",
    3,
    3,
    "Alta",
    "25:58 | 37:51 | 37:54",
    "Ciclo, formulação e implementação; modelos top-down e bottom-up; Dimensão interacional do ciclo de políticas públicas (gabarito D); Ciclo de políticas públicas: formulação; Implementação de políticas públicas: modelos."
  ],
  [
    "Administração pública burocrática.",
    2,
    2,
    "Alta",
    "37:53 | 37:60",
    "Weber, racionalidade legal e características da burocracia; Modelo burocrático: dominação racional-legal; Modelo burocrático: origem e características."
  ],
  [
    "Parcerias público-privadas.",
    2,
    2,
    "Média",
    "11:32 | 25:41",
    "Concessões administrativa e patrocinada; Modalidades de PPP: concessão administrativa; Modalidades de PPP."
  ],
  [
    "Accountability.",
    1,
    1,
    "Média",
    "25:59",
    "Answerability, enforcement e responsabilização; Accountability: answerability e enforcement."
  ],
  [
    "Estado do bem-estar social.",
    1,
    1,
    "Média",
    "37:43",
    "Proteção social e universalidade; Características do Estado de bem-estar social."
  ],
  [
    "Nova gestão pública.",
    1,
    1,
    "Alta",
    "37:55",
    "Gestão por resultados e controle a posteriori; Administração gerencial: controle a posteriori dos resultados."
  ],
  [
    "Paradigmas da Administração Pública e reformas administrativas.",
    1,
    1,
    "Alta",
    "37:50",
    "PDRAE, publicização, evolução dos modelos; Reforma do Estado: publicização e terceiro setor."
  ],
  [
    "Burocracia e disfunções burocráticas.",
    0,
    0,
    "Média",
    "",
    "Formalismo, rigidez e disfunções do modelo burocrático."
  ],
  [
    "Governabilidade.",
    0,
    0,
    "Média",
    "",
    "Condições políticas de governar; distinção da governança."
  ],
  [
    "Inovação no setor público.",
    0,
    0,
    "Baixa",
    "",
    "Inovação em serviços e processos no setor público."
  ]
];

const administrationReviewMeta = [
  {
    "title": "17. Gestão por processos em organizações públicas.",
    "applications": 1,
    "books": 4,
    "target": 0,
    "rationale": "Frequência concentrada em caderno especializado em negócios de TI; não elevar automaticamente a prioridade.",
    "focus": "Mapeamento, modelagem, BPMN, fluxogramas, KPIs, melhoria e mudança de processos",
    "observed": "Estrutura por processos e colaboração interfuncional | Informatização de processos no setor público | Previsibilidade e consistência das decisões com gestão por processos | Mineração de processos aplicada à análise e alinhamento de processos (gabarito A) | Gráficos de controle estatístico de processo (CEP) | Indicadores (KPIs) e avaliação do valor agregado dos processos | Fluxogramas interfuncionais | Fluxogramas funcional e físico: fluxo de informações e localização espacial | Análise crítica de tempos de processo pela linha do tempo | Cartas de controle: variação de processos | Resistência organizacional e engajamento na gestão de mudanças | BPMN: evento de mensagem e evento de sinal | Kaizen: melhoria contínua | Fluxogramas: representação de processos | Seis Sigma e melhoria contínua de processos",
    "gabaritos": 15
  },
  {
    "title": "Ferramentas de planejamento no setor público: planos; programas de governo; processo orçamentário; Plano Plurianual – PPA; Lei de Diretrizes Orçamentárias – LDO; Lei Orçamentária Anual – LOA.",
    "applications": 5,
    "books": 9,
    "target": 1,
    "rationale": "Frequência elevada e distribuição entre aplicações; considerar concentração em cargos especializados.",
    "focus": "PPA, LDO, LOA, classificação e etapas de receitas e despesas, restos a pagar, plano/programa/projeto",
    "observed": "PPA: diretrizes, objetivos e metas | LOA: dívida pública e dotações | Classificação de despesas orçamentárias correntes | Execução orçamentária: estágios da despesa e restos a pagar | Receita orçamentária: etapas | LDO: metas, prioridades e diretrizes fiscais | LOA: três esferas orçamentárias | Classificação da receita orçamentária corrente | LOA: orçamento fiscal | Prazos de tramitação da LDO na Constituição de Goiás | Distinção entre plano, programa e projeto de política pública",
    "gabaritos": 12
  },
  {
    "title": "Transparência no setor público: Lei de acesso à informação (Lei nº 12.527, de 18 de novembro de 2011) e Lei da transparência (Lei nº 12.527, de 18 de novembro de 2011).",
    "applications": 4,
    "books": 31,
    "target": 2,
    "rationale": "Cobrança na prova-alvo e recorrência em vários cadernos/aplicações.",
    "focus": "LAI: extravio, prazo, sigilo, custos, autenticidade, linguagem clara e direitos de acesso",
    "observed": "LAI: extravio de informação | LAI: prazos de classificação e sigilo | Gratuidade da informação e ressarcimento de custos de reprodução | LAI: prazo de atendimento do pedido | LAI: direito de acesso e orientação | Acesso a informações sobre violações de direitos humanos; vedação de restrição | LAI: conceitos e atributos da informação | LAI: dever de garantir acesso",
    "gabaritos": 9
  },
  {
    "title": "Controles na administração pública.",
    "applications": 3,
    "books": 6,
    "target": 0,
    "rationale": "Recorrência transversal e dispersão; reaproveitamento com Direito Administrativo e Constitucional.",
    "focus": "Controle interno, externo, judicial, CNJ, TCU, autotutela e prestação de contas",
    "observed": "Fiscalização administrativa, financeira e disciplinar pelo CNJ | Autotutela administrativa: anulação e revogação | Termo de ajustamento de gestão e controle interno | Controle judicial da legalidade dos atos discricionários | Controle externo do orçamento do Distrito Federal | Prestação de contas e tomada de contas no suprimento de fundos | Parecer prévio do TCU sobre as contas presidenciais | Finalidades do sistema de controle interno",
    "gabaritos": 8
  },
  {
    "title": "Estado, Governo e Administração Pública.",
    "applications": 4,
    "books": 5,
    "target": 3,
    "rationale": "Cobrança direta na prova-alvo e dispersão entre diferentes aplicações.",
    "focus": "Estado, governo, administração direta e indireta; órgãos e autarquias",
    "observed": "Autarquias e administração indireta | Conceito e características da autarquia | Administração Pública em sentido subjetivo | Conceitos de Estado, governo e administração | Administração pública como executora de serviços e atos | Organização da administração pública: atuação por órgãos | Criação legal dos órgãos públicos",
    "gabaritos": 7
  },
  {
    "title": "Planejamento estratégico no setor público e indicadores de desempenho.",
    "applications": 2,
    "books": 4,
    "target": 0,
    "rationale": "Ferramentas recorrentes, mas concentração em provas especializadas; sem questão autônoma no bloco da prova-alvo.",
    "focus": "Valores, BSC, SWOT, diretrizes e indicadores",
    "observed": "Planejamento estratégico orientado a resultados | Diretrizes estratégicas: valores | Balanced Scorecard: perspectivas e mensuração do desempenho | Matriz SWOT: forças, fraquezas, oportunidades e ameaças | Diretriz estratégica na Estratégia Nacional do Poder Judiciário (Resolução CNJ 325/2020)",
    "gabaritos": 5
  },
  {
    "title": "Princípios e fundamentos da administração pública.",
    "applications": 3,
    "books": 13,
    "target": 1,
    "rationale": "Cobrança na prova-alvo e recorrência transversal em aplicações diferentes.",
    "focus": "Legalidade, impessoalidade, publicidade, eficiência e demais princípios",
    "observed": "Legalidade administrativa | Eficiência na prestação de serviços públicos | Impessoalidade e publicidade institucional | Princípio da eficiência | Princípios expressos do artigo 37 da Constituição",
    "gabaritos": 5
  },
  {
    "title": "Terceiro setor: organizações sociais e organizações da sociedade civil de interesse público.",
    "applications": 2,
    "books": 2,
    "target": 3,
    "rationale": "Três questões do bloco da prova-alvo e outra de cargo jurídico.",
    "focus": "OS, OSCIP, qualificação, contrato de gestão, termo de parceria",
    "observed": "Qualificação e requisitos estatutários de OS | Organizações sociais: natureza jurídica privada e qualificação | Organizações sociais: contrato de gestão | OSCIP: termo de parceria",
    "gabaritos": 4
  },
  {
    "title": "Governança: princípios da governança; fundamentos e governança pública.",
    "applications": 2,
    "books": 2,
    "target": 1,
    "rationale": "Cobrança na prova-alvo e questões de gestão de riscos/contratações em outra aplicação.",
    "focus": "Governança pública, gestão de riscos, controles internos e execução das decisões",
    "observed": "Governança das contratações: gestão de riscos e controles internos | Gestão de riscos na política de governança pública | Governança: condições financeiras e administrativas de execução das decisões",
    "gabaritos": 3
  },
  {
    "title": "O processo das políticas públicas.",
    "applications": 2,
    "books": 2,
    "target": 2,
    "rationale": "Duas questões na prova-alvo, além de outro caderno.",
    "focus": "Ciclo, formulação e implementação; modelos top-down e bottom-up",
    "observed": "Dimensão interacional do ciclo de políticas públicas (gabarito D) | Ciclo de políticas públicas: formulação | Implementação de políticas públicas: modelos",
    "gabaritos": 3
  },
  {
    "title": "Administração pública burocrática.",
    "applications": 1,
    "books": 1,
    "target": 2,
    "rationale": "Duas questões da prova-alvo; base para compreender os demais modelos.",
    "focus": "Weber, racionalidade legal e características da burocracia",
    "observed": "Modelo burocrático: dominação racional-legal | Modelo burocrático: origem e características",
    "gabaritos": 2
  },
  {
    "title": "Parcerias público-privadas.",
    "applications": 2,
    "books": 2,
    "target": 0,
    "rationale": "Duas questões concentradas em cargos jurídicos; relevância legal.",
    "focus": "Concessões administrativa e patrocinada",
    "observed": "Modalidades de PPP: concessão administrativa | Modalidades de PPP",
    "gabaritos": 2
  },
  {
    "title": "Accountability.",
    "applications": 1,
    "books": 1,
    "target": 0,
    "rationale": "Amostra reduzida, mas conceito conexo a governança e controles.",
    "focus": "Answerability, enforcement e responsabilização",
    "observed": "Accountability: answerability e enforcement",
    "gabaritos": 1
  },
  {
    "title": "Estado do bem-estar social.",
    "applications": 1,
    "books": 1,
    "target": 1,
    "rationale": "Cobrança na prova-alvo, mas dispersão reduzida.",
    "focus": "Proteção social e universalidade",
    "observed": "Características do Estado de bem-estar social",
    "gabaritos": 1
  },
  {
    "title": "Nova gestão pública.",
    "applications": 1,
    "books": 1,
    "target": 1,
    "rationale": "Cobrança direta na prova-alvo; PDRAE e resultados.",
    "focus": "Gestão por resultados e controle a posteriori",
    "observed": "Administração gerencial: controle a posteriori dos resultados",
    "gabaritos": 1
  },
  {
    "title": "Paradigmas da Administração Pública e reformas administrativas.",
    "applications": 1,
    "books": 1,
    "target": 1,
    "rationale": "Cobrança direta no TJGO 2021; núcleo da evolução dos modelos.",
    "focus": "PDRAE, publicização, evolução dos modelos",
    "observed": "Reforma do Estado: publicização e terceiro setor",
    "gabaritos": 1
  },
  {
    "title": "Burocracia e disfunções burocráticas.",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Ajuste qualitativo pela relação com o modelo burocrático; sem frequência direta.",
    "focus": "Formalismo, rigidez e disfunções do modelo burocrático",
    "observed": "",
    "gabaritos": 0
  },
  {
    "title": "Governabilidade.",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Sem ocorrência direta; relevância para distinguir governança e governabilidade.",
    "focus": "Condições políticas de governar; distinção da governança",
    "observed": "",
    "gabaritos": 0
  },
  {
    "title": "Inovação no setor público.",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Sem ocorrência direta e evidência histórica reduzida; permanece no edital.",
    "focus": "Inovação em serviços e processos no setor público",
    "observed": "",
    "gabaritos": 0
  }
];

export const administrationAudit: DisplaySubject = {
  name: "Noções de Administração Pública",
  total: 79,
  audited: true,
  compactNote: "40 arquivos · 39 cadernos distintos · 116 ocorrências diretas · 79 distintas compatíveis · 204 páginas pertinentes conferidas.",
  note: "Reauditoria: 2.460 questões na triagem geral; 374 ocorrências selecionadas para revisão; 204 páginas pertinentes abrangidas por 146 imagens representantes inspecionadas em folhas agrupadas e 58 reproduções idênticas verificadas digitalmente. Após excluir a cópia P09, 116 ocorrências diretas (120 nos 40 arquivos), 79 questões distintas diretamente compatíveis, distribuídas em seis aplicações. Gabaritos oficiais consultados para os 79 grupos representantes, com extração textual quando a visualização não estava disponível. Não houve validação independente de cada caderno duplicado. Páginas fora do recorte temático não passaram todas por nova leitura visual integral.",
  auditSummary: "TJGO 2021: 18 questões (36 pontos), todas conferidas com o gabarito final. Prioridades orientativas consideram incidência, dispersão, concentração em cargos especializados e prova-alvo. Gestão por processos permanece média: 11 de 15 distintas vieram de um caderno de Negócios de TI; retirando-o, a incidência cai de 18,99% (15/79) para 5,97% (4/67), e orçamento assume a liderança. Foram realizados 41 testes de recálculo por exclusão de caderno ou aplicação. Controles passa de baixa para alta. Questões sobre princípios, organização e controle podem ser compartilhadas com Direito Administrativo e Constitucional; os totais das matérias não equivalem a questões globalmente únicas. Representatividade moderada.",
  themes: administrationAuditRows.map(([title, questions, rawOccurrences, priority, refs]) => {
    const detail = administrationReviewMeta.find(item => item.title === title)!;
    return {
      title, questions, rawOccurrences, priority, percent: 100 * questions / 79,
      subtopics: [
        ...(detail.observed ? [{ title: "Subtópicos identificados", description: detail.observed }] : []),
        { title: "Foco de estudo", description: detail.focus + (questions ? "." : ". Nenhuma ocorrência principal identificada; o conteúdo permanece no edital.") },
        { title: "Questões de referência", description: questions ? "Presente em " + detail.applications + " de 6 aplicações e " + detail.books + " cadernos. Referências (prova:questão): " + refs + ". Gabaritos representantes consultados: " + detail.gabaritos + "." : "Sem ocorrência direta identificada." },
        { title: "Critério de prioridade", description: detail.rationale + " Questões do bloco próprio de Administração Pública no TJGO 2021: " + detail.target + "." },
      ],
    };
  }),
};

// Direito Administrativo: auditoria dirigida com títulos literais do Anexo IV.
// Organizações sociais também têm incidência na auditoria de Administração Pública.
// Reauditoria de Direito Administrativo: verbena_direito_administrativo_reauditoria_mapa.csv.
// Preserva os títulos oficiais e IDs de conclusão. Anuladas contam apenas na incidência histórica.
export const administrativeLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Lei nº 14.133, de 01 de abril de 2021.",
    11,
    11,
    "Alta",
    "6:30 | 8:42 | 11:20 | 13:26 | 14:40 | 23:41 | 23:44 | 23:57 | 25:38 | 37:38 | 38:36",
    "Modalidades, planejamento, projeto básico, ETP, inexigibilidade, objetivos, agentes. Subtópicos: Lei 14.133/2021: regime de contratação de obras e serviços; Lei 14.133/2021: modalidades de licitação; Lei 14.133/2021: alta administração; Lei 14.133/2021: diálogo competitivo; Projeto básico: definição legal; Inexigibilidade por fornecedor exclusivo; Lei 14.133/2021: estudo técnico preliminar; Lei 14.133/2021: âmbito de aplicação; Lei 14.133/2021: agentes e funções essenciais; Lei 14.133/2021: objetivos do processo licitatório. Questões anuladas no gabarito definitivo: P8 Q42 e P37 Q38. Contam apenas na incidência histórica; não utilizar como questões válidas de treino."
  ],
  [
    "Agentes públicos: agentes políticos e servidores públicos.",
    10,
    20,
    "Alta",
    "1:29 | 6:28 | 8:34 | 12:5 | 12:6 | 13:24 | 14:39 | 37:33 | 37:37 | 11:31",
    "Espécies de agentes, estabilidade, disponibilidade, exercício de mandato, remuneração e teto. Subtópicos: Classificação de agentes públicos: agentes honoríficos; Estabilidade, disponibilidade e aproveitamento (CF art. 41); Formação e aperfeiçoamento funcional para promoção; Servidor no exercício de mandato eletivo; Hipóteses constitucionais de perda do cargo de servidor estável; Responsabilização de agentes públicos: esferas independentes; Remuneração por subsídio dos membros de Poder; Direitos e regime de agentes públicos; Teto remuneratório estadual do Executivo: subsídio do governador."
  ],
  [
    "Contratos administrativos: formalização e espécies.",
    9,
    18,
    "Alta",
    "1:30 | 11:29 | 11:32 | 16:30 | 23:43 | 23:58 | 23:59 | 23:60 | 25:41",
    "Alteração, garantias, recebimento, cláusulas, eficácia, PPPs. Subtópicos: Regime jurídico de contratos de imóveis públicos; Alterações unilaterais dos contratos; PPP: concessão administrativa; Garantias contratuais: seguro-garantia; Recebimento do objeto contratado; Irregularidades na execução contratual; Cláusulas contratuais necessárias; Publicidade e eficácia do contrato no PNCP; PPP: concessão patrocinada."
  ],
  [
    "Controle da Administração Pública.",
    8,
    9,
    "Alta",
    "8:32 | 8:37 | 13:22 | 14:38 | 16:41 | 26:44 | 26:56 | 38:29",
    "Autotutela, CNJ, controle interno, externo e judicial, TCU, tomada de contas. Subtópicos: Controle administrativo, financeiro e disciplinar pelo CNJ; Autotutela administrativa; Termo de ajustamento de gestão e controle interno; Controle administrativo; Controle externo: órgão competente; Tomada de contas por falta de prestação de contas do suprimento de fundos; Controle externo e competência do TCU; Sistema de controle interno."
  ],
  [
    "Da Administração Pública: direta e indireta.",
    7,
    7,
    "Alta",
    "8:38 | 12:7 | 12:8 | 12:31 | 14:36 | 37:47 | 38:37",
    "Órgãos, autarquias, empresas estatais, administração direta e indireta. Subtópicos: Estrutura da administração direta e indireta; Autarquias: conceito e características; Empresas estatais: regime jurídico; Empresa pública: criação; Administração direta: órgãos sem personalidade jurídica própria; Órgãos públicos e personalidade jurídica."
  ],
  [
    "Princípios de Direito Administrativo.",
    5,
    14,
    "Alta",
    "1:28 | 16:29 | 37:36 | 37:46 | 38:23",
    "Legalidade, impessoalidade, moralidade, publicidade e eficiência. Subtópicos: Princípio da legalidade; Princípio da eficiência; Princípio da impessoalidade; Eficiência: presteza e rendimento funcional; Princípios expressos da Administração Pública (art. 37)."
  ],
  [
    "Atos Administrativos: elementos e atributos.",
    4,
    5,
    "Alta",
    "13:25 | 14:37 | 16:26 | 37:42",
    "Motivo, tipicidade, presunção de legitimidade; competência, finalidade, forma e objeto. Subtópicos: Elementos do ato administrativo: motivo; Elemento do ato administrativo: motivo e vinculação à motivação; Atributos do ato administrativo: tipicidade; Atributos do ato administrativo: presunção de legitimidade."
  ],
  [
    "Processos administrativos.",
    4,
    27,
    "Alta",
    "1:22 | 11:16 | 13:21 | 16:27",
    "Legitimidade, competência, impedimentos, decisão coordenada. Subtópicos: Lei 9.784/1999: legitimados no processo administrativo; Lei 9.784/1999: decisão coordenada; Lei 9.784/1999: instâncias administrativas; Lei 9.784/1999: impedimentos."
  ],
  [
    "Anulação, revogação e convalidação dos atos administrativos Competência.",
    3,
    3,
    "Alta",
    "13:30 | 37:40 | 38:34",
    "Convalidação, competência, decadência, anulação e revogação. Subtópicos: Convalidação de atos administrativos; Anulação de atos administrativos: decadência."
  ],
  [
    "Recursos administrativos: critérios e prazos.",
    3,
    6,
    "Alta",
    "6:22 | 37:41 | 38:35",
    "Efeito suspensivo, prazos e legitimidade. Subtópicos: Recurso administrativo: ausência de efeito suspensivo como regra; Prazo e cabimento de recurso administrativo; Lei 9.784/1999: legitimidade recursal."
  ],
  [
    "Organizações sociais.",
    3,
    3,
    "Média",
    "11:35 | 37:48 | 37:49",
    "Qualificação das OS, requisitos estatutários e contrato de gestão. Subtópicos: Qualificação e requisitos estatutários de OS; Organizações sociais: natureza jurídica privada e qualificação; Organizações sociais: contrato de gestão."
  ],
  [
    "Classificações e espécies dos atos administrativos.",
    1,
    2,
    "Média",
    "13:23",
    "Atos perfeitos, imperfeitos, pendentes e consumados; espécies. Subtópicos: Classificação do ato imperfeito: ciclo de formação incompleto."
  ],
  [
    "Lei n. 8.666/93.",
    1,
    1,
    "Baixa",
    "37:39",
    "Margem de preferência; legislação histórica. Subtópicos: Lei 8.666/1993: margem de preferência. Lei revogada; manter como registro histórico e revisar conforme o novo edital."
  ],
  [
    "Regime Jurídico-Administrativo.",
    0,
    0,
    "Média",
    "",
    "Supremacia e indisponibilidade do interesse público; prerrogativas e sujeições."
  ],
  [
    "Licitação.",
    0,
    0,
    "Alta",
    "",
    "Modalidades, fases, contratação direta, Lei 14.133/2021."
  ],
  [
    "Prescrição administrativa.",
    0,
    0,
    "Baixa",
    "",
    "Prescrição administrativa; distinguir decadência."
  ]
];

const administrativeLawReviewMeta = [
  {
    "title": "Lei nº 14.133, de 01 de abril de 2021.",
    "applications": 4,
    "books": 9,
    "target": 1,
    "rationale": "Maior incidência histórica em conjunto com contratos; considerar anulações.",
    "focus": "Modalidades, planejamento, projeto básico, ETP, inexigibilidade, objetivos, agentes.",
    "observed": "Lei 14.133/2021: regime de contratação de obras e serviços | Lei 14.133/2021: modalidades de licitação | Lei 14.133/2021: alta administração | Lei 14.133/2021: diálogo competitivo | Projeto básico: definição legal | Inexigibilidade por fornecedor exclusivo | Lei 14.133/2021: estudo técnico preliminar | Lei 14.133/2021: âmbito de aplicação | Lei 14.133/2021: agentes e funções essenciais | Lei 14.133/2021: objetivos do processo licitatório",
    "gabaritos": 11,
    "valid": 9,
    "annulled": 2,
    "validPercent": 13.432835820895525,
    "overlap": 1
  },
  {
    "title": "Agentes públicos: agentes políticos e servidores públicos.",
    "applications": 5,
    "books": 17,
    "target": 1,
    "rationale": "Frequência e dispersão; matéria transversal constitucional.",
    "focus": "Espécies de agentes, estabilidade, disponibilidade, exercício de mandato, remuneração e teto.",
    "observed": "Classificação de agentes públicos: agentes honoríficos | Estabilidade, disponibilidade e aproveitamento (CF art. 41) | Formação e aperfeiçoamento funcional para promoção | Servidor no exercício de mandato eletivo | Hipóteses constitucionais de perda do cargo de servidor estável | Responsabilização de agentes públicos: esferas independentes | Remuneração por subsídio dos membros de Poder | Direitos e regime de agentes públicos | Teto remuneratório estadual do Executivo: subsídio do governador",
    "gabaritos": 10,
    "valid": 10,
    "annulled": 0,
    "validPercent": 14.92537313432836,
    "overlap": 0
  },
  {
    "title": "Contratos administrativos: formalização e espécies.",
    "applications": 3,
    "books": 14,
    "target": 0,
    "rationale": "Frequência, incluindo PPP; concentração em Engenharia Civil requer cautela.",
    "focus": "Alteração, garantias, recebimento, cláusulas, eficácia, PPPs.",
    "observed": "Regime jurídico de contratos de imóveis públicos | Alterações unilaterais dos contratos | PPP: concessão administrativa | Garantias contratuais: seguro-garantia | Recebimento do objeto contratado | Irregularidades na execução contratual | Cláusulas contratuais necessárias | Publicidade e eficácia do contrato no PNCP | PPP: concessão patrocinada",
    "gabaritos": 9,
    "valid": 9,
    "annulled": 0,
    "validPercent": 13.432835820895525,
    "overlap": 2
  },
  {
    "title": "Controle da Administração Pública.",
    "applications": 3,
    "books": 6,
    "target": 0,
    "rationale": "Frequência e dispersão; conteúdo transversal.",
    "focus": "Autotutela, CNJ, controle interno, externo e judicial, TCU, tomada de contas.",
    "observed": "Controle administrativo, financeiro e disciplinar pelo CNJ | Autotutela administrativa | Termo de ajustamento de gestão e controle interno | Controle administrativo | Controle externo: órgão competente | Tomada de contas por falta de prestação de contas do suprimento de fundos | Controle externo e competência do TCU | Sistema de controle interno",
    "gabaritos": 8,
    "valid": 8,
    "annulled": 0,
    "validPercent": 11.940298507462687,
    "overlap": 8
  },
  {
    "title": "Da Administração Pública: direta e indireta.",
    "applications": 4,
    "books": 5,
    "target": 0,
    "rationale": "Frequência e dispersão.",
    "focus": "Órgãos, autarquias, empresas estatais, administração direta e indireta.",
    "observed": "Estrutura da administração direta e indireta | Autarquias: conceito e características | Empresas estatais: regime jurídico | Empresa pública: criação | Administração direta: órgãos sem personalidade jurídica própria | Órgãos públicos e personalidade jurídica",
    "gabaritos": 7,
    "valid": 7,
    "annulled": 0,
    "validPercent": 10.447761194029852,
    "overlap": 5
  },
  {
    "title": "Princípios de Direito Administrativo.",
    "applications": 3,
    "books": 13,
    "target": 1,
    "rationale": "Recorrência e prova-alvo.",
    "focus": "Legalidade, impessoalidade, moralidade, publicidade e eficiência.",
    "observed": "Princípio da legalidade | Princípio da eficiência | Princípio da impessoalidade | Eficiência: presteza e rendimento funcional | Princípios expressos da Administração Pública (art. 37)",
    "gabaritos": 5,
    "valid": 5,
    "annulled": 0,
    "validPercent": 7.462686567164179,
    "overlap": 5
  },
  {
    "title": "Atos Administrativos: elementos e atributos.",
    "applications": 3,
    "books": 4,
    "target": 1,
    "rationale": "Cobrança na prova-alvo e outras aplicações.",
    "focus": "Motivo, tipicidade, presunção de legitimidade; competência, finalidade, forma e objeto.",
    "observed": "Elementos do ato administrativo: motivo | Elemento do ato administrativo: motivo e vinculação à motivação | Atributos do ato administrativo: tipicidade | Atributos do ato administrativo: presunção de legitimidade",
    "gabaritos": 4,
    "valid": 4,
    "annulled": 0,
    "validPercent": 5.970149253731344,
    "overlap": 0
  },
  {
    "title": "Processos administrativos.",
    "applications": 4,
    "books": 27,
    "target": 0,
    "rationale": "Recorrência em aplicações diversas; muitas repetições do mesmo grupo.",
    "focus": "Legitimidade, competência, impedimentos, decisão coordenada.",
    "observed": "Lei 9.784/1999: legitimados no processo administrativo | Lei 9.784/1999: decisão coordenada | Lei 9.784/1999: instâncias administrativas | Lei 9.784/1999: impedimentos",
    "gabaritos": 4,
    "valid": 4,
    "annulled": 0,
    "validPercent": 5.970149253731344,
    "overlap": 0
  },
  {
    "title": "Anulação, revogação e convalidação dos atos administrativos Competência.",
    "applications": 3,
    "books": 3,
    "target": 1,
    "rationale": "Cobrança na prova-alvo, convalidação e decadência.",
    "focus": "Convalidação, competência, decadência, anulação e revogação.",
    "observed": "Convalidação de atos administrativos | Anulação de atos administrativos: decadência",
    "gabaritos": 3,
    "valid": 3,
    "annulled": 0,
    "validPercent": 4.477611940298507,
    "overlap": 0
  },
  {
    "title": "Recursos administrativos: critérios e prazos.",
    "applications": 2,
    "books": 6,
    "target": 1,
    "rationale": "Cobrança na prova-alvo e em outras aplicações.",
    "focus": "Efeito suspensivo, prazos e legitimidade.",
    "observed": "Recurso administrativo: ausência de efeito suspensivo como regra | Prazo e cabimento de recurso administrativo | Lei 9.784/1999: legitimidade recursal",
    "gabaritos": 3,
    "valid": 3,
    "annulled": 0,
    "validPercent": 4.477611940298507,
    "overlap": 0
  },
  {
    "title": "Organizações sociais.",
    "applications": 2,
    "books": 2,
    "target": 0,
    "rationale": "Cobrança no bloco de Administração Pública de 2021; amostra pequena.",
    "focus": "Qualificação das OS, requisitos estatutários e contrato de gestão.",
    "observed": "Qualificação e requisitos estatutários de OS | Organizações sociais: natureza jurídica privada e qualificação | Organizações sociais: contrato de gestão",
    "gabaritos": 3,
    "valid": 3,
    "annulled": 0,
    "validPercent": 4.477611940298507,
    "overlap": 3
  },
  {
    "title": "Classificações e espécies dos atos administrativos.",
    "applications": 1,
    "books": 2,
    "target": 0,
    "rationale": "Incidência reduzida.",
    "focus": "Atos perfeitos, imperfeitos, pendentes e consumados; espécies.",
    "observed": "Classificação do ato imperfeito: ciclo de formação incompleto",
    "gabaritos": 1,
    "valid": 1,
    "annulled": 0,
    "validPercent": 1.492537313432836,
    "overlap": 0
  },
  {
    "title": "Lei n. 8.666/93.",
    "applications": 1,
    "books": 1,
    "target": 1,
    "rationale": "Registro histórico; lei revogada, revisar conforme novo edital.",
    "focus": "Margem de preferência; legislação histórica.",
    "observed": "Lei 8.666/1993: margem de preferência",
    "gabaritos": 1,
    "valid": 1,
    "annulled": 0,
    "validPercent": 1.492537313432836,
    "overlap": 0
  },
  {
    "title": "Regime Jurídico-Administrativo.",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Fundamental para outros temas; sem ocorrência principal.",
    "focus": "Supremacia e indisponibilidade do interesse público; prerrogativas e sujeições.",
    "observed": "",
    "gabaritos": 0,
    "valid": 0,
    "annulled": 0,
    "validPercent": 0,
    "overlap": 0
  },
  {
    "title": "Licitação.",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Cobrança classificada na Lei 14.133 e contratos; prioridade integrada, não frequência autônoma.",
    "focus": "Modalidades, fases, contratação direta, Lei 14.133/2021.",
    "observed": "",
    "gabaritos": 0,
    "valid": 0,
    "annulled": 0,
    "validPercent": 0,
    "overlap": 0
  },
  {
    "title": "Prescrição administrativa.",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Sem ocorrência direta.",
    "focus": "Prescrição administrativa; distinguir decadência.",
    "observed": "",
    "gabaritos": 0,
    "valid": 0,
    "annulled": 0,
    "validPercent": 0,
    "overlap": 0
  }
];

export const administrativeLawAudit: DisplaySubject = {
  name: "Noções de Direito Administrativo",
  total: 69,
  audited: true,
  compactNote: "40 arquivos · 39 cadernos distintos · 126 ocorrências diretas · 69 distintas (67 válidas e 2 anuladas) · 118 páginas pertinentes.",
  note: "Reauditoria: triagem textual de 2.460 questões, 341 ocorrências selecionadas, 118 páginas pertinentes (80 imagens representantes examinadas em folhas agrupadas e 38 reproduções idênticas verificadas digitalmente). Gabaritos definitivos consultados para 69 grupos representantes; 67 válidos e dois anulados (P8 Q42 e P37 Q38). A contagem histórica inclui anuladas, sem considerá-las válidas para treino. Páginas fora do recorte passaram por triagem textual; gabaritos de todos os cadernos repetidos não foram validados independentemente.",
  auditSummary: "TJGO 2021: 7 questões (14 pontos), incluindo uma anulada. Foram realizados 45 testes por retirada de 39 cadernos e seis aplicações. A Lei 14.133 lidera isoladamente em 35 de 39 testes por caderno; há três empates e uma liderança de agentes públicos. Excluindo as duas anuladas, agentes públicos lidera (10/67), seguido de Lei 14.133 e contratos (9/67 cada). Prioridades consideram frequência, dispersão, prova-alvo e relevância qualitativa. Licitação sem contagem autônoma é estudada com Lei 14.133 e contratos; Lei 8.666 é registro histórico. Questões compartilhadas com Administração Pública não são questões adicionais no total global. Representatividade moderada.",
  themes: administrativeLawAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => {
    const detail = administrativeLawReviewMeta.find(item => item.title === title)!;
    return {
      title, questions, rawOccurrences, priority, percent: 100 * questions / 69,
      subtopics: [
        ...(detail.observed ? [{ title: "Subtópicos identificados", description: detail.observed }] : []),
        { title: "Foco de estudo", description: focus },
        { title: "Questões de referência", description: questions ? "Presente em " + detail.applications + " de 6 aplicações e " + detail.books + " cadernos. Referências (prova:questão): " + refs + ". Gabaritos representantes consultados: " + detail.gabaritos + "." : "Sem ocorrência principal identificada; conteúdo permanece no edital." },
        { title: "Critério de prioridade", description: detail.rationale + " Questões do bloco próprio no TJGO 2021: " + detail.target + ". Questões também compatíveis com Administração Pública: " + detail.overlap + "." },
        ...(detail.annulled ? [{ title: "Questões anuladas — incidência histórica", description: "P8 Q42 e P37 Q38, anuladas no gabarito definitivo. Não usar como questões válidas de treino. Sem anuladas: " + detail.valid + " questões de 67 (" + detail.validPercent.toFixed(2).replace(".", ",") + "%)." }] : []),
      ],
    };
  }),
};

// Direito Constitucional: revisão dirigida dos grupos da consolidação original; títulos literais do Anexo IV.
// Reauditoria de Direito Constitucional: verbena_direito_constitucional_reauditoria_mapa.csv.
// Preserva títulos e IDs de conclusão; anulações contam apenas na incidência histórica.
export const constitutionalLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Poder Judiciário: juízes, Tribunais Estaduais e Regionais, do Supremo Tribunal Federal, do Superior Tribunal de Justiça, dos Tribunais e Juízes dos Estados.",
    14,
    14,
    "Alta",
    "8:31 | 8:32 | 11:26 | 12:29 | 12:30 | 12:80 | 14:35 | 25:31 | 25:32 | 36:36 | 36:37 | 37:35 | 38:31 | 38:32",
    "Órgãos do Poder Judiciário; Conselho Nacional de Justiça; Competência para ADI em face da Constituição do Estado do Acre perante TJAC; STF: repercussão geral; STJ: composição e nomeação; Competência originária do STF: seus ministros e PGR; Competências do STF; Iniciativa legislativa dos tribunais: organização e divisão judiciárias; Publicidade e fundamentação das decisões judiciais (art. 93, IX); Competências dos tribunais estaduais; Súmula vinculante; Organização e garantias do Judiciário; Órgão especial: composição e competências (art. 93, XI)."
  ],
  [
    "Normas constitucionais relativas à Administração Pública e aos servidores públicos da Administração Pública.",
    8,
    8,
    "Alta",
    "6:28 | 8:34 | 8:40 | 11:31 | 12:5 | 12:6 | 37:33 | 37:37",
    "Estabilidade e perda do cargo; Remuneração e subsídio de servidores; Responsabilidade estatal (art. 37, § 6º); Teto remuneratório; Servidor no exercício de mandato eletivo; Direitos constitucionais dos servidores; Disponibilidade de servidor estável com cargo extinto."
  ],
  [
    "Direitos e deveres fundamentais. Direitos e deveres individuais e coletivos, direito à vida, à liberdade, à igualdade, à segurança e à propriedade.",
    7,
    10,
    "Alta",
    "6:25 | 8:35 | 14:32 | 25:37 | 36:32 | 37:31 | 38:25",
    "Art. 5º: crimes inafiançáveis e imprescritíveis; Art. 5º: direitos e garantias individuais; Aplicabilidade dos direitos fundamentais; Direito de reunião; Direito de associação. Anuladas: 14:32, 37:31. Apenas incidência histórica; não usar como questões válidas de treino."
  ],
  [
    "Direitos sociais.",
    6,
    6,
    "Alta",
    "6:26 | 12:33 | 19:32 | 19:42 | 19:59 | 37:32",
    "Direitos dos trabalhadores; Direito à educação; Oferta de ensino pela iniciativa privada (CF/88 art. 209); Direito à educação: financiamento; Direito à educação: universidades; Direitos sociais e proteção internacional."
  ],
  [
    "Princípios constitucionais: individuais e da administração pública.",
    5,
    14,
    "Alta",
    "1:28 | 16:29 | 37:36 | 37:46 | 38:23",
    "Legalidade administrativa (art. 37); Princípio da eficiência; Publicidade institucional: vedação à promoção pessoal; Princípios constitucionais da administração pública."
  ],
  [
    "Constituição do Estado de Goiás.",
    4,
    7,
    "Alta",
    "36:26 | 36:27 | 36:28 | 37:34",
    "Autonomia e competências do TJGO; Limites de despesas do Legislativo municipal; Prazos de envio e devolução da LDO na Constituição de Goiás; Emenda à Constituição estadual."
  ],
  [
    "Direitos políticos.",
    3,
    3,
    "Média",
    "8:33 | 11:25 | 38:22",
    "Partidos políticos; Suspensão dos direitos políticos; Impugnação do mandato eletivo."
  ],
  [
    "Nacionalidade e cidadania.",
    3,
    3,
    "Média",
    "11:19 | 25:33 | 38:21",
    "Nacionalidade originária; Cargos privativos de brasileiro nato; Nacionalidade e cargos públicos."
  ],
  [
    "Poder constituinte.",
    3,
    3,
    "Alta",
    "14:34 | 36:35 | 38:26",
    "Poder constituinte derivado e rigidez constitucional; Mutação constitucional e distinção entre poder constituinte originário e derivado; Cláusulas pétreas. Anuladas: 36:35. Apenas incidência histórica; não usar como questões válidas de treino."
  ],
  [
    "Direitos Difusos.",
    1,
    1,
    "Baixa",
    "12:34",
    "Meio ambiente e proteção constitucional."
  ],
  [
    "Garantias constitucionais individuais, sociais e políticas.",
    1,
    1,
    "Média",
    "12:28",
    "Habeas corpus: cabimento. Complementar com mandado de segurança, mandado de injunção, habeas data e ação popular."
  ],
  [
    "Princípios e garantias dos membros do poder judiciário.",
    1,
    1,
    "Média",
    "6:29",
    "Promoção de magistrados. Complementar com vitaliciedade, inamovibilidade e irredutibilidade de subsídios."
  ],
  [
    "Constituição Federal.",
    0,
    0,
    "Média",
    "",
    "31 questões distintas de aderência ampla, fora do percentual estrito: Objetivos fundamentais da República Federativa do Brasil (Art. 3º, I da CF/88); Reintegração de Território Federal ao estado de origem por Lei Complementar; Repartição de competências legislativas concorrentes entre União, Estados e DF (Art. 24 da CF/88); Classificação doutrinária da Constituição Federal de 1988 quanto à alterabilidade (Rígida); Competência municipal para horário de comércio (Súmula Vinculante nº 38 do STF); Limitações constitucionais ao poder de tributar e cobrança de pedágio; Aplicação de recursos no ensino como princípio sensível para intervenção federal; PPA no art. 165 da CF; Exploração direta de atividade econômica pelo Estado (art. 173); Princípios das relações internacionais de defesa da paz e não intervenção (Art. 4º); Regime constitucional das empresas públicas (art. 173); Vedação constitucional de usucapião sobre bens imóveis públicos (Art. 183, § 3º); Conversão de união estável em casamento e proteção constitucional à família (Art. 226); Competência privativa do Senado em crimes de responsabilidade; Princípios fundamentais da CF/88 (Valores sociais do trabalho); Repartição de competências concorrentes (Direito Tributário - Art. 24); Requisitos constitucionais para incorporação/subdivisão de Estados (Art. 18, § 3º); Diferenças constitucionais entre lei complementar e lei ordinária; Autonomia constitucional do Ministério Público; Prazo de parecer prévio do TCU sobre contas presidenciais; Conceito de patrimônio cultural brasileiro na CF/88 (Art. 216 - bens materiais e imateriais); Instrumentos constitucionais de proteção do patrimônio cultural (art. 216, §1º); Competência comum para proteção do patrimônio cultural (art. 23); Classificação das normas constitucionais quanto à eficácia (plena, contida, limitada); Normas constitucionais sobre Estado de Defesa, Estado de Sítio e Forças Armadas; Competência privativa da União (art. 22 da CF/88 - desapropriação); Prazo para apreciação do veto presidencial pelo Congresso Nacional (30 dias); Requisitos etários dos ministros do TCU; Finalidades do controle interno (art. 74); Requisitos para escolha de Ministros de Estado (maiores de 21 anos); Conceito e atribuições constitucionais do Ministério Público (art. 127 da CF/88). Estudar a Constituição de forma integrada."
  ]
];

const constitutionalLawReviewMeta = [
  {
    "title": "Poder Judiciário: juízes, Tribunais Estaduais e Regionais, do Supremo Tribunal Federal, do Superior Tribunal de Justiça, dos Tribunais e Juízes dos Estados.",
    "applications": 5,
    "books": 8,
    "target": 1,
    "rationale": "Cobrança na prova-alvo; considerar também dispersão e gabarito.",
    "observed": "Órgãos do Poder Judiciário | Conselho Nacional de Justiça | Competência para ADI em face da Constituição do Estado do Acre perante TJAC | STF: repercussão geral | STJ: composição e nomeação | Competência originária do STF: seus ministros e PGR | Competências do STF | Iniciativa legislativa dos tribunais: organização e divisão judiciárias | Publicidade e fundamentação das decisões judiciais (art. 93, IX) | Competências dos tribunais estaduais | Súmula vinculante | Organização e garantias do Judiciário | Órgão especial: composição e competências (art. 93, XI)",
    "broad": 0,
    "broadTopics": "",
    "partial": 6,
    "gabaritos": 14,
    "valid": 14,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 26.41509433962264,
    "overlapAP": 1,
    "overlapDA": 1
  },
  {
    "title": "Normas constitucionais relativas à Administração Pública e aos servidores públicos da Administração Pública.",
    "applications": 4,
    "books": 5,
    "target": 1,
    "rationale": "Cobrança na prova-alvo; considerar também dispersão e gabarito.",
    "observed": "Estabilidade e perda do cargo | Remuneração e subsídio de servidores | Responsabilidade estatal (art. 37, § 6º) | Teto remuneratório | Servidor no exercício de mandato eletivo | Direitos constitucionais dos servidores | Disponibilidade de servidor estável com cargo extinto",
    "broad": 0,
    "broadTopics": "",
    "partial": 0,
    "gabaritos": 8,
    "valid": 8,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 15.09433962264151,
    "overlapAP": 0,
    "overlapDA": 7
  },
  {
    "title": "Direitos e deveres fundamentais. Direitos e deveres individuais e coletivos, direito à vida, à liberdade, à igualdade, à segurança e à propriedade.",
    "applications": 3,
    "books": 9,
    "target": 1,
    "rationale": "Cobrança na prova-alvo; considerar também dispersão e gabarito.",
    "observed": "Art. 5º: crimes inafiançáveis e imprescritíveis | Art. 5º: direitos e garantias individuais | Aplicabilidade dos direitos fundamentais | Direito de reunião | Direito de associação",
    "broad": 0,
    "broadTopics": "",
    "partial": 0,
    "gabaritos": 7,
    "valid": 5,
    "annulled": 2,
    "annulledRefs": [
      "14:32",
      "37:31"
    ],
    "validPercent": 9.433962264150944,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Direitos sociais.",
    "applications": 3,
    "books": 4,
    "target": 1,
    "rationale": "Cobrança na prova-alvo; considerar também dispersão e gabarito.",
    "observed": "Direitos dos trabalhadores | Direito à educação | Oferta de ensino pela iniciativa privada (CF/88 art. 209) | Direito à educação: financiamento | Direito à educação: universidades | Direitos sociais e proteção internacional",
    "broad": 0,
    "broadTopics": "",
    "partial": 6,
    "gabaritos": 6,
    "valid": 6,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 11.320754716981131,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Princípios constitucionais: individuais e da administração pública.",
    "applications": 3,
    "books": 13,
    "target": 0,
    "rationale": "Incidência e dispersão entre pelo menos três aplicações.",
    "observed": "Legalidade administrativa (art. 37) | Princípio da eficiência | Publicidade institucional: vedação à promoção pessoal | Princípios constitucionais da administração pública",
    "broad": 0,
    "broadTopics": "",
    "partial": 0,
    "gabaritos": 5,
    "valid": 5,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 9.433962264150944,
    "overlapAP": 5,
    "overlapDA": 5
  },
  {
    "title": "Constituição do Estado de Goiás.",
    "applications": 1,
    "books": 2,
    "target": 1,
    "rationale": "Cobrança na prova-alvo; considerar também dispersão e gabarito.",
    "observed": "Autonomia e competências do TJGO | Limites de despesas do Legislativo municipal | Prazos de envio e devolução da LDO na Constituição de Goiás | Emenda à Constituição estadual",
    "broad": 0,
    "broadTopics": "",
    "partial": 2,
    "gabaritos": 4,
    "valid": 4,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 7.547169811320755,
    "overlapAP": 1,
    "overlapDA": 0
  },
  {
    "title": "Direitos políticos.",
    "applications": 2,
    "books": 3,
    "target": 0,
    "rationale": "Incidência ou relevância qualitativa; dispersão limitada.",
    "observed": "Partidos políticos | Suspensão dos direitos políticos | Impugnação do mandato eletivo",
    "broad": 0,
    "broadTopics": "",
    "partial": 1,
    "gabaritos": 3,
    "valid": 3,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 5.660377358490566,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Nacionalidade e cidadania.",
    "applications": 2,
    "books": 3,
    "target": 0,
    "rationale": "Incidência ou relevância qualitativa; dispersão limitada.",
    "observed": "Nacionalidade originária | Cargos privativos de brasileiro nato | Nacionalidade e cargos públicos",
    "broad": 0,
    "broadTopics": "",
    "partial": 0,
    "gabaritos": 3,
    "valid": 3,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 5.660377358490566,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Poder constituinte.",
    "applications": 3,
    "books": 3,
    "target": 0,
    "rationale": "Incidência e dispersão entre pelo menos três aplicações.",
    "observed": "Poder constituinte derivado e rigidez constitucional | Mutação constitucional e distinção entre poder constituinte originário e derivado | Cláusulas pétreas",
    "broad": 0,
    "broadTopics": "",
    "partial": 0,
    "gabaritos": 3,
    "valid": 2,
    "annulled": 1,
    "annulledRefs": [
      "36:35"
    ],
    "validPercent": 3.7735849056603774,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Direitos Difusos.",
    "applications": 1,
    "books": 1,
    "target": 0,
    "rationale": "Baixa incidência na seleção; conteúdo permanece no edital.",
    "observed": "Meio ambiente e proteção constitucional",
    "broad": 0,
    "broadTopics": "",
    "partial": 2,
    "gabaritos": 1,
    "valid": 1,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 1.8867924528301887,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Garantias constitucionais individuais, sociais e políticas.",
    "applications": 1,
    "books": 1,
    "target": 0,
    "rationale": "Incidência ou relevância qualitativa; dispersão limitada.",
    "observed": "Habeas corpus: cabimento",
    "broad": 0,
    "broadTopics": "",
    "partial": 5,
    "gabaritos": 1,
    "valid": 1,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 1.8867924528301887,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Princípios e garantias dos membros do poder judiciário.",
    "applications": 1,
    "books": 1,
    "target": 0,
    "rationale": "Relevância qualitativa da magistratura e conexão com o Judiciário.",
    "observed": "Promoção de magistrados",
    "broad": 0,
    "broadTopics": "",
    "partial": 1,
    "gabaritos": 1,
    "valid": 1,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 1.8867924528301887,
    "overlapAP": 0,
    "overlapDA": 0
  },
  {
    "title": "Constituição Federal.",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Aderência ampla separada; prioridade qualitativa, sem contagem autônoma.",
    "observed": "",
    "broad": 31,
    "broadTopics": "Objetivos fundamentais da República Federativa do Brasil (Art. 3º, I da CF/88) | Reintegração de Território Federal ao estado de origem por Lei Complementar | Repartição de competências legislativas concorrentes entre União, Estados e DF (Art. 24 da CF/88) | Classificação doutrinária da Constituição Federal de 1988 quanto à alterabilidade (Rígida) | Competência municipal para horário de comércio (Súmula Vinculante nº 38 do STF) | Limitações constitucionais ao poder de tributar e cobrança de pedágio | Aplicação de recursos no ensino como princípio sensível para intervenção federal | PPA no art. 165 da CF | Exploração direta de atividade econômica pelo Estado (art. 173) | Princípios das relações internacionais de defesa da paz e não intervenção (Art. 4º) | Regime constitucional das empresas públicas (art. 173) | Vedação constitucional de usucapião sobre bens imóveis públicos (Art. 183, § 3º) | Conversão de união estável em casamento e proteção constitucional à família (Art. 226) | Competência privativa do Senado em crimes de responsabilidade | Princípios fundamentais da CF/88 (Valores sociais do trabalho) | Repartição de competências concorrentes (Direito Tributário - Art. 24) | Requisitos constitucionais para incorporação/subdivisão de Estados (Art. 18, § 3º) | Diferenças constitucionais entre lei complementar e lei ordinária | Autonomia constitucional do Ministério Público | Prazo de parecer prévio do TCU sobre contas presidenciais | Conceito de patrimônio cultural brasileiro na CF/88 (Art. 216 - bens materiais e imateriais) | Instrumentos constitucionais de proteção do patrimônio cultural (art. 216, §1º) | Competência comum para proteção do patrimônio cultural (art. 23) | Classificação das normas constitucionais quanto à eficácia (plena, contida, limitada) | Normas constitucionais sobre Estado de Defesa, Estado de Sítio e Forças Armadas | Competência privativa da União (art. 22 da CF/88 - desapropriação) | Prazo para apreciação do veto presidencial pelo Congresso Nacional (30 dias) | Requisitos etários dos ministros do TCU | Finalidades do controle interno (art. 74) | Requisitos para escolha de Ministros de Estado (maiores de 21 anos) | Conceito e atribuições constitucionais do Ministério Público (art. 127 da CF/88)",
    "partial": 0,
    "gabaritos": 0,
    "valid": 0,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 0,
    "overlapAP": 0,
    "overlapDA": 0
  }
];

export const constitutionalLawAudit: DisplaySubject = {
  name: "Noções de Direito Constitucional",
  total: 56,
  audited: true,
  compactNote: "40 arquivos · 39 cadernos distintos · 71 ocorrências diretas · 56 distintas (53 válidas e 3 anuladas) · 88 páginas pertinentes.",
  note: "Reauditoria: triagem textual de 2.460 questões, 158 ocorrências pertinentes, 88 páginas selecionadas (66 imagens representantes examinadas em folhas agrupadas e 22 reproduções idênticas verificadas digitalmente). Gabaritos definitivos consultados para 56 grupos diretamente compatíveis: 53 válidos e três anulados. Há 24 distintas parcialmente compatíveis e 31 de aderência ampla, ambas fora do denominador estrito. Alguns gabaritos foram conferidos por extração textual; os de todos os cadernos repetidos não foram validados independentemente. Páginas fora do recorte não passaram por nova inspeção visual integral.",
  auditSummary: "TJGO 2021: 5 questões (10 pontos), uma anulada. Poder Judiciário lidera todos os 45 testes de retirada de caderno ou aplicação. Poder constituinte passa de média para alta; princípios e garantias dos membros do poder judiciário passa de alta para média. Anuladas P14 Q32, P36 Q35 e P37 Q31 integram somente a incidência histórica. As 31 questões de aderência constitucional ampla não são somadas às 56 diretamente compatíveis. Prioridades orientativas; representatividade moderada. Questões compartilhadas com outras disciplinas não equivalem a questões adicionais no total global.",
  themes: constitutionalLawAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => {
    const detail = constitutionalLawReviewMeta.find(item => item.title === title)!;
    return {
      title, questions, rawOccurrences, priority, percent: 100 * questions / 56,
      subtopics: [
        ...(detail.observed ? [{ title: "Subtópicos identificados", description: detail.observed }] : []),
        { title: "Foco de estudo", description: focus },
        ...(detail.broad ? [{ title: "Aderência ampla — fora do percentual estrito", description: detail.broad + " questões distintas. " + detail.broadTopics }] : []),
        { title: "Questões de referência", description: questions ? "Presente em " + detail.applications + " de 6 aplicações e " + detail.books + " cadernos. Referências (prova:questão): " + refs + ". Gabaritos representantes consultados: " + detail.gabaritos + "." : "Sem contagem autônoma no recorte estrito; conteúdo permanece no edital." },
        { title: "Critério de prioridade", description: detail.rationale + " Questões do bloco próprio no TJGO 2021: " + detail.target + ". Parcialmente compatíveis: " + detail.partial + ". Também compatíveis com Administração Pública: " + detail.overlapAP + "; com Direito Administrativo: " + detail.overlapDA + " (podem se sobrepor)." },
        ...(detail.annulled ? [{ title: "Questões anuladas — incidência histórica", description: detail.annulledRefs.join(", ") + ". Não usar como questões válidas de treino. Sem anuladas: " + detail.valid + " questões de 53 (" + detail.validPercent.toFixed(2).replace(".", ",") + "%)." }] : []),
      ],
    };
  }),
};

// Legislação Complementar: revisão dirigida dos 1.500 grupos textuais da base dos 40 cadernos.
// Reauditoria de Legislação Complementar: verbena_legislacao_complementar_reauditoria_mapa.csv.
// Preserva títulos e IDs de conclusão. Frequências históricas de uma única aplicação; não generalizar.
export const complementaryLawAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Regimento Interno do Tribunal de Justiça do Estado de Goiás.",
    5,
    10,
    "Alta",
    "36:21 | 36:22 | 36:23 | 36:24 | 36:25",
    "Competências dos órgãos, distribuição, vacância do relator, acesso à magistratura de segundo grau e sustentação oral; utilizar Regimento vigente. Subtópicos: Competências do Tribunal Pleno; Competências da Seção Cível; Distribuição processual e vacância do relator; Acesso ao cargo de desembargador; Hipóteses de sustentação oral. Questões 24 e 25 dos cadernos P36/P37 anuladas no gabarito definitivo por desatualização normativa. Apenas incidência histórica; não utilizar como questões válidas de treino."
  ],
  [
    "Constituição do Estado de Goiás.",
    4,
    7,
    "Alta",
    "36:26 | 36:27 | 36:28 | 37:34",
    "Competências do TJGO, despesas legislativas municipais, prazos da LDO e iniciativa de emendas. Subtópicos: Autonomia e competências do TJGO; Limites de despesas do Legislativo municipal; Prazos da LDO estadual; Emenda à Constituição estadual."
  ],
  [
    "Código de Organização Judiciária de Goiás.",
    1,
    2,
    "Alta",
    "36:30",
    "Criação de comarca, divisão judiciária, estrutura e competências; estudar Lei 21.268/2022 atualizada. Subtópicos: Criação de comarca."
  ],
  [
    "Resolução 325 de 29 de junho de 2020 do Conselho Nacional de Justiça (CNJ).",
    1,
    2,
    "Média",
    "36:29",
    "Diretrizes, metas, macrodesafios e estratégia nacional; Resolução 692/2026 substitui a 325 em 01/01/2027. Subtópicos: Estratégia Nacional do Judiciário: diretrizes."
  ],
  [
    "Lei Estadual nº 9.129 de 22 de dezembro de 1981 (com atualizações da Lei nº 20.816/2020).",
    0,
    0,
    "Baixa",
    "",
    "Registro histórico: revogada pela Lei 21.268/2022. Não estudar como norma vigente."
  ]
];

const complementaryLawReviewMeta = [
  {
    "title": "Regimento Interno do Tribunal de Justiça do Estado de Goiás.",
    "applications": 1,
    "books": 2,
    "target": 5,
    "rationale": "Cinco questões no bloco próprio; duas anuladas por desatualização normativa.",
    "observed": "Competências do Tribunal Pleno | Competências da Seção Cível | Distribuição processual e vacância do relator | Acesso ao cargo de desembargador | Hipóteses de sustentação oral",
    "gabaritos": 5,
    "valid": 3,
    "annulled": 2,
    "annulledRefs": [
      "36:24",
      "36:25"
    ],
    "validPercent": 33.333333333333336
  },
  {
    "title": "Constituição do Estado de Goiás.",
    "applications": 1,
    "books": 2,
    "target": 3,
    "rationale": "Três questões no bloco próprio e uma no bloco constitucional; todas de uma aplicação.",
    "observed": "Autonomia e competências do TJGO | Limites de despesas do Legislativo municipal | Prazos da LDO estadual | Emenda à Constituição estadual",
    "gabaritos": 4,
    "valid": 4,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 44.44444444444444
  },
  {
    "title": "Código de Organização Judiciária de Goiás.",
    "applications": 1,
    "books": 2,
    "target": 1,
    "rationale": "Prioridade qualitativa devido à relevância do código vigente; uma questão histórica sobre o código anterior.",
    "observed": "Criação de comarca",
    "gabaritos": 1,
    "valid": 1,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 11.11111111111111
  },
  {
    "title": "Resolução 325 de 29 de junho de 2020 do Conselho Nacional de Justiça (CNJ).",
    "applications": 1,
    "books": 2,
    "target": 1,
    "rationale": "Prioridade histórica orientativa; conferir o novo edital e a nova resolução.",
    "observed": "Estratégia Nacional do Judiciário: diretrizes",
    "gabaritos": 1,
    "valid": 1,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 11.11111111111111
  },
  {
    "title": "Lei Estadual nº 9.129 de 22 de dezembro de 1981 (com atualizações da Lei nº 20.816/2020).",
    "applications": 0,
    "books": 0,
    "target": 0,
    "rationale": "Questão sobre criação de comarca computada no Código de Organização Judiciária, sem dupla contagem.",
    "observed": "",
    "gabaritos": 0,
    "valid": 0,
    "annulled": 0,
    "annulledRefs": [],
    "validPercent": 0
  }
];

export const complementaryLawAudit: DisplaySubject = {
  name: "Legislação Complementar",
  total: 11,
  audited: true,
  compactNote: "40 arquivos · 39 cadernos distintos (2 compatíveis) · 21 ocorrências diretas · 11 distintas (9 não anuladas e 2 anuladas). Amostra de uma única aplicação: TJGO 2021.",
  note: "Reauditoria: triagem textual de 2.460 questões e 678 páginas; 78 ocorrências selecionadas; 11 páginas pertinentes, com dez imagens representantes examinadas em folhas agrupadas e uma reprodução idêntica verificada digitalmente. Gabaritos definitivos consultados para os 11 grupos diretos nos cadernos P36/P37. Duas questões anuladas por desatualização normativa; nove não anuladas historicamente, o que não garante validade normativa atual. As demais páginas passaram por triagem textual.",
  auditSummary: "TJGO 2021: 10 questões (20 pontos) no bloco próprio, mais P37 Q34 de Direito Constitucional. Regimento Interno: 5 (duas anuladas, Q24 e Q25 dos cadernos P36/P37); Constituição de Goiás: 4; Código de Organização Judiciária: 1; Resolução CNJ 325: 1. As duas anuladas contam somente na incidência histórica. 45 testes de retirada: excluir toda a aplicação de 19/12/2021 zera a amostra. Representatividade limitada; prioridades qualitativas e orientativas, não previsões de frequência. Lei 9.129/1981 revogada pela Lei 21.268/2022. Resolução 692/2026 substitui a 325 em 01/01/2027. Conferir textos vigentes e novo edital. Questões compartilhadas com Constitucional não são adicionais no total global.",
  themes: complementaryLawAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => {
    const detail = complementaryLawReviewMeta.find(item => item.title === title)!;
    return {
      title, questions, rawOccurrences, priority, percent: 100 * questions / 11,
      subtopics: [
        ...(detail.observed ? [{ title: "Subtópicos identificados", description: detail.observed }] : []),
        { title: "Foco de estudo", description: focus },
        { title: "Questões de referência", description: questions ? "Presente em uma aplicação e " + detail.books + " cadernos. Referências (prova:questão): " + refs + ". Gabaritos representantes consultados: " + detail.gabaritos + "." : "Sem contagem autônoma; registro histórico do edital." },
        { title: "Critério de prioridade", description: detail.rationale + " Questões do bloco próprio do TJGO 2021: " + detail.target + ". Excluindo anuladas: " + detail.valid + " de 9 (" + detail.validPercent.toFixed(2).replace(".", ",") + "%). Validade histórica não implica vigência atual." },
        ...(detail.annulled ? [{ title: "Questões anuladas — incidência histórica", description: "Q24 e Q25 nos cadernos P36/P37 (representantes " + detail.annulledRefs.join(", ") + "). Disposições superadas: EC 45/2004 e Emenda Regimental 10/2017. Não usar como questões válidas de treino." }] : []),
      ],
    };
  }),
};

// História e Geografia de Goiás: reauditoria de 04/12/2026; títulos e vínculos preservados.
export const goiasHistoryAuditRows: readonly (readonly [string, number, number, Priority, string, string])[] = [
  [
    "Aspectos históricos e urbanísticos de Goiás e de Goiânia.",
    3,
    4,
    "Alta",
    "13:19 | 16:17 | 16:20",
    "Acidente radiológico com césio-137 em 1987 e consequências institucionais; arquitetura Art Déco; transferência de capitais e discurso de modernidade. São três questões distintas em três cadernos, duas delas em P16."
  ],
  [
    "Aspectos da História Social de Goiás: o povoamento branco, os grupos indígenas, a escravidão e cultura negra, os movimentos sociais no campo e a cultura popular.",
    2,
    3,
    "Alta",
    "16:16 | 36:16",
    "Bandeirantismo, identidade regional, violência da conquista, escravidão e abolicionismo. A questão sobre patrimônio Kalunga também se relaciona à história social, mas foi contabilizada em Cultura Goiana."
  ],
  [
    "Aspectos da história política de Goiás: a independência em Goiás, o Coronelismo na República Velha, as oligarquias, a Revolução de 1930, a administração política de 1930 até os dias atuais.",
    2,
    4,
    "Alta",
    "36:17 | 36:18",
    "Organização político-administrativa e judiciária provincial em 1835; campanha eleitoral de 1954 e relação entre população e política oficial. Estudar também independência, coronelismo, oligarquias e Revolução de 1930."
  ],
  [
    "Aspectos da história econômica de Goiás: a mineração no século XVIII, a agropecuária nos séculos XIX e XX, a estrada de ferro e a modernização da economia goiana, as transformações econômicas com a construção de Goiânia e Brasília, industrialização, infraestrutura e planejamento; modernização da agricultura e urbanização do território goiano.",
    1,
    2,
    "Alta",
    "36:19",
    "Expansão sucroenergética e condições edafoclimáticas favoráveis; relações entre agropecuária e modernização econômica. Também envolve aspectos físicos, sem dupla contagem."
  ],
  [
    "Aspectos da Cultura Goiana: a culinária regional, as festas religiosas, o folclore goiano, o patrimônio histórico-cultural e o turismo.",
    1,
    2,
    "Alta",
    "36:20",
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

export const goiasHistoryAudit: DisplaySubject = {
  name: "História e Geografia de Goiás",
  total: 9,
  audited: true,
  compactNote: "40 arquivos · 39 cadernos distintos (5 compatíveis) · 15 ocorrências · 9 questões distintas · 0 anuladas. Amostra pequena; representatividade limitada.",
  note: "Reauditoria de 04/12/2026: triagem textual da base de 2.460 questões e 678 páginas, revisão das páginas pertinentes à disciplina, classificação dos nove assuntos do edital e conferência de 15/15 ocorrências com seus gabaritos. Seis ocorrências repetidas removidas do denominador; nove questões distintas, nenhuma anulada. Percentuais sobre as nove distintas. Classificação e conferência de gabaritos completas no recorte; não equivalem à leitura visual integral de todas as páginas.",
  auditSummary: "TJGO 2021: 5 questões, 5 pontos (P37 Q16–20): história social 1, política 2, econômica 1 e cultura 1. Na base consolidada: história e urbanismo 3 (33,33%), história social 2 (22,22%), política 2 (22,22%), econômica 1 (11,11%) e cultura 1 (11,11%). Quatro temas sem ocorrência principal permanecem no edital. 45 testes de estabilidade: urbanismo liderou 38 dos 39 testes de retirada de caderno, mas a liderança mudou sob retirada de aplicações. Representatividade limitada, utilidade boa com ressalvas; prioridades qualitativas e orientativas, sem justificar concentração excessiva ou previsão estatística. Ausência de ocorrência não significa ausência de cobrança futura.",
  themes: goiasHistoryAuditRows.map(([title, questions, rawOccurrences, priority, refs, focus]) => ({
    title, questions, rawOccurrences, priority, percent: 100 * questions / 9,
    subtopics: [
      { title: "Foco de estudo", description: focus },
      { title: "Questões de referência", description: refs ? "Referências representantes (prova:questão): " + refs + ". Gabaritos conferidos: " + rawOccurrences + "/" + rawOccurrences + " ocorrências; nenhuma anulada." : "Nenhuma ocorrência principal identificada no recorte; conteúdo previsto no edital." },
      { title: "Critério de prioridade", description: "Prioridade orientativa, não previsão estatística. Amostra de nove questões distintas; manter cobertura do edital." },
    ],
  })),
};

// A ausência de ocorrência observada equivale à menor prioridade de estudo, não à exclusão do edital.
export function studyPriority(priority: Priority): "Alta" | "Média" | "Baixa" {
  return priority === "Não observado" ? "Baixa" : priority;
}
export const auditedGoSubjects = [
  { matter: 202, subject: portugueseAudit, rows: portugueseAuditRows },
  { matter: 206, subject: goiasHistoryAudit, rows: goiasHistoryAuditRows },
  { matter: 205, subject: complementaryLawAudit, rows: complementaryLawAuditRows },
  { matter: 204, subject: constitutionalLawAudit, rows: constitutionalLawAuditRows },
  { matter: 203, subject: administrativeLawAudit, rows: administrativeLawAuditRows },
  { matter: 201, subject: administrationAudit, rows: administrationAuditRows },
] as const;
