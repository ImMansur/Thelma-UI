// Where the auth portal is hosted. Set VITE_AUTH_URL (including https://) when deploying;
// without it, production builds leave the Log in links out.
const authUrl = import.meta.env.VITE_AUTH_URL || (import.meta.env.DEV && "http://localhost:5180");

export const loginUrl = authUrl ? `${authUrl.replace(/\/+$/, "")}/login` : undefined;
