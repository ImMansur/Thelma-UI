import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight, Bell, CalendarCheck, CarFront, Check, ChevronDown, Gift,
  Home, Info, Laptop, List, LogOut, Mail, MessageCircle, PanelLeftClose, PanelLeftOpen, Send, Settings,
  UsersRound, Utensils, X, type LucideIcon,
} from "lucide-react";
import { SectionPage, type Page } from "./SectionPage";
import { ChatPage } from "./ChatPage";
import { loadChatHistory, saveChatHistory, type ChatConversation } from "./chat-history";

const avatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80";
const authUrl = import.meta.env.VITE_AUTH_URL || (import.meta.env.DEV && "http://localhost:5180");
const loginUrl = authUrl ? `${authUrl.replace(/\/+$/, "")}/login` : undefined;

const navigation: { name: Page; icon: LucideIcon }[] = [
  { name: "Today", icon: Home },
  { name: "Chat", icon: MessageCircle },
  { name: "Calendar", icon: CalendarCheck },
  { name: "Tasks & Handoffs", icon: Check },
  { name: "Meals & Shopping", icon: Utensils },
  { name: "Lists", icon: List },
  { name: "Gifts & Occasions", icon: Gift },
  { name: "The Circle", icon: UsersRound },
  { name: "Briefings", icon: CalendarCheck },
];

const pagePaths: Record<Page, string> = {
  "Today": "today",
  "Chat": "chat",
  "Calendar": "calendar",
  "Tasks & Handoffs": "tasks",
  "Meals & Shopping": "meals",
  "Lists": "lists",
  "Gifts & Occasions": "gifts",
  "The Circle": "circle",
  "Briefings": "briefings",
  "Settings": "settings",
};
const pages: Page[] = [...navigation.map(({ name }) => name), "Settings"];

function currentPage(): Page {
  return pages.find((page) => pagePaths[page] === window.location.hash.slice(1)) ?? "Today";
}

const briefings = [
  {
    icon: CalendarCheck, color: "peach", title: "Pickup overlaps your 4:30 meeting",
    description: "Sam can cover school pickup. Waiting on confirmation.",
    action: "Check handoff", dialogTitle: "School pickup handoff",
    detail: "Sam can cover school pickup while you’re in your meeting. Confirmation is still pending.",
  },
  {
    icon: Mail, color: "blue", title: "The school RSVP is due Thursday",
    description: "The form is ready. Nothing sent yet.",
    action: "Review RSVP", dialogTitle: "School RSVP",
    detail: "The school RSVP form is ready to review and is due Thursday. Nothing has been sent yet.",
  },
  {
    icon: CarFront, color: "peach", title: "Leave by 3:45 for piano",
    description: "Traffic leaves little room after pickup.",
    action: "View route", dialogTitle: "Piano drop-off",
    detail: "Plan to leave by 3:45 for piano. Traffic leaves little room after school pickup.",
  },
];

const events = [
  { time: "8:30 AM", title: "Team check-in", type: "Work", icon: Laptop },
  { time: "10:00 AM", title: "Project review", type: "Work", icon: Laptop },
  { time: "3:45 PM", title: "School pickup", type: "Home", icon: UsersRound },
  { time: "4:30 PM", title: "Client meeting", type: "Work", icon: Laptop },
  { time: "6:15 PM", title: "Dinner at home", type: "Home", icon: Utensils },
];

const meals = [
  { day: "Mon", name: "Lemon herb chicken", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=160&h=160&q=80" },
  { day: "Tue", name: "Veg pasta", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=160&h=160&q=80" },
  { day: "Wed", name: "Taco bowls", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=160&h=160&q=80" },
];

type Detail = { title: string; description: string };

function App() {
  const isLandingPreview = window.self !== window.top && window.name === "thelma-dashboard-preview";
  const [menuOpen, setMenuOpen] = useState(() => !isLandingPreview && !window.matchMedia("(max-width: 600px)").matches);
  const [page, setPage] = useState<Page>(currentPage);
  const [profileOpen, setProfileOpen] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState(() => {
    try {
      return { conversations: loadChatHistory(), error: "", readOnly: false };
    } catch {
      console.error("Could not load chat history from this browser.");
      return { conversations: [] as ChatConversation[], error: "Couldn’t load chat history. New messages won’t be saved; your existing browser data hasn’t been changed.", readOnly: true };
    }
  });
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const assistantInputRef = useRef<HTMLInputElement>(null);
  const selectedChat = chatHistory.conversations.find((conversation) => conversation.id === selectedChatId);

  useEffect(() => {
    if (!isLandingPreview) return;
    function handlePreviewCheck(event: MessageEvent) {
      if (event.source === window.parent && event.data === "thelma:preview-check") {
        window.parent.postMessage("thelma:preview-ready", event.origin);
      }
    }
    window.addEventListener("message", handlePreviewCheck);
    window.parent.postMessage("thelma:preview-ready", "*");
    return () => window.removeEventListener("message", handlePreviewCheck);
  }, [isLandingPreview]);

  useEffect(() => {
    function handlePageChange() {
      setPage(currentPage());
      window.scrollTo({ top: 0 });
    }
    window.addEventListener("hashchange", handlePageChange);
    return () => window.removeEventListener("hashchange", handlePageChange);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (detail && !dialog.open) dialog.showModal();
    if (!detail && dialog.open) dialog.close();
  }, [detail]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && profileOpen) {
        setProfileOpen(false);
        profileButtonRef.current?.focus();
      } else if (event.key === "Escape" && menuOpen && !detail && !isLandingPreview) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, profileOpen, detail, isLandingPreview]);

  useEffect(() => {
    if (!profileOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !profileRef.current?.contains(event.target)) setProfileOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [profileOpen]);

  function showSection(section: Page) {
    if (!isLandingPreview && window.matchMedia("(max-width: 600px)").matches) setMenuOpen(false);
    window.location.hash = pagePaths[section];
  }

  function showPreview(section: string) {
    setDetail({ title: section, description: `${section} is a preview in this dashboard design. Your household information will appear here when connected.` });
  }

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = message.trim();
    if (!text) {
      assistantInputRef.current?.focus();
      return;
    }
    const now = Date.now();
    let id = selectedChat?.id;
    if (!id) {
      let candidate = now;
      while (chatHistory.conversations.some((conversation) => conversation.id === String(candidate))) candidate += 1;
      id = String(candidate);
    }
    const conversation: ChatConversation = {
      id,
      updatedAt: now,
      messages: [...(selectedChat?.messages ?? []), { id: selectedChat?.messages.length ?? 0, text }],
    };
    updateChatHistory([conversation, ...chatHistory.conversations.filter((item) => item.id !== conversation.id)]);
    setSelectedChatId(conversation.id);
    setMessage("");
    showSection("Chat");
  }

  function updateChatHistory(conversations: ChatConversation[]) {
    if (chatHistory.readOnly) {
      setChatHistory({ ...chatHistory, conversations });
      return;
    }
    try {
      saveChatHistory(conversations);
      setChatHistory({ conversations, error: "", readOnly: false });
    } catch {
      console.error("Could not save chat history to this browser.");
      setChatHistory({ conversations, error: "Couldn’t save chat history. Changes are only in memory and may not be reflected after refresh.", readOnly: false });
    }
  }

  function selectChat(id: string | null) {
    setSelectedChatId(id);
    setMessage("");
  }

  function deleteChat(id: string) {
    if (!window.confirm("Delete this conversation from this browser?")) return;
    updateChatHistory(chatHistory.conversations.filter((conversation) => conversation.id !== id));
    if (selectedChatId === id) selectChat(null);
  }

  function chooseSuggestion(prompt: string) {
    setMessage(prompt);
    assistantInputRef.current?.focus();
  }

  return (
    <div className={`app${isLandingPreview ? " is-landing-preview" : ""}`}>
      {menuOpen && !isLandingPreview && <button className="menu-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? "is-open" : "is-closed"}`} id="sidebar" aria-label="Main navigation">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true" />
          <div><strong>THELMA</strong><small>The app for working families</small></div>
          {!isLandingPreview && <button className="menu-close icon-button" aria-label="Close menu" title="Close menu" onClick={() => { setMenuOpen(false); menuButtonRef.current?.focus(); }}><PanelLeftClose /></button>}
        </div>
        <nav className="navigation" aria-label="Dashboard sections">
          {navigation.map(({ name, icon: Icon }) => (
            <button key={name} className={`nav-item${name === page ? " active" : ""}`} aria-label={name} title={name} aria-current={name === page ? "page" : undefined} onClick={() => showSection(name)}>
              <Icon /><span>{name}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className={`nav-item${page === "Settings" ? " active" : ""}`} aria-label="Settings" title="Settings" aria-current={page === "Settings" ? "page" : undefined} disabled={isLandingPreview} onClick={() => showSection("Settings")}><Settings /><span>Settings</span></button>
        </div>
      </aside>

      <main className={`main-content${page === "Chat" ? " chat-layout" : ""}`}>
        <header className="topbar">
          <div className="topbar-left">
            <button ref={menuButtonRef} className="menu-toggle icon-button" aria-label={menuOpen ? "Collapse menu" : "Expand menu"} title={menuOpen ? "Collapse menu" : "Expand menu"} aria-controls="sidebar" aria-expanded={menuOpen} disabled={isLandingPreview} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <PanelLeftClose /> : <PanelLeftOpen />}</button>
            <button className="household-select" onClick={() => showPreview("Household")}><Home /><span>The Morgan Household</span><ChevronDown className="chevron" /></button>
          </div>
          <div className="topbar-right">
            <span className="date">Tue, 14 Oct</span><span className="topbar-divider" />
            <button className="notification icon-button" aria-label="Notifications" onClick={() => showPreview("Notifications")}><Bell /><span /></button>
            <div className="profile-menu" ref={profileRef}>
              <button ref={profileButtonRef} className="top-avatar" aria-label="Alex Morgan's profile" aria-expanded={profileOpen} aria-controls="profile-menu" disabled={isLandingPreview} onClick={() => setProfileOpen(!profileOpen)}><img className="avatar" src={avatar} alt="" /></button>
              {profileOpen && (
                <div className="profile-popover" id="profile-menu">
                  <strong>Alex Morgan</strong>
                  <span>Demo account</span>
                  {!isLandingPreview && (loginUrl ? <a href={loginUrl}><LogOut />Log out</a> : <p>Set VITE_AUTH_URL to enable the login link.</p>)}
                  <small>Demo only. Authentication is not connected yet.</small>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className={`dashboard${page === "Chat" ? " chat-dashboard" : ""}`}>
          {page === "Today" ? <>
          <section className="greeting"><p className="eyebrow">YOUR TUESDAY</p><h1>Good morning, Alex.</h1><p>Here’s what needs your attention today.</p></section>
          <section className="briefing" aria-labelledby="briefing-title">
            <div className="briefing-intro"><p className="eyebrow">THELMA’S BRIEFING</p><h2 id="briefing-title">3 things<br /> for today.</h2><div className="briefing-hills" aria-hidden="true" /></div>
            <div className="briefing-list">
              {briefings.map(({ icon: Icon, color, title, description, action, dialogTitle, detail: text }, index) => (
                <div className="briefing-row" key={title}>
                  <span className={`brief-icon ${color}`}><Icon /></span>
                  <div className="brief-copy"><strong>{title}</strong><span>{description}</span></div>
                  <button className={`pill-button${index === 0 ? " filled" : ""}`} onClick={() => setDetail({ title: dialogTitle, description: text })}>{action}<ArrowRight /></button>
                </div>
              ))}
            </div>
          </section>

          <div className="dashboard-grid">
            <section className="card glance-card" aria-labelledby="glance-title">
              <div className="card-heading"><h2 id="glance-title">Today at a glance</h2><button className="text-link" onClick={() => showSection("Calendar")}>Open calendar <ArrowRight /></button></div>
              <div className="timeline">
                {events.map(({ time, title, type, icon: Icon }) => (
                  <div className={`timeline-row ${type === "Home" ? "home-event" : "work"}`} key={title}>
                    <time>{time}</time><span className="timeline-dot" /><div className="event"><Icon /><strong>{title}</strong><span>{type}</span></div>
                  </div>
                ))}
              </div>
              <div className="timeline-note"><Info /><span>A 30-minute gap between pickup and your meeting.</span></div>
            </section>

            <section className="card handoffs-card" aria-labelledby="handoffs-title">
              <div className="card-heading"><h2 id="handoffs-title">Family handoffs</h2><button className="text-link" onClick={() => showSection("Tasks & Handoffs")}>View all <ArrowRight /></button></div>
              <div className="handoff-row"><span className="person-icon">S</span><div className="handoff-copy"><strong>Piano drop-off</strong><span>With Sam</span></div><span className="status confirmed"><Check />Confirmed</span></div>
              <div className="handoff-row"><span className="person-icon group"><UsersRound /></span><div className="handoff-copy"><strong>Grocery pickup</strong><span>For the household</span></div><span className="status open">Still open</span></div>
            </section>

            <section className="card meals-card" aria-labelledby="meals-title">
              <div className="card-heading"><h2 id="meals-title">This week’s meals</h2><button className="text-link" onClick={() => showSection("Meals & Shopping")}>View meal plan <ArrowRight /></button></div>
              <div className="meals">{meals.map((meal) => <div className="meal" key={meal.day}><img src={meal.image} alt={meal.name} /><div><span>{meal.day}</span><strong>{meal.name}</strong></div></div>)}</div>
            </section>

            <section className="card pulse-card" aria-labelledby="pulse-title">
              <h2 id="pulse-title">Household pulse</h2>
              <div className="pulse-content"><div className="progress-ring" role="img" aria-label="72 percent on track"><div><strong>72%</strong><span>On track</span></div></div>
                <ul className="pulse-legend"><li><span className="legend-dot green" />5 completed</li><li><span className="legend-dot yellow" />2 in progress</li><li><span className="legend-dot coral" />2 need attention</li></ul>
              </div>
            </section>
          </div>
          </> : page === "Chat" ? <ChatPage conversations={chatHistory.conversations} selectedId={selectedChatId} error={chatHistory.error} onSelect={selectChat} onDelete={deleteChat} onSuggestion={chooseSuggestion} /> : <SectionPage key={page} page={page} />}
          <div className="assistant-dock">
            <form className="assistant-bar" onSubmit={submitMessage}>
              <label className="sr-only" htmlFor="assistant-input">Tell THELMA what’s on your mind</label>
              <input ref={assistantInputRef} id="assistant-input" type="text" placeholder="Tell THELMA what’s on your mind..." autoComplete="off" value={message} onChange={(event) => setMessage(event.target.value)} />
              <button className="send-button" type="submit" aria-label="Send message"><Send /></button>
            </form>
          </div>
        </div>
      </main>
      <dialog ref={dialogRef} aria-labelledby="dialog-title" onClose={() => setDetail(null)}>
        <div className="dialog-top"><span className="eyebrow">THELMA</span><button className="icon-button dialog-close" aria-label="Close" onClick={() => setDetail(null)}><X /></button></div>
        <h2 id="dialog-title">{detail?.title}</h2><p>{detail?.description}</p><button className="dialog-done" onClick={() => setDetail(null)}>Got it</button>
      </dialog>
    </div>
  );
}

export default App;
