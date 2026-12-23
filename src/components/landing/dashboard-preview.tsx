import {
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CircleCheck,
  House,
  Sun,
  UsersRound,
  Utensils,
} from "lucide-react";

const menu = [
  { icon: Sun, label: "Today" },
  { icon: CalendarDays, label: "Calendar" },
  { icon: Check, label: "Tasks" },
  { icon: Utensils, label: "Meals" },
  { icon: House, label: "Household" },
  { icon: UsersRound, label: "Circle" },
];

const briefing = [
  {
    icon: CalendarDays,
    title: "Pickup overlaps your 4:30 meeting",
    detail: "Sam can cover today",
    urgent: true,
  },
  {
    icon: Utensils,
    title: "Dinner is planned: lemon herb chicken",
    detail: "Ingredients added to the list",
  },
  { icon: Bell, title: "RSVP needed for Saturday", detail: "Reply by Thursday" },
];

const events = [
  { time: "8:00 AM", title: "Team meeting" },
  { time: "9:00 AM", title: "Project sync" },
  { time: "4:00 PM", title: "School pickup", highlighted: true },
  { time: "4:30 PM", title: "Client meeting" },
  { time: "6:00 PM", title: "Dinner at home" },
];

export function DashboardPreview() {
  return (
    <div
      className="dashboard-frame"
      role="img"
      aria-label="Preview of THELMA's shared household dashboard"
    >
      <div className="dashboard-sidebar">
        <div className="dashboard-brand">
          <span className="brand-mark" />
        </div>
        <div className="dashboard-menu">
          {menu.map(({ icon: Icon, label }, index) => (
            <span className={`dashboard-menu-item${index === 0 ? " is-current" : ""}`} key={label}>
              <Icon />
            </span>
          ))}
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-topbar">
          <div className="dashboard-greeting">
            <small>Monday, October 14</small>
            <h2>Good morning.</h2>
            <p>Here&apos;s what needs your attention today.</p>
          </div>
          <div className="dashboard-top-actions">
            <Bell />
            <span className="avatar avatar-one">A</span>
            <span className="avatar avatar-two">S</span>
          </div>
        </div>

        <div className="dashboard-overview-grid">
          <div className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <span>Today&apos;s briefing</span>
              <span>3 updates</span>
            </div>
            {briefing.map(({ icon: Icon, title, detail, urgent }) => (
              <div className="briefing-line" key={title}>
                <span className={`mini-icon${urgent ? " is-urgent" : ""}`}>
                  <Icon />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </span>
                <ChevronRight />
              </div>
            ))}
          </div>

          <div className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <span>Today</span>
              <span>View calendar</span>
            </div>
            {events.map(({ time, title, highlighted }) => (
              <div className={`calendar-event${highlighted ? " is-highlighted" : ""}`} key={time}>
                <time>{time}</time>
                <span>{title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-lower-grid">
          <div className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <span>Family handoffs</span>
              <span>View all</span>
            </div>
            <div className="handoff-row">
              <span className="avatar avatar-two">S</span>
              <span>
                <strong>Kids to piano</strong>
                <small>With Sam</small>
              </span>
              <span className="status status-done">Confirmed</span>
            </div>
            <div className="handoff-row">
              <span className="avatar avatar-one">A</span>
              <span>
                <strong>Grocery pickup</strong>
                <small>With you</small>
              </span>
              <span className="status status-open">Open</span>
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <span>This week&apos;s meals</span>
              <span>Plan</span>
            </div>
            <div className="meal-days">
              <span>
                <small>Mon</small> Lemon herb chicken
              </span>
              <span>
                <small>Tue</small> Veg pasta
              </span>
              <span>
                <small>Wed</small> Taco bowls
              </span>
            </div>
          </div>

          <div className="dashboard-panel pulse-panel">
            <div className="dashboard-panel-heading">
              <span>Household pulse</span>
            </div>
            <div className="pulse-content">
              <div className="pulse-ring">
                <strong>72%</strong>
                <small>Calm</small>
              </div>
              <div className="pulse-legend">
                <span>
                  <i className="legend-complete" /> 5 completed
                </span>
                <span>
                  <i className="legend-progress" /> 2 in progress
                </span>
                <span>
                  <i className="legend-later" /> 2 need you
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-footer-note">
          <CircleCheck /> Your home is in good shape. One thing can wait until tomorrow.
        </div>
      </div>
    </div>
  );
}
