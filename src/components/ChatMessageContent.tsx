import type { ReactNode } from "react";

/** Renders assistant replies as friendly paragraphs and bullet lists (plain or markdown-ish). */

function formatInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <span key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

function normalizeBulletLine(line: string): string {
  return line
    .replace(/^\s*[\*•\-]\s+/, "")
    .replace(/^\s*\d+\.\s+/, "")
    .trim();
}

function isBulletLine(line: string): boolean {
  return /^\s*([\*•\-]|\d+\.)\s+/.test(line);
}

export function ChatMessageContent({
  content,
  variant,
}: {
  content: string;
  variant: "user" | "assistant";
}) {
  if (variant === "user") {
    return <>{content}</>;
  }

  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let bulletBuffer: string[] = [];
  let blockKey = 0;

  const flushBullets = () => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul
        key={`ul-${blockKey++}`}
        className="mt-2 space-y-2 list-none pl-0"
      >
        {bulletBuffer.map((raw, index) => {
          const text = normalizeBulletLine(raw);
          return (
            <li key={index} className="flex gap-2 items-start">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                aria-hidden
              />
              <span>{formatInline(text)}</span>
            </li>
          );
        })}
      </ul>,
    );
    bulletBuffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushBullets();
      continue;
    }
    if (isBulletLine(trimmed)) {
      bulletBuffer.push(trimmed);
      continue;
    }
    flushBullets();
    blocks.push(
      <p key={`p-${blockKey++}`} className={blocks.length > 0 ? "mt-2" : ""}>
        {formatInline(trimmed)}
      </p>,
    );
  }
  flushBullets();

  if (blocks.length === 0) {
    return <>{content}</>;
  }

  return <div className="space-y-0.5">{blocks}</div>;
}