import { useStudyTimer } from "@/hooks/use-study-timer";
import { Link, useRouterState } from "@tanstack/react-router";
import { PlayCircle, Pause, RotateCcw, Timer, GripVertical } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import { toast } from "sonner";
import { playAlarm } from "@/lib/alarm";

export function FloatingTimer() {
  const { pathname } = useRouterState({ select: (s) => s.location });
  const timer = useStudyTimer();
  const panelRef = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const dragRef = useRef<{ pointerId: number; dx: number; dy: number } | null>(null);

  function clampPosition(x: number, y: number) {
    const panel = panelRef.current;
    if (!panel) return { x, y };
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const margin = 8;
    return {
      x: Math.max(margin, Math.min(x, width - panel.offsetWidth - margin)),
      y: Math.max(margin, Math.min(y, height - panel.offsetHeight - margin)),
    };
  }

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      setMobile(query.matches);
      if (query.matches && panelRef.current) {
        setPosition(current => current ? clampPosition(current.x, current.y) : null);
      }
    };
    sync();
    query.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    return () => {
      query.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, [pathname]);

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (!mobile || !event.isPrimary || event.button !== 0 || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    dragRef.current = { pointerId: event.pointerId, dx: event.clientX - rect.left, dy: event.clientY - rect.top };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    setPosition(clampPosition(event.clientX - drag.dx, event.clientY - drag.dy));
  }

  function endDrag(event: PointerEvent<HTMLButtonElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function moveByKeyboard(event: KeyboardEvent<HTMLButtonElement>) {
    if (!mobile || !panelRef.current) return;
    const offsets: Record<string, [number, number]> = {
      ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16],
    };
    const delta = offsets[event.key];
    if (!delta) return;
    event.preventDefault();
    const rect = panelRef.current.getBoundingClientRect();
    setPosition(clampPosition(rect.left + delta[0], rect.top + delta[1]));
  }


  // Alarme quando a contagem chega a zero (também fora da página de estudo)
  const alarmedRef = useRef(false);
  useEffect(() => {
    if (timer.remaining > 0) { alarmedRef.current = false; return; }
    if (!timer.running || alarmedRef.current) return;
    alarmedRef.current = true;
    toast.success("Tempo esgotado! Registre sua sessão. ⏰");
    playAlarm();
  }, [timer.remaining, timer.running]);

  // Hide on the study page itself (main controls live there)
  if (pathname.startsWith("/app/study")) return null;

  const mm = String(Math.floor(timer.remaining / 60)).padStart(2, "0");
  const ss = String(timer.remaining % 60).padStart(2, "0");
  const showRemaining = timer.remaining > 0 || timer.running;
  const label = showRemaining ? `${mm}:${ss}` : "00:00";

  return (
    <div
      ref={panelRef}
      style={mobile && position ? { left: position.x, top: position.y, right: "auto", bottom: "auto" } : undefined}
      className="fixed bottom-24 md:bottom-6 right-4 z-50 flex max-w-[calc(100vw-16px)] items-center gap-2 rounded-full bg-card/95 backdrop-blur border border-border shadow-lg px-3 py-2"
    >
      <button
        type="button"
        className="md:hidden flex shrink-0 touch-none select-none items-center justify-center rounded-full p-1 text-muted-foreground cursor-grab active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Mover cronômetro: arraste ou use as setas do teclado"
        title="Arraste para mover"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={() => { dragRef.current = null; }}
        onKeyDown={moveByKeyboard}
      >
        <GripVertical className="h-5 w-4" aria-hidden="true" />
      </button>
      <Timer className="hidden md:block w-4 h-4 text-primary" />
      <span className="font-mono text-sm tabular-nums w-14 text-center">{label}</span>
      <button
        onClick={() => (timer.running ? timer.pause() : timer.start())}
        className="p-1.5 rounded-full hover:bg-muted transition-colors"
        aria-label={timer.running ? "Pausar" : "Iniciar"}
      >
        {timer.running ? <Pause className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
      </button>
      <button
        onClick={timer.reset}
        className="p-1.5 rounded-full hover:bg-muted transition-colors"
        aria-label="Zerar"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
      <Link
        to="/app/study"
        className="text-xs px-2 py-1 rounded-full bg-primary text-primary-foreground hover:opacity-90"
      >
        Abrir
      </Link>
    </div>
  );
}
