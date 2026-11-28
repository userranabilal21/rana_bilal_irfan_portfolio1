"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ChevronDown,
  ChevronUp,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import {
  chatbotTopics,
  fallbackAnswer,
  findChatAnswer,
  suggestedQuestions,
} from "@/src/data/chatbotKnowledge";
import { cn } from "@/lib/utils";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const welcome: Message = {
  id: 1,
  role: "assistant",
  content:
    "Hi, I'm Ask Rana — a portfolio assistant. Ask me about Rana's background, skills, projects, education, pricing or how to get in touch.",
};

export default function BilalAIAssistant() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const nextId = useRef(2);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function addMessage(role: Message["role"], content: string) {
    const id = nextId.current++;
    setMessages((current) => [...current, { id, role, content }]);
  }

  function sendQuestion(raw: string) {
    const question = raw.trim();
    if (!question) return;

    addMessage("user", question);
    setDraft("");
    const result = findChatAnswer(question);
    addMessage("assistant", result?.answer ?? fallbackAnswer);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(draft);
  }

  function askTopic(topicId: string) {
    const topic = chatbotTopics.find((item) => item.id === topicId);
    if (!topic) return;
    addMessage("user", topic.title);
    addMessage("assistant", topic.answer);
  }

  function clearChat() {
    nextId.current = 2;
    setMessages([welcome]);
    setDraft("");
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open || minimized) return;
    inputRef.current?.focus();
  }, [open, minimized]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [draft, open, minimized]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open, minimized]);

  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] flex flex-col items-end gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6">
      {open ? (
        <section
          role="dialog"
          aria-modal={false}
          aria-label="Ask Rana portfolio assistant"
          className={cn(
            "flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink text-bone shadow-2xl shadow-black/50 sm:w-[380px]",
            minimized ? "" : "h-[min(34rem,calc(100dvh-6.5rem))]",
          )}
        >
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-ink-soft px-4 py-3">
            <div className="min-w-0">
              <h2 className="text-[14px] font-semibold text-lime">Ask Rana</h2>
              <p className="mt-0.5 text-[11px] text-ash">Portfolio assistant</p>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {!minimized && messages.length > 1 ? (
                <button
                  type="button"
                  onClick={clearChat}
                  aria-label="Clear conversation"
                  className="grid size-9 place-items-center rounded-lg text-ash transition-colors hover:bg-white/10 hover:text-bone"
                >
                  <RotateCcw className="size-4" strokeWidth={1.8} />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setMinimized((current) => !current)}
                aria-label={minimized ? "Expand chat" : "Minimize chat"}
                className="grid size-9 place-items-center rounded-lg text-ash transition-colors hover:bg-white/10 hover:text-bone"
              >
                {minimized ? (
                  <ChevronUp className="size-4" strokeWidth={2} />
                ) : (
                  <ChevronDown className="size-4" strokeWidth={2} />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid size-9 place-items-center rounded-lg text-bone/80 transition-colors hover:bg-white/10 hover:text-bone"
              >
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>
          </header>

          {minimized ? (
            <p className="px-4 py-2 text-[11px] text-ash">
              Chat minimised. Expand to continue.
            </p>
          ) : (
            <>
              <div
                ref={listRef}
                role="log"
                aria-live="polite"
                aria-label="Conversation"
                className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex",
                      message.role === "user" ? "justify-end" : "justify-start",
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap break-words",
                        message.role === "user"
                          ? "rounded-br-sm bg-lime text-ink"
                          : "rounded-bl-sm border border-white/10 bg-white/[0.05] text-bone",
                      )}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {messages.length === 1 ? (
                  <div className="pt-2">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-ash uppercase">
                      Try asking
                    </p>
                    <div className="mt-2 grid gap-2">
                      {suggestedQuestions.slice(0, 4).map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => sendQuestion(question)}
                          className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-left text-[12px] text-bone/85 transition-colors hover:border-lime/40 hover:text-lime"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="shrink-0 border-t border-white/10 bg-ink-soft p-3">
                <div className="flex gap-1.5 overflow-x-auto pb-2 [scrollbar-width:none]">
                  {chatbotTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => askTopic(topic.id)}
                      className="shrink-0 rounded-full border border-white/12 px-2.5 py-1.5 text-[11px] whitespace-nowrap text-bone/85 transition-colors hover:border-lime/50 hover:text-lime"
                    >
                      {topic.title}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="flex items-end gap-2">
                  <label htmlFor="ask-rana-input" className="sr-only">
                    Ask a question
                  </label>
                  <textarea
                    ref={inputRef}
                    id="ask-rana-input"
                    rows={1}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
                        event.preventDefault();
                        sendQuestion(draft);
                      }
                    }}
                    onFocus={() => {
                      window.setTimeout(() => {
                        inputRef.current?.scrollIntoView({
                          block: "nearest",
                          behavior: "smooth",
                        });
                      }, 300);
                    }}
                    placeholder="Ask about projects, skills or pricing…"
                    className="max-h-28 min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5 text-[13px] leading-relaxed text-bone outline-none placeholder:text-ash/60 focus:border-lime/60"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    aria-label="Send message"
                    className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime text-ink transition-colors hover:bg-[#d4ff70] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send className="size-4" strokeWidth={2} />
                  </button>
                </form>

                <p className="mt-2 text-center text-[10px] leading-relaxed text-ash/70">
                  Answers come from information saved in this portfolio.
                </p>
              </div>
            </>
          )}
        </section>
      ) : null}

      {!open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setMinimized(false);
          }}
          aria-label="Open Ask Rana assistant"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-lime/40 bg-lime px-5 text-[13.5px] font-semibold text-ink shadow-lg shadow-black/25 transition-colors hover:bg-[#d4ff70]"
        >
          <MessageCircle className="size-4" strokeWidth={2} />
          Ask Rana
        </button>
      ) : null}
    </div>
  );
}
