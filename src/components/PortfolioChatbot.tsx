import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { sendChatMessage } from "@/lib/api";
import type { ChatHistoryMessage } from "@/types/chat";
import { ChatMessageContent } from "@/components/ChatMessageContent";
import { cn } from "@/lib/utils";

const BOT_NAME = "Nikhil's Buddy";
const BOT_TAGLINE = "Ask my work.";

const SUGGESTED_PROMPTS = [
  "What RAG project did you build?",
  "Tell me about your NestJS experience.",
  "How can I contact you?",
];

type UiMessage = ChatHistoryMessage & { id: string; sources?: { title: string }[] };

function nextId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const PortfolioChatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: nextId(),
      role: "assistant",
      content:
        "Hi! I'm Nikhil's Buddy. Ask me about projects, skills, experience, or how to get in touch — I'll answer from his portfolio.",
    },
  ]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  useEffect(() => {
    if (open) {
      scrollToBottom();
    }
  }, [open, messages, scrollToBottom]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setError(null);
    const userMsg: UiMessage = { id: nextId(), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsSending(true);

    const historyForApi = [...messages, userMsg]
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-8)
      .map(({ role, content }) => ({ role, content }));

    try {
      const data = await sendChatMessage(trimmed, historyForApi.slice(0, -1));
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "assistant",
          content: data.reply,
          sources: data.sources.map((s) => ({ title: s.title })),
        },
      ]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setIsSending(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 z-40 h-auto py-3 px-4 rounded-full shadow-elegant gap-2 group"
          aria-label={`Open ${BOT_NAME} chat`}
        >
          <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
          <span className="flex flex-col items-start text-left leading-tight">
            <span className="text-sm font-semibold">{BOT_NAME}</span>
            <span className="text-xs font-normal opacity-90">{BOT_TAGLINE}</span>
          </span>
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="flex h-full w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-4 py-4 text-left space-y-1">
          <SheetTitle className="font-display">{BOT_NAME}</SheetTitle>
          <SheetDescription>{BOT_TAGLINE}</SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-4 py-4">
          <div className="space-y-4 pb-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col max-w-[92%]",
                  msg.role === "user" ? "ml-auto items-end" : "items-start",
                )}
              >
                <div
                  className={cn(
                    "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground",
                  )}
                >
                  <ChatMessageContent content={msg.content} variant={msg.role} />
                </div>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-full">
                    {msg.sources.slice(0, 3).map((source) => (
                      <Badge
                        key={source.title}
                        variant="outline"
                        className="text-[10px] font-normal truncate max-w-[140px]"
                      >
                        {source.title}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isSending && (
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Loader2 className="h-4 w-4 animate-spin" />
                Thinking…
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="border-t border-border p-4 space-y-3 bg-background">
          {error && (
            <p className="text-xs text-destructive" role="alert">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <Button
                key={prompt}
                type="button"
                variant="outline"
                size="sm"
                className="text-xs h-auto py-1.5 whitespace-normal text-left"
                disabled={isSending}
                onClick={() => void sendMessage(prompt)}
              >
                {prompt}
              </Button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2 items-end">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about my work…"
              rows={2}
              className="min-h-[44px] resize-none"
              disabled={isSending}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void sendMessage(input);
                }
              }}
            />
            <Button
              type="submit"
              size="icon"
              disabled={isSending || !input.trim()}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default PortfolioChatbot;