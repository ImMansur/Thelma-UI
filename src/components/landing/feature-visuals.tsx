export function CalendarVisual() {
  return (
    <div className="timeline" aria-hidden="true">
      <div className="timeline-hours">
        <span>3 PM</span>
        <span>4 PM</span>
        <span>5 PM</span>
        <span>6 PM</span>
      </div>
      <div className="timeline-labels">
        <span>Work</span>
        <span>Home</span>
      </div>
      <div className="timeline-track">
        <span className="timeline-overlap" />
        <span className="timeline-event is-work" style={{ left: "37.5%" }}>
          Client meeting
        </span>
        <span className="timeline-event is-home" style={{ left: "25%" }}>
          School pickup
        </span>
        <span className="timeline-event is-home" style={{ left: "75%" }}>
          Dinner at home
        </span>
      </div>
      <p className="timeline-note">
        <span className="avatar avatar-two">S</span> Sam can cover pickup today
      </p>
    </div>
  );
}

export function HandoffVisual() {
  return (
    <div className="tile-list tile-handoffs" aria-hidden="true">
      <div>
        <span className="avatar avatar-two">S</span>
        <span>
          <strong>Kids to piano</strong>
          <small>Assigned to Sam</small>
        </span>
        <span className="status status-done">Confirmed</span>
      </div>
      <div>
        <span className="avatar avatar-one">A</span>
        <span>
          <strong>Grocery pickup</strong>
          <small>Assigned to you</small>
        </span>
        <span className="status status-open">Open</span>
      </div>
    </div>
  );
}

export function MealVisual() {
  return (
    <div className="tile-list tile-meals" aria-hidden="true">
      <div>
        <span>Mon</span>
        <strong>Lemon herb chicken</strong>
      </div>
      <div>
        <span>Tue</span>
        <strong>Veg pasta</strong>
      </div>
      <div>
        <span>Wed</span>
        <strong>Taco bowls</strong>
      </div>
    </div>
  );
}

export function BriefingVisual() {
  return (
    <div className="tile-briefings" aria-hidden="true">
      <div>
        <span>Morning</span>
        <p>Pickup overlaps with your 4:30 meeting.</p>
      </div>
      <div>
        <span>Midday</span>
        <p>Dinner ingredients are on the list.</p>
      </div>
      <div>
        <span>Evening</span>
        <p>Saturday’s RSVP is due by Thursday.</p>
      </div>
    </div>
  );
}
