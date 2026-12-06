import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import { API_URL, getErrorMessage } from "../utils/api";
import MessageBubble from "../components/MessageBubble";
import type { ChatMessage } from "../types/Chat";

const MAX_MESSAGE_LENGTH = 2000;

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<string>("");   // "" = no conversation yet
  const [text, setText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const nextId = useRef<number>(1);                  // a unique id for every message on the page
  const bottomRef = useRef<HTMLDivElement>(null);

  // every new message -> scroll to the end of the conversation
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Asks the server to open a new conversation and returns its id
  async function createConversation(): Promise<string> {
    const response = await fetch(`${API_URL}/conversations`, { method: "POST" });
    if (!response.ok) {
      throw new Error(await getErrorMessage(response, "Failed to start a conversation"));
    }
    const data: { conversationId: string } = await response.json();
    return data.conversationId;
  }

  async function sendMessage(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const message = text.trim();

    if (!message) {
      setError("Please write a message");
      return;
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      setError(`A message can be up to ${MAX_MESSAGE_LENGTH} characters`);
      return;
    }

    setLoading(true);
    setError("");
    try {
      // the first message opens a conversation; the next ones continue the SAME conversation
      let id = conversationId;
      if (!id) {
        id = await createConversation();
        setConversationId(id);
      }

      // show the user's message at once
      setMessages((list) => [...list, { id: nextId.current++, role: "user", content: message }]);
      setText("");

      const response = await fetch(`${API_URL}/conversations/${id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });

      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Failed to get an answer"));
      }

      const data: { answer: string } = await response.json();
      setMessages((list) => [...list, { id: nextId.current++, role: "assistant", content: data.answer }]);
    } catch (err) {
      setError(err instanceof TypeError ? "Cannot reach the server. Please try again later." : (err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  // Clears the page; the next message will open a new conversation on the server
  function startNewConversation() {
    setMessages([]);
    setConversationId("");
    setText("");
    setError("");
  }

  return (
    <div className="page chat-page">
      <div className="page-header">
        <h1>Chat</h1>
        <button className="btn btn-light" onClick={startNewConversation} disabled={loading}>
          + New conversation
        </button>
      </div>

      <div className="chat-box">
        {messages.length === 0 && !loading && (
          <p className="status">Ask anything to start a conversation.</p>
        )}

        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}

        {loading && <p className="typing">Chat is thinking...</p>}

        <div ref={bottomRef} />
      </div>

      {error && <p className="form-error">{error}</p>}

      <form className="chat-form" onSubmit={sendMessage} noValidate>
        <input
          className="chat-input"
          placeholder="Write a message..."
          value={text}
          maxLength={MAX_MESSAGE_LENGTH}
          onChange={(e) => setText(e.target.value)}
          aria-label="Message"
          dir="auto"
          autoFocus
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
