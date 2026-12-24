import { useState, type ReactNode } from "react";
import {
  Bell, BookOpen, CalendarDays, Check, Clock3, Coffee, Gift, Heart, Home, Info,
  Lightbulb, ListChecks, Mail, MapPin, Moon, ShoppingBasket, UsersRound,
  Utensils, type LucideIcon,
} from "lucide-react";
import { CirclePage } from "./CirclePage";
import "./sections.css";

export type Page = "Today" | "Chat" | "Calendar" | "Tasks & Handoffs" | "Meals & Shopping" | "Lists" | "Gifts & Occasions" | "The Circle" | "Briefings" | "Settings";
export type Section = Exclude<Page, "Today" | "Chat">;

const photos = {
  chicken: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=320&h=240&q=80",
  pasta: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=320&h=240&q=80",
  bowl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=320&h=240&q=80",
};

const descriptions: Record<Section, { eyebrow: string; title: string; subtitle: string }> = {
  "Calendar": { eyebrow: "MAKE ROOM FOR WHAT MATTERS", title: "Your family calendar.", subtitle: "Work, home, and everything in between, all in one place." },
  "Tasks & Handoffs": { eyebrow: "A LITTLE LESS TO CARRY", title: "Tasks & handoffs.", subtitle: "Keep the little things moving, together." },
  "Meals & Shopping": { eyebrow: "A SEAT AT THE TABLE", title: "Meals & shopping.", subtitle: "A little planning for easier evenings." },
  "Lists": { eyebrow: "THE LITTLE THINGS, SORTED", title: "Your lists.", subtitle: "A place for everything you don't want to forget." },
  "Gifts & Occasions": { eyebrow: "MAKE SOMEONE'S DAY", title: "Gifts & occasions.", subtitle: "Remember the moments that matter to your people." },
  "The Circle": { eyebrow: "BETTER TOGETHER", title: "Your circle.", subtitle: "The people who help make your days work." },
  "Briefings": { eyebrow: "A MOMENT TO RESET", title: "Your briefings.", subtitle: "A little clarity for the days ahead." },
  "Settings": { eyebrow: "MAKE IT YOURS", title: "Settings.", subtitle: "A little space to make THELMA work for you." },
};

function Panel({ title, note, children, className = "" }: { title: string; note?: string; children: ReactNode; className?: string }) {
  return <section className={`section-panel ${className}`}><div className="section-panel-heading"><h2>{title}</h2>{note && <span>{note}</span>}</div>{children}</section>;
}

function IconTile({ icon: Icon, tone = "peach" }: { icon: LucideIcon; tone?: string }) {
  return <span className={`section-icon ${tone}`}><Icon aria-hidden="true" /></span>;
}

function CheckRow({ title, detail, initial = false }: { title: string; detail?: string; initial?: boolean }) {
  const [checked, setChecked] = useState(initial);
  return <label className={`check-row${checked ? " is-checked" : ""}`}>
    <input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} />
    <span className="check-copy"><strong>{title}</strong>{detail && <small>{detail}</small>}</span>
  </label>;
}

function CalendarPage() {
  const days = [{ day: "MON", date: "13" }, { day: "TUE", date: "14" }, { day: "WED", date: "15" }, { day: "THU", date: "16" }, { day: "FRI", date: "17" }, { day: "SAT", date: "18" }, { day: "SUN", date: "19" }];
  const items = [
    { time: "8:30 AM", title: "Team check-in", detail: "Work · 30 min", tone: "blue" },
    { time: "10:00 AM", title: "Project review", detail: "Work · 1 hour", tone: "blue" },
    { time: "3:45 PM", title: "School pickup", detail: "Family · Sam can help", tone: "peach" },
    { time: "4:30 PM", title: "Client meeting", detail: "Work · 1 hour", tone: "blue" },
    { time: "6:15 PM", title: "Dinner at home", detail: "Family · Veg pasta", tone: "peach" },
  ];
  return <>
    <div className="section-hero calendar-hero"><div><p className="eyebrow">THIS WEEK</p><h2>October 13 – 19</h2><p>A little breathing room for everything on your calendar.</p></div><CalendarDays aria-hidden="true" /></div>
    <div className="week-strip" aria-label="Week of October 13"><div className="week-days">{days.map(({ day, date }) => <div key={day} className={`week-day${date === "14" ? " selected" : ""}`}><span>{day}</span><strong>{date}</strong>{date === "14" && <small>Today</small>}</div>)}</div></div>
    <div className="section-columns"><Panel title="Tuesday’s schedule" note="5 events">
      <div className="schedule-list">{items.map((item) => <div className="schedule-item" key={item.title}><time>{item.time}</time><span className={`schedule-bar ${item.tone}`} /><div><strong>{item.title}</strong><small>{item.detail}</small></div></div>)}</div>
    </Panel><div className="section-stack"><Panel title="Coming up" note="THIS WEEK"><div className="upcoming-item"><span className="date-tile"><strong>16</strong><small>OCT</small></span><div><strong>School RSVP due</strong><small>Thursday · School</small></div></div><div className="upcoming-item"><span className="date-tile"><strong>18</strong><small>OCT</small></span><div><strong>Family movie night</strong><small>Saturday · At home</small></div></div></Panel>
      <div className="little-note"><Info /><div><strong>A little heads-up</strong><p>There’s a 30-minute gap between pickup and your meeting today.</p></div></div></div></div>
  </>;
}

function TasksPage() {
  return <>
    <div className="stat-grid"><div className="stat-card"><IconTile icon={ListChecks} /><div><span>ON YOUR LIST</span><strong>4 tasks</strong><small>For the days ahead</small></div></div><div className="stat-card"><IconTile icon={UsersRound} tone="blue" /><div><span>HANDOFFS</span><strong>2 shared</strong><small>One needs a hand</small></div></div><div className="stat-card"><IconTile icon={Check} tone="sage" /><div><span>LOOK AT YOU GO</span><strong>5 done</strong><small>Nice work this week</small></div></div></div>
    <div className="section-columns"><Panel title="Your to-dos" note="THIS WEEK"><div className="check-list"><CheckRow title="Reply to the school RSVP" detail="Due Thursday · Family" /><CheckRow title="Pick up groceries" detail="Today · Household" /><CheckRow title="Book a dentist appointment" detail="This week · Family" /><CheckRow title="Prepare for project review" detail="Today · Work" initial /></div></Panel>
      <div className="section-stack"><Panel title="Family handoffs" note="2 SHARED"><div className="people-row"><span className="person-icon">S</span><div><strong>Piano drop-off</strong><small>With Sam · Today</small></div><span className="status confirmed">Confirmed</span></div><div className="people-row"><IconTile icon={ShoppingBasket} /><div><strong>Grocery pickup</strong><small>For the household</small></div><span className="status open">Still open</span></div></Panel><div className="little-note"><Heart /><div><strong>Sharing makes space</strong><p>Everything doesn’t have to be on your shoulders.</p></div></div></div></div>
  </>;
}

function MealsPage() {
  const meals = [{ day: "MONDAY", name: "Lemon herb chicken", note: "A bright start to the week", image: photos.chicken }, { day: "TUESDAY", name: "Veg pasta", note: "A cozy family favorite", image: photos.pasta }, { day: "WEDNESDAY", name: "Taco bowls", note: "A little something for everyone", image: photos.bowl }];
  return <>
    <div className="section-hero meals-hero"><div><p className="eyebrow">THIS WEEK'S PLAN</p><h2>Good food, less fuss.</h2><p>Three simple meals to make the week feel a little lighter.</p></div><Utensils aria-hidden="true" /></div>
    <div className="section-columns meals-columns"><Panel title="On the menu" note="OCT 13 – 19"><div className="meal-cards">{meals.map((meal) => <article className="meal-card" key={meal.day}><img src={meal.image} alt="" /><div><span>{meal.day}</span><h3>{meal.name}</h3><p>{meal.note}</p></div></article>)}</div></Panel>
      <div className="section-stack"><Panel title="Shopping list" note="A FEW ESSENTIALS"><div className="check-list"><CheckRow title="Fresh vegetables" detail="Produce" /><CheckRow title="Pasta & sauce" detail="Pantry" /><CheckRow title="Chicken" detail="Dinner" /><CheckRow title="Lemons & herbs" detail="Produce" initial /></div></Panel><div className="little-note"><ShoppingBasket /><div><strong>One less thing to plan</strong><p>Everything for this week’s meals, together in one place.</p></div></div></div></div>
  </>;
}

function ListsPage() {
  return <><div className="section-hero lists-hero"><div><p className="eyebrow">OUT OF YOUR HEAD, ONTO A LIST</p><h2>Keep it all together.</h2><p>From groceries to good ideas, there’s a little space for it all.</p></div><ListChecks aria-hidden="true" /></div>
    <div className="list-board"><Panel title="Groceries" note="4 ITEMS"><div className="list-card-icon"><ShoppingBasket /></div><div className="check-list"><CheckRow title="Fresh vegetables" /><CheckRow title="Pasta & sauce" /><CheckRow title="Milk" /><CheckRow title="Coffee" initial /></div></Panel>
      <Panel title="This week" note="3 ITEMS"><div className="list-card-icon blue"><CalendarDays /></div><div className="check-list"><CheckRow title="School RSVP" /><CheckRow title="Book dentist" /><CheckRow title="Library books" initial /></div></Panel>
      <Panel title="Good ideas" note="3 ITEMS"><div className="list-card-icon sage"><Lightbulb /></div><div className="check-list"><CheckRow title="Try a new walking trail" /><CheckRow title="Plan a movie night" /><CheckRow title="Sunday pancakes" /></div></Panel></div></>;
}

function GiftsPage() {
  return <><div className="section-hero gifts-hero"><div><p className="eyebrow">THE THOUGHT COUNTS</p><h2>Make the little moments big.</h2><p>Thoughtful reminders for the people you love.</p></div><Gift aria-hidden="true" /></div>
    <div className="section-columns"><Panel title="Coming up" note="NEXT FEW WEEKS"><div className="occasion-row"><span className="date-tile"><strong>24</strong><small>OCT</small></span><div><strong>Mom’s birthday</strong><small>A little celebration for someone special</small></div><span className="soft-tag">Birthday</span></div><div className="occasion-row"><span className="date-tile"><strong>02</strong><small>NOV</small></span><div><strong>Sam & Alex’s anniversary</strong><small>Something thoughtful, just for you two</small></div><span className="soft-tag sage">Anniversary</span></div><div className="occasion-row"><span className="date-tile"><strong>15</strong><small>NOV</small></span><div><strong>Ella’s birthday</strong><small>Time to make a wish</small></div><span className="soft-tag">Birthday</span></div></Panel>
      <div className="section-stack"><Panel title="Thoughtful ideas" note="SAVED FOR LATER"><div className="idea-row"><IconTile icon={Gift} /><div><strong>Something for Mom</strong><small>A new book or a cozy afternoon together.</small></div></div><div className="idea-row"><IconTile icon={Heart} tone="sage" /><div><strong>A little thank-you</strong><small>Because the everyday helpers matter, too.</small></div></div></Panel><div className="little-note"><Heart /><div><strong>It’s the thought that counts</strong><p>A small gesture can make someone’s whole day.</p></div></div></div></div></>;
}

function BriefingsPage() {
  return <><div className="section-hero briefing-page-hero"><div><p className="eyebrow">YOUR TUESDAY BRIEFING</p><h2>Take a breath.<br />You’re on top of it.</h2><p>Here’s the short version of what needs your attention today.</p></div><BookOpen aria-hidden="true" /></div>
    <div className="section-columns"><Panel title="The important bits" note="3 FOR TODAY"><div className="digest-row"><IconTile icon={CalendarDays} /><div><strong>Pickup overlaps your 4:30 meeting</strong><p>Sam can cover school pickup. Waiting on confirmation.</p><span>HANDOFF · TODAY</span></div></div><div className="digest-row"><IconTile icon={Mail} tone="blue" /><div><strong>The school RSVP is due Thursday</strong><p>The form is ready. Nothing sent yet.</p><span>SCHOOL · THURSDAY</span></div></div><div className="digest-row"><IconTile icon={MapPin} /><div><strong>Leave by 3:45 for piano</strong><p>Traffic leaves little room after pickup.</p><span>FAMILY · TODAY</span></div></div></Panel>
      <div className="section-stack"><Panel title="A look ahead" note="YOUR WEEK"><div className="idea-row"><IconTile icon={Clock3} tone="blue" /><div><strong>A full afternoon</strong><small>Pickup, piano, and a client meeting are on the calendar today.</small></div></div><div className="idea-row"><IconTile icon={Utensils} /><div><strong>Dinner is sorted</strong><small>Veg pasta is on the menu tonight.</small></div></div></Panel><div className="little-note"><Coffee /><div><strong>One thing at a time</strong><p>You’ve got a plan. THELMA will help you keep track.</p></div></div></div></div></>;
}

function SettingsPage() {
  return <><div className="section-columns settings-columns"><div className="section-stack"><Panel title="Your profile" note="DEMO ACCOUNT"><div className="settings-profile"><span className="member-avatar peach">A</span><div><strong>Alex Morgan</strong><small>Household organizer</small></div></div><div className="setting-info"><span>Name</span><strong>Alex Morgan</strong></div><div className="setting-info"><span>Household</span><strong>The Morgan Household</strong></div></Panel>
      <Panel title="Notifications" note="PREFERENCES"><div className="setting-toggle"><IconTile icon={Bell} /><div><strong>Daily briefing</strong><small>A gentle overview to start your day.</small></div><label className="switch"><input type="checkbox" defaultChecked aria-label="Daily briefing notifications" /><span /></label></div><div className="setting-toggle"><IconTile icon={CalendarDays} tone="blue" /><div><strong>Upcoming reminders</strong><small>A heads-up for the things that matter.</small></div><label className="switch"><input type="checkbox" defaultChecked aria-label="Upcoming reminders" /><span /></label></div><div className="setting-toggle"><IconTile icon={Moon} tone="sage" /><div><strong>Quiet hours</strong><small>Make a little room to unplug.</small></div><label className="switch"><input type="checkbox" aria-label="Quiet hours" /><span /></label></div></Panel></div>
      <div className="section-stack"><div className="section-hero settings-hero"><div><p className="eyebrow">MADE FOR YOUR LIFE</p><h2>A little more room for you.</h2><p>THELMA works best when it feels like home.</p></div><Home aria-hidden="true" /></div><div className="little-note"><Info /><div><strong>Just a preview</strong><p>These preferences are examples and won’t be saved yet.</p></div></div></div></div></>;
}

export function SectionPage({ page }: { page: Section }) {
  const info = descriptions[page];
  return <div className="section-page" key={page}>
    <header className="section-heading"><p className="eyebrow">{info.eyebrow}</p><h1>{info.title}</h1><p>{info.subtitle}</p></header>
    {page === "The Circle" ? <div className="sample-notice">Saved in this browser <span>·</span> Roles are labels, not account access</div> : <div className="sample-notice">Sample household data <span>·</span> Changes are only for this preview</div>}
    {page === "Calendar" && <CalendarPage />}
    {page === "Tasks & Handoffs" && <TasksPage />}
    {page === "Meals & Shopping" && <MealsPage />}
    {page === "Lists" && <ListsPage />}
    {page === "Gifts & Occasions" && <GiftsPage />}
    {page === "The Circle" && <CirclePage />}
    {page === "Briefings" && <BriefingsPage />}
    {page === "Settings" && <SettingsPage />}
  </div>;
}
