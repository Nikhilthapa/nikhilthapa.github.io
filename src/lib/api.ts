import type { ChatApiResponse } from "@/types/chat";
import type { Portfolio } from "@/types/portfolio";

const DEFAULT_API_BASE = "http://127.0.0.1:8000";

export function getPortfolioApiBase(): string {
  const configured = import.meta.env.VITE_PORTFOLIO_API_URL?.trim();
  return (configured || DEFAULT_API_BASE).replace(/\/$/, "");
}

export async function fetchPortfolio(): Promise<Portfolio> {
  const response = await fetch(`${getPortfolioApiBase()}/api/portfolio`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(
      detail || `Portfolio API failed (${response.status} ${response.statusText})`,
    );
  }
  return (await response.json()) as Portfolio;
}

export async function sendChatMessage(
  message: string,
  history: { role: "user" | "assistant"; content: string }[] = [],
): Promise<ChatApiResponse> {
  const response = await fetch(`${getPortfolioApiBase()}/api/chat`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, history }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(
      detail || `Chat API failed (${response.status} ${response.statusText})`,
    );
  }

  return (await response.json()) as ChatApiResponse;
}