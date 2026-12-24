export type ChatMessage = {
  id: number;
  text: string;
};

export type ChatConversation = {
  id: string;
  updatedAt: number;
  messages: ChatMessage[];
};

const storageKey = "thelma.chat-history.v1";

function isConversation(value: unknown): value is ChatConversation {
  if (typeof value !== "object" || value === null) return false;
  if (!("id" in value) || typeof value.id !== "string" || !value.id) return false;
  if (!("updatedAt" in value) || typeof value.updatedAt !== "number" || !Number.isFinite(new Date(value.updatedAt).getTime())) return false;
  if (!("messages" in value) || !Array.isArray(value.messages)) return false;
  return value.messages.every((message: unknown) =>
    typeof message === "object" && message !== null &&
    "id" in message && typeof message.id === "number" &&
    "text" in message && typeof message.text === "string",
  );
}

export function loadChatHistory(): ChatConversation[] {
  const saved = window.localStorage.getItem(storageKey);
  if (saved === null) return [];
  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(isConversation)) {
    throw new Error("Invalid chat history");
  }
  return parsed;
}

export function saveChatHistory(conversations: ChatConversation[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(conversations));
}
