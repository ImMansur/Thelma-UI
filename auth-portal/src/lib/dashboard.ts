export function getDashboardUrl() {
  return import.meta.env["VITE_DASHBOARD_URL"] || (import.meta.env.DEV ? "http://localhost:5173" : undefined);
}

export function openDashboard() {
  const dashboardUrl = getDashboardUrl();
  if (!dashboardUrl) throw new Error("VITE_DASHBOARD_URL must be set to open the dashboard.");
  window.location.assign(dashboardUrl);
}
