import type { ChatMessage } from "../types/Chat";

// The user's messages are on one side, the chat's messages on the other side
export default function MessageBubble({ message }: { message: ChatMessage }) {
  return (
    <div className={`message-row ${message.role}`}>
      <div className="message-bubble" dir="auto">
        <span className="message-author">{message.role === "user" ? "You" : "Chat"}</span>
        <p>{message.content}</p>
      </div>
    </div>
  );
}
