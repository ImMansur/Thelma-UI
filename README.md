# Velvet Product Story

can you make this ui in whatever framework possible. Make luxary and clean. its a landing page for a product

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/af5b1c8c-620b-4652-90c9-3ad9c7f7fbde).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

The repository also contains `dashboard` and `auth-portal`. Install dependencies
and run `npm run dev` in each directory separately. The landing page embeds the
dashboard at `http://localhost:5173` in development. The dashboard uses its own
browser-local data.
The landing-page preview keeps the menu collapsed and disables the profile and
Settings controls; they remain available when the dashboard is opened directly.
The hero displays a subtle animated background until the dashboard preview is ready,
then the background fades as the navigation and hero appear together. If the
dashboard cannot load, the hero appears with an error message instead.
The logo and browser icon are loaded from meetthelma.com.

## Vercel

Deploy the repository as three Vercel projects, with root directories `.`,
`dashboard`, and `auth-portal` respectively. Set these build environment variables
for production and preview deployments:

| Project | Variable | Value |
| --- | --- | --- |
| Landing | `VITE_DASHBOARD_URL` | Dashboard URL |
| Landing | `VITE_AUTH_URL` | Auth portal URL |
| Dashboard | `VITE_AUTH_URL` | Auth portal URL |
| Auth portal | `VITE_DASHBOARD_URL` | Dashboard URL |

The auth portal is a mock: login opens the dashboard without checking credentials,
and signup is not connected to an authentication provider.
