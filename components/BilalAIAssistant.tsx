"use client";

import { useState, type FormEvent } from "react";
import {
  chatbotTopics,
  fallbackAnswer,
  findChatAnswer,
} from "@/src/data/chatbotKnowledge";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const welcome: Message = {
  id: 1,
  role: "assistant",
  content:
    "Hi! I'm Ask Rana. Choose a topic or ask me about Rana's profile, projects, skills and website services.",
};

const quickQuestions = [
  "Tell me about FinScope",
  "What technologies do you use?",
  "How can I hire you?",
];

export default function BilalAIAssistant() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([welcome]);

  function addMessage(role: Message["role"], content: string) {
    setMessages((current) => [
      ...current,
      { id: Date.now() + Math.random(), role, content },
    ]);
  }

  function askTopic(topicId: string) {
    const topic = chatbotTopics.find((item) => item.id === topicId);
    if (!topic) return;

    addMessage("user", topic.title);
    addMessage("assistant", topic.answer);
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const question = draft.trim();
    if (!question) return;

    addMessage("user", question);
    setDraft("");

    const result = findChatAnswer(question);
    addMessage("assistant", result?.answer || fallbackAnswer);
  }

  function clearChat() {
    setMessages([
      {
        ...welcome,
        id: Date.now(),
        content: "Chat cleared! What would you like to know about Rana?",
      },
    ]);
    setDraft("");
  }

  return (
    <div className="fixed bottom-6 right-6 z-[99999]">
      {open && (
        <section
          aria-label="Ask Rana portfolio assistant"
          className="mb-4 flex h-[min(620px,82vh)] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink text-bone shadow-2xl shadow-black/40"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-ink-soft p-4">
            <div>
              <h2 className="font-bold text-lime">ASK RANA</h2>
              <p className="text-xs text-ash">
                Portfolio assistant · Offline knowledge
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearChat}
                className="rounded-lg px-3 py-2 text-xs text-ash transition hover:bg-white/10 hover:text-bone"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg px-3 py-2 text-bone/80 transition hover:bg-white/10"
              >
                ✕
              </button>
            </div>
          </header>

          <div
            className="flex-1 space-y-4 overflow-y-auto p-4"
            aria-live="polite"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-sm bg-lime text-ink"
                      : "rounded-bl-sm border border-white/10 bg-white/[0.05] text-bone"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 bg-ink-soft p-3">
            <p className="mb-2 text-[10px] font-semibold tracking-wider text-ash">
              EXPLORE TOPICS
            </p>

            <div className="flex flex-wrap gap-2">
              {chatbotTopics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => askTopic(topic.id)}
                  className="rounded-full border border-white/15 px-3 py-2 text-xs text-bone transition hover:border-lime/60 hover:bg-lime/10 hover:text-lime"
                >
                  {topic.title}
                </button>
              ))}
            </div>

            <p className="mb-2 mt-4 text-[10px] font-semibold tracking-wider text-ash">
              QUICK QUESTIONS
            </p>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => setDraft(question)}
                  className="shrink-0 rounded-full bg-white/[0.06] px-3 py-2 text-xs text-bone transition hover:bg-white/10"
                >
                  {question}
                </button>
              ))}
            </div>

            <form onSubmit={sendMessage} className="mt-2 flex gap-2">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask something about Rana..."
                aria-label="Ask a question"
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-bone outline-none placeholder:text-ash/60 focus:border-lime/60"
              />

              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="Send message"
                className="rounded-xl bg-lime px-4 py-3 font-semibold text-ink transition hover:bg-lime/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send
              </button>
            </form>

            <p className="mt-2 text-center text-[10px] text-ash/70">
              Limited portfolio knowledge · No external AI or API
            </p>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? "Close Ask Rana assistant" : "Open Ask Rana assistant"}
        className="rounded-full border border-lime/40 bg-lime px-5 py-3 text-sm font-bold text-ink shadow-xl shadow-black/20 transition hover:scale-105 hover:bg-lime/90"
      >
        {open ? "Close chat" : "Ask Rana"}
      </button>
    </div>
  );
}
