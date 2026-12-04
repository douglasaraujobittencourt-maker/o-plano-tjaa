import { useEffect, useState, useCallback } from "react";
import { X } from "lucide-react";

type Frase = { emoji: string; text: string; title?: string; shortTitle?: string; shortText?: string };

const FRASES: Frase[] = [
  { emoji: "🏛️", text: "A dor da disciplina é temporária, mas o orgulho da nomeação é para sempre." },
  { emoji: "⏳", text: "Renunciar a algumas coisas hoje é o preço para conquistar todas as outras amanhã." },
  { emoji: "🎯", text: "Sua única competição diária é contra a sua vontade de desistir." },
  { emoji: "📚", text: "Não estude até passar; estude até ser impossível reprovar." },
  { emoji: "🔄", text: "A aprovação não recompensa o talento, recompensa a constância." },
  { emoji: "🧱", text: 'A diferença entre o sonho e a realidade é apenas a quantidade certa de tempo e trabalho" — William Douglas' },
  {"emoji":"💰","title":"Imagina o dia do pagamento...","text":"Mais de R$ 12 mil líquidos na conta! Você abre o aplicativo do banco e, pela primeira vez, não precisa fechá-lo por motivos emocionais. Bora estudar!","shortTitle":"Mais de R$ 12 mil líquidos!","shortText":"Finalmente, abrir o aplicativo do banco deixou de ser um esporte radical!"},
  {"emoji":"🎄","title":"Férias e recesso? Temos!","text":"30 dias de férias, mais o recesso forense! Enquanto muita gente negocia uma folguinha no Natal, você já está organizando a próxima viagem com a família.","shortTitle":"Férias e recesso? Temos!","shortText":"30 dias de férias mais o recesso forense. Já pode preparar as malas!"},
  {"emoji":"⏰","title":"Trabalhar para viver, não viver para trabalhar.","text":"Uma jornada de 6 ou 7 horas, salário de respeito e tempo de sobra para curtir a família, ir à academia e tirar aquele cochilo sem culpa. É essa vida que estamos buscando!","shortTitle":"Trabalhar para viver!","shortText":"Jornada de 6 ou 7 horas, salário de respeito e tempo para viver. Bora estudar!"},
  {"emoji":"🏥","title":"Até sua saúde agradece pela aprovação.","text":"Salário digno, assistência médica e auxílio-saúde. Chega de passar mal só de olhar o preço de uma consulta particular!","shortTitle":"Sua saúde agradece!","shortText":"Assistência médica e auxílio-saúde. Chega de passar mal com o preço da consulta!"},
  {"emoji":"🏠","title":"Do quarto para o trabalho.","text":"Home office, café passado na hora, zero engarrafamento e mais tempo com a família. O único trânsito é entre o quarto e a cozinha!","shortTitle":"Adeus, engarrafamento!","shortText":"Home office, café fresquinho e mais tempo com a família. O único trânsito é até a cozinha!"},
  {"emoji":"🍽️","title":"O salário é uma coisa. A alimentação é outra!","text":"Salário de respeito e auxílio-alimentação reforçado. Finalmente, você entra no supermercado sem precisar abrir a calculadora do celular a cada corredor.","shortTitle":"Supermercado sem sofrimento!","shortText":"Salário robusto e auxílio-alimentação reforçado. Adeus, calculadora no supermercado!"},
  {"emoji":"🛡️","title":"Segunda-feira sem medo de demissão.","text":"Estabilidade conquistada, segurança financeira e tranquilidade. Aquela reunião inesperada com a chefia já não parece o último episódio de uma série de suspense!","shortTitle":"Estabilidade é outro nível!","shortText":"A reunião com o chefe deixou de ser um filme de terror!"},
  {"emoji":"❤️","title":"A aprovação não é só sua.","text":"Mais tempo com seus filhos, mais tranquilidade para sua esposa, contas em dia e uma vida digna para sua família. Você não está apenas mudando de emprego. Está mudando a história da sua família!","shortTitle":"Sua família merece essa conquista!","shortText":"Contas em dia, tempo com os filhos e tranquilidade financeira. Cada PDF vale a pena!"},
  {"emoji":"📈","title":"O salário inicial é apenas o começo.","text":"Progressões na carreira, reajustes e adicionais de qualificação. Finalmente, estudar dando dinheiro! Quem diria que abrir um PDF seria um investimento tão lucrativo?","shortTitle":"O salário inicial é só o começo!","shortText":"Progressões e adicionais de qualificação. Finalmente, estudar dando dinheiro!"},
  {"emoji":"⚖️","title":"Hoje, concurseiro. Amanhã, servidor!","text":"Você entra no tribunal com seu crachá de servidor, olha para trás e agradece a Deus por não ter desistido. A luta valeu a pena! Agora, pare de enrolar e volte para o PDF! 😂","shortTitle":"Hoje, concurseiro. Amanhã, servidor!","shortText":"Crachá no peito, dinheiro na conta e gratidão a Deus. Agora, volte para o PDF! 😂"},
];

// Intervalo entre popups: entre 4 e 8 minutos (em ms)
const MIN_INTERVAL = 4 * 60 * 1000;
const MAX_INTERVAL = 8 * 60 * 1000;

function randomInterval() {
  return Math.floor(Math.random() * (MAX_INTERVAL - MIN_INTERVAL + 1)) + MIN_INTERVAL;
}

export function MotivationalPopup() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState<Frase | null>(null);
  const [animating, setAnimating] = useState(false);
  const [lastIndex, setLastIndex] = useState(-1);

  const show = useCallback(() => {
    // Escolhe uma frase diferente da última
    let idx: number;
    do {
      idx = Math.floor(Math.random() * FRASES.length);
    } while (idx === lastIndex && FRASES.length > 1);
    setLastIndex(idx);
    setCurrent(FRASES[idx]);
    setAnimating(false);
    setVisible(true);
  }, [lastIndex]);

  const dismiss = useCallback(() => {
    setAnimating(true);
    setTimeout(() => setVisible(false), 400);
  }, []);

  // Auto-dismiss após 12 segundos
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => dismiss(), 12000);
    return () => clearTimeout(t);
  }, [visible, dismiss]);

  // Agenda o próximo popup
  useEffect(() => {
    // Primeiro popup: aparece após 15 segundos (para teste)
    const firstDelay = 15 * 1000;
    const first = setTimeout(() => {
      show();
      // Depois do primeiro, agenda os seguintes em loop
      const schedule = () => {
        const t = setTimeout(() => {
          show();
          schedule();
        }, randomInterval());
        return t;
      };
      schedule();
    }, firstDelay);

    return () => clearTimeout(first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-24 md:bottom-6 left-4 z-[999] w-[calc(100vw-2rem)] sm:max-w-sm
        transition-all duration-400 ease-out
        ${animating
          ? "opacity-0 translate-y-4 scale-95"
          : "opacity-100 translate-y-0 scale-100"
        }`}
    >
      <div className="relative rounded-2xl border border-border bg-card/95 backdrop-blur px-4 py-3.5">
        {/* Botão fechar */}
        <button
          onClick={dismiss}
          className="absolute top-2 right-2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          aria-label="Fechar"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        {/* Conteúdo */}
        <div className="flex items-start gap-2.5 pr-4">
          <div className="text-2xl select-none mt-0.5 shrink-0" aria-hidden="true">
            {current?.emoji}
          </div>
          <div className="min-w-0 flex-1 text-xs sm:text-sm font-medium leading-relaxed text-foreground">
            <div className="space-y-1 lg:hidden">
              {(current?.shortTitle ?? current?.title) && <p className="font-bold">{current?.shortTitle ?? current?.title}</p>}
              <p>{current?.shortText ?? current?.text}</p>
            </div>
            <div className="hidden space-y-1 lg:block">
              {current?.title && <p className="font-bold">{current.title}</p>}
              <p>{current?.text}</p>
            </div>
          </div>
        </div>

        {/* Barra de progresso (12s) */}
        <div className="mt-2.5 h-1 w-full rounded-full bg-muted/60 overflow-hidden">
          <div
            className="h-full bg-primary/70 rounded-full"
            style={{
              animation: "shrink 12s linear forwards",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to   { width: 0%; }
        }
      `}</style>
    </div>
  );
}
