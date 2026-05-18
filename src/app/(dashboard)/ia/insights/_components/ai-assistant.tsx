"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Sparkles, Send, RotateCcw, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

// ─── Suggested questions ──────────────────────────────────────────────────────

const SUGGESTED_QUESTIONS = [
  { id: "q1", text: "Qual o maior gasto evitável este mês?" },
  { id: "q2", text: "Há anomalias críticas para investigar?" },
  { id: "q3", text: "Como estamos nas metas ESG de 2026?" },
  { id: "q4", text: "Quais ações têm maior ROI imediato?" },
  { id: "q5", text: "Resuma os riscos operacionais atuais" },
] as const;

// ─── Pre-built AI responses ────────────────────────────────────────────────────
// Each response is grounded in real mock data values.

const AI_RESPONSES: Record<string, string> = {
  q1: "Com base na análise de maio de 2026, o maior desperdício rastreável está no **Comercial**: três usuários geraram **4.730 páginas coloridas desnecessárias**, representando **R$ 991/mês** em custo evitável. Combinado com a oportunidade de consolidar impressoras no **Financeiro** (utilização média de 31%, economia projetada de **R$ 780/mês**) e a migração para duplex obrigatório (**R$ 1.050/mês**), a soma das três ações chega a **R$ 2.821/mês** — uma redução de **58,5%** em desperdícios identificados.",

  q2: "Sim, há **2 anomalias críticas ativas** com alta confiança. A **HP Color LaserJet M479fdw** da Diretoria (prn-19) está consumindo toner cyan em **23 dias** — 4× acima do ciclo esperado de 90 dias —, custo extra estimado em **R$ 420/ciclo**. Além disso, **1.840 trabalhos de impressão fora do horário comercial** foram detectados no Operacional nas últimas duas semanas, **310% acima** da baseline histórica. A prn-11 no Comercial tem toner preto em **5%** — risco de parada iminente. Recomendo ação imediata nas três situações.",

  q3: "O programa ESG 2026 está performando **75,5% acima da meta anual** em maio. A frota preservou **30,2 árvores equivalentes** (meta: 40), evitou **1,213 toneladas de CO₂** e economizou **758 kWh** de energia. Com a tendência atual, a projeção é de **75 árvores até dezembro** — o que seria **87,5% acima da meta**. O Q1 foi o melhor trimestre desde a implantação do programa: **17,8 árvores**, **123% da meta trimestral**. Recomendo revisar a meta anual para **60 árvores** para manter o programa desafiador.",

  q4: "As **3 ações de maior ROI imediato** identificadas pelo modelo são: **[1]** Ativar duplex obrigatório via GPO (payoff em **< 1 semana**, economia de **R$ 1.050/mês**); **[2]** Implementar regra B&W para documentos internos no Comercial (economia de **R$ 991/mês**, impacto em até 3 dias); **[3]** Agendar manutenção da prn-19 antes da próxima troca de toner (**R$ 420/ciclo evitado**). Juntas, essas ações geram **R$ 2.461/mês** em economia com investimento de tempo estimado em **4 horas de TI**.",

  q5: "Riscos operacionais ordenados por criticidade:\n\n**[Crítico — Prioridade 1]** prn-19 consumindo toner 4× acima do normal. Risco de parada inesperada na Diretoria. Confiança do modelo: 94%.\n\n**[Alto — Prioridade 2]** Gustavo Moura a **3 dias do limite de cota** (552/600 páginas). Bruno Santos a 5 dias (480/600).\n\n**[Alto — Prioridade 3]** prn-11 com toner em **5%** — parada iminente na Sala de Vendas do Comercial.\n\n**[Alto — Prioridade 4]** 1.840 impressões fora do horário no Operacional — possível uso não autorizado.\n\n**[Médio — Prioridade 5]** prn-08 offline há 48h — Jurídico sem impressora reserva.",

  default:
    "Com base nos dados atuais da frota: **20 impressoras** monitoradas com **70% de disponibilidade**. Neste mês foram processadas **48.320 páginas** a custo de **R$ 4.820**. Há **3 alertas críticos** ativos: toner preto em prn-11 (5%), toner cyan em prn-19 (4%) e duas impressoras offline. O modelo identificou **R$ 4.651/mês** em economia potencial com as recomendações ativas. Para análises mais específicas, selecione uma das perguntas sugeridas abaixo.",
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

type Message = { role: "user" | "assistant"; content: string };

function parseBold(text: string): React.ReactNode[] {
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-foreground font-semibold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

// Render \n\n as paragraph breaks inside the response
function RichText({ content }: { content: string }) {
  const paragraphs = content.split("\n\n");
  return (
    <span>
      {paragraphs.map((p, i) => (
        <span key={i}>
          {i > 0 && (
            <>
              <br />
              <br />
            </>
          )}
          {parseBold(p)}
        </span>
      ))}
    </span>
  );
}

function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl rounded-tl-sm bg-muted/40 border border-border/30 w-fit">
      <span className="size-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:-0.3s]" />
      <span className="size-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:-0.15s]" />
      <span className="size-1.5 rounded-full bg-primary/70 animate-bounce" />
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Olá! Sou o **PrintGuard Intelligence**, seu assistente de análise de impressão. Posso ajudar com insights sobre custos, anomalias, metas ESG e recomendações estratégicas.\n\nSelecione uma pergunta ou digite sua dúvida abaixo.",
    },
  ]);
  const [thinking, setThinking] = useState(false);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const sendMessage = useCallback(
    (text: string, responseKey?: string) => {
      if (!text.trim() || thinking) return;

      const userMsg: Message = { role: "user", content: text };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setThinking(true);

      // Simulate ~1.2-2s processing delay
      const delay = 1200 + Math.random() * 800;
      setTimeout(() => {
        const responseContent = responseKey
          ? (AI_RESPONSES[responseKey] ?? AI_RESPONSES.default!)
          : AI_RESPONSES.default!;
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: responseContent },
        ]);
        setThinking(false);
      }, delay);
    },
    [thinking],
  );

  const reset = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Conversa reiniciada. Como posso ajudar com a análise da sua frota de impressão?",
      },
    ]);
    setThinking(false);
    setInput("");
  };

  const hasConversation = messages.length > 1;

  return (
    <div className="flex flex-col h-full min-h-[480px] max-h-[680px]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/40 shrink-0">
        <div className="flex items-center gap-2">
          <div className="relative flex size-7 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="size-3.5 text-primary" />
            <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald-500 border-2 border-background" />
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">PrintGuard Intelligence</p>
            <p className="text-[10px] text-muted-foreground leading-none">Modelo v2.1 · ativo</p>
          </div>
        </div>
        {hasConversation && (
          <button
            onClick={reset}
            className="text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-md hover:bg-muted/50"
            aria-label="Nova conversa"
          >
            <RotateCcw className="size-3.5" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={cn(
              "flex gap-2",
              msg.role === "user" ? "justify-end" : "justify-start items-start",
            )}
          >
            {msg.role === "assistant" && (
              <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                <Bot className="size-3 text-primary" />
              </div>
            )}
            <div
              className={cn(
                "rounded-xl text-xs leading-relaxed px-3 py-2.5",
                msg.role === "user"
                  ? "max-w-[80%] rounded-tr-sm bg-primary/15 border border-primary/20 text-foreground"
                  : "max-w-[90%] rounded-tl-sm bg-muted/40 border border-border/30 text-foreground",
              )}
            >
              <RichText content={msg.content} />
            </div>
          </div>
        ))}

        {thinking && (
          <div className="flex items-start gap-2">
            <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
              <Bot className="size-3 text-primary" />
            </div>
            <ThinkingIndicator />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested questions — only if no real conversation yet */}
      {!hasConversation && !thinking && (
        <>
          <Separator className="opacity-30 shrink-0" />
          <div className="p-3 flex flex-col gap-2 shrink-0">
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide px-1">
              Perguntas sugeridas
            </p>
            <div className="flex flex-col gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q.id}
                  onClick={() => sendMessage(q.text, q.id)}
                  className="text-left text-xs px-3 py-2 rounded-lg bg-muted/30 border border-border/40 text-muted-foreground hover:bg-muted/60 hover:text-foreground transition-colors leading-snug"
                >
                  {q.text}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Input */}
      <Separator className="opacity-30 shrink-0" />
      <div className="flex items-center gap-2 px-3 py-2.5 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage(input);
            }
          }}
          placeholder="Pergunte sobre sua frota..."
          disabled={thinking}
          className="flex-1 text-xs bg-transparent outline-none text-foreground placeholder:text-muted-foreground/60 disabled:opacity-50"
        />
        <Button
          size="sm"
          variant="ghost"
          className="size-7 p-0 text-muted-foreground hover:text-foreground shrink-0"
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || thinking}
          aria-label="Enviar"
        >
          <Send className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
