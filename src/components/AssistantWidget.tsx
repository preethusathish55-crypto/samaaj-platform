import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, MessageCircle, SendHorizonal, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

type ChatMessage = {
  role: "assistant" | "user";
  content: string;
};

const starterMessages: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Hi! I’m Samaaj Guide. I can help you complete your profile, explore jobs, networking, events, education and matrimony.",
  },
];

const starterPrompts = [
  "Help me complete my profile",
  "Show me business networking",
  "Find jobs in my city",
  "How does matrimony work?",
];

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const quickActions = useMemo(
    () => starterPrompts.filter((prompt) => !messages.some((message) => message.content === prompt)),
    [messages],
  );

  const sendMessage = async (value: string) => {
    const trimmed = value.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await api.post<{ reply: string; suggestions?: string[] }>("/assistant/chat", {
        message: trimmed,
        history: nextMessages.slice(-6),
      });

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: response.reply,
        },
        ...(response.suggestions?.length
          ? [
              {
                role: "assistant" as const,
                content: `Suggestions: ${response.suggestions.join(" • ")}`,
              },
            ]
          : []),
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "I’m having trouble reaching the live assistant right now. You can still explore Networking, Jobs, Events, Education, Matrimony or update your profile manually.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="w-[min(92vw,380px)] overflow-hidden rounded-[28px] border border-border bg-card shadow-2xl shadow-black/20 backdrop-blur-md">
          <div className="bg-primary px-5 py-4 text-primary-foreground">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-foreground/14">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-xl leading-none">Samaaj Guide</p>
                  <p className="mt-1 text-sm text-primary-foreground/75">Natural help across profile, jobs, events and more.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-full p-2 text-primary-foreground/80 transition hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="max-h-[420px] space-y-4 overflow-y-auto bg-gradient-to-b from-background via-background to-secondary/25 px-4 py-4">
            <div className="rounded-2xl border border-border/70 bg-background/80 p-3 text-sm text-muted-foreground shadow-sm">
              <div className="mb-1 flex items-center gap-2 font-medium text-foreground">
                <Sparkles className="h-4 w-4 text-saffron" />
                Light / dark ready
              </div>
              Ask for profile help, module guidance, onboarding steps, or where to start.
            </div>

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-background text-foreground",
                  )}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {loading ? (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-border bg-background px-4 py-3 text-sm text-muted-foreground shadow-sm">
                  Samaaj Guide is typing…
                </div>
              </div>
            ) : null}

            {quickActions.length ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {quickActions.slice(0, 4).map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-full border border-border bg-secondary px-3 py-2 text-xs font-medium text-foreground transition hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : null}

            <div ref={bottomRef} />
          </div>

          <form
            className="border-t border-border bg-card p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage(input);
            }}
          >
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about jobs, profile, events or matrimony"
                className="h-11 rounded-xl"
              />
              <Button type="submit" className="h-11 rounded-xl px-4 bg-gradient-gold text-gold-foreground hover:opacity-90">
                <SendHorizonal className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-muted-foreground">
              <span>Helpful guidance across every module.</span>
              <Link to="/profile" className="font-medium text-primary hover:underline">
                Open profile
              </Link>
            </div>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Open Samaaj Guide"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-2xl shadow-amber-500/30 transition hover:scale-[1.03]"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
