# THELMA dashboard

A responsive dashboard design built with React, TypeScript, and Vite.

```sh
npm install
npm run dev
```

Run `npm run build` to type-check and create a production build. Run `npm test`
with Node 22.6 or later to check local storage.

The household data is illustrative. Sidebar checkboxes and settings are interactive
previews; changes are not saved or connected to a backend. The Circle starts with
sample members and saves additions, edits, and removals in this browser. Roles are
labels only, not invitations or account permissions. People, pets, and caregivers
can be filtered by category; profile photos are illustrative placeholders. Circle data remains after logout
and is visible to anyone using this browser profile. Briefing
details and the assistant also show preview messages. Chat history is stored locally
in the browser, is not sent to THELMA, and remains after logging out. Anyone using
the same browser profile can see it; conversations can be deleted in Chat history.
Fonts and sample photos are loaded from Google Fonts and Unsplash.

The profile menu links to the auth portal at `http://localhost:5180/login` in
development. Set `VITE_AUTH_URL` to the auth portal's origin for production builds.
The landing-page dashboard preview keeps the menu collapsed and disables the profile
and Settings controls while keeping the other navigation available.
Neither app is connected to an authentication provider yet, so the link does not
revoke a session. Connect provider sign-out before using it as a real logout.
