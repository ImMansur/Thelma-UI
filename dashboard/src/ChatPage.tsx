import { CalendarDays, Heart, History, ListChecks, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChatConversation } from "./chat-history";
import "./chat.css";

const suggestions = [
  { icon: CalendarDays, label: "Plan my day", prompt: "Help me plan my day." },
  { icon: ListChecks, label: "Sort my to-dos", prompt: "Help me organize my to-dos." },
  { icon: Heart, label: "Make time for me", prompt: "Help me find a little time for myself." },
];

type ChatPageProps = {
  conversations: ChatConversation[];
  selectedId: string | null;
  error: string;
  onSelect: (id: string | null) => void;
  onDelete: (id: string) => void;
  onSuggestion: (prompt: string) => void;
};

export function ChatPage({ conversations, selectedId, error, onSelect, onDelete, onSuggestion }: ChatPageProps) {
  const [historyOpen, setHistoryOpen] = useState(false);
  const latestMessageRef = useRef<HTMLDivElement>(null);
  const messages = conversations.find((conversation) => conversation.id === selectedId)?.messages ?? [];

  useEffect(() => {
    if (messages.length) latestMessageRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length, selectedId]);

  return (
    <div className="chat-page">
      <header className="chat-heading">
        <div><p className="eyebrow">A LITTLE HELP, WHENEVER YOU NEED IT</p><h1>Chat with THELMA.</h1><p>Think of this as a little space just for you.</p></div>
      </header>

      <section className="chat-space" aria-label="Conversation with THELMA">
        <div className="chat-space-top">
          <div className="chat-avatar"><span className="brand-mark" aria-hidden="true" /></div>
          <div className="chat-identity"><strong>THELMA</strong><span>Your everyday helping hand</span></div>
          <div className="chat-actions">
            <button type="button" className="chat-action" aria-expanded={historyOpen} aria-controls="chat-history" onClick={() => setHistoryOpen(!historyOpen)}><History /><span>History</span></button>
            <button type="button" className="chat-action new-chat" onClick={() => { onSelect(null); setHistoryOpen(false); }}><Plus /><span>New chat</span></button>
          </div>
        </div>
        <div className="chat-conversation">
        {historyOpen && (
          <aside className="chat-history" id="chat-history" aria-label="Chat history">
            <div className="history-heading"><strong>Your chats</strong><span>{conversations.length}</span></div>
            <p>Saved on this browser only.</p>
            <div className="history-list">
              {conversations.length === 0 && <p className="history-empty">Your conversations will appear here.</p>}
              {conversations.map((conversation) => (
                <div className={`history-item${conversation.id === selectedId ? " selected" : ""}`} key={conversation.id}>
                  <button type="button" className="history-select" aria-current={conversation.id === selectedId ? "true" : undefined} onClick={() => { onSelect(conversation.id); setHistoryOpen(false); }}>
                    <strong>{conversation.messages[0]?.text ?? "Conversation"}</strong>
                    <small>{new Date(conversation.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</small>
                  </button>
                  <button type="button" className="history-delete" aria-label={`Delete conversation: ${conversation.messages[0]?.text ?? "Conversation"}`} title="Delete conversation" onClick={() => onDelete(conversation.id)}><Trash2 /></button>
                </div>
              ))}
            </div>
            <small className="history-privacy">Anyone using this browser can see these chats. Logging out won’t remove them.</small>
          </aside>
        )}
        <div className="chat-body">
          <div className="chat-welcome">
            <div className="chat-welcome-icon"><span className="brand-mark" aria-hidden="true" /></div>
            <p className="eyebrow">A LITTLE SPACE TO BREATHE</p>
            <h2>What’s on your mind?</h2>
            <p>From the big picture to the little details, we can figure it out together.</p>
          </div>
          {messages.length === 0 ? (
            <div className="chat-suggestions" aria-label="Conversation starters">
              {suggestions.map(({ icon: Icon, label, prompt }) => (
                <button key={label} type="button" onClick={() => onSuggestion(prompt)}>
                  <span><Icon aria-hidden="true" /></span><strong>{label}</strong><small>Start with this</small>
                </button>
              ))}
            </div>
          ) : (
            <div className="chat-messages" role="log" aria-live="polite" aria-label="Messages">
              {messages.map((message) => (
                <div className="chat-message-group" key={message.id}>
                  <div className="chat-user-message"><span>You</span><p>{message.text}</p></div>
                  <div className="chat-reply"><div className="chat-reply-icon"><span className="brand-mark" aria-hidden="true" /></div><div><strong>THELMA</strong><p>THELMA isn’t connected yet, so your message hasn’t been sent.</p></div></div>
                </div>
              ))}
              <div ref={latestMessageRef} />
            </div>
          )}
        </div>
        </div>
        <div className="chat-footnote">A little help can go a long way.</div>
      </section>
      {error ? <p className="chat-disclaimer chat-error" role="alert">{error}</p> : <p className="chat-disclaimer">Messages stay in this browser. THELMA isn’t connected yet.</p>}
    </div>
  );
}
