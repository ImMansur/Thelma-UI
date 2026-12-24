const dashboardUrl = import.meta.env["VITE_DASHBOARD_URL"] || "http://localhost:5173";

export function openDashboard() {
  window.location.assign(dashboardUrl);
}
