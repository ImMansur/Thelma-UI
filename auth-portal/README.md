# THELMA auth portal

Login and sign up pages that share the landing page's design (`..`).

```sh
npm install
npm run dev
```

- `/login` and `/signup` are the two pages. Any other path goes to `/login`.
- Login is a demo in every environment: it opens the dashboard without checking or sending the
  optional email and password. In development the dashboard defaults to `http://localhost:5173`;
  set `VITE_DASHBOARD_URL` for production.
- Sign up is not connected to an auth provider. Replace the demo login and connect a provider before
  using real accounts.
- This is a single-page app, so the host must serve `index.html` for every path.
- Colours, buttons and the brand mark in `src/styles.css` are copied from the landing page. Change
  both when the brand changes.
