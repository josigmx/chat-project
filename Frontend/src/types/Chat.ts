export type Role = "user" | "assistant";

// One message of the conversation, as it is shown on the page
export interface ChatMessage {
  id: number;       // unique id for React
  role: Role;       // who said it: the user or the chat
  content: string;
}
