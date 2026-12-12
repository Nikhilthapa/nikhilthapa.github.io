export type ChatRole = "user" | "assistant";

export interface ChatHistoryMessage {
  role: ChatRole;
  content: string;
}

export interface ChatSource {
  id: string;
  title: string;
  sourceType: string;
}

export interface ChatApiResponse {
  reply: string;
  sources: ChatSource[];
  llmEnabled: boolean;
}