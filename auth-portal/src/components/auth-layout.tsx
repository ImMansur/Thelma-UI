import type { ReactNode } from "react";
import duskPhoto from "@/assets/thelma-dusk.jpg";
import homePhoto from "@/assets/thelma-home.jpg";

const scenes = {
  dusk: { photo: duskPhoto, caption: "More room for what matters." },
  home: { photo: homePhoto, caption: "A little more room to breathe." },
};

type AuthLayoutProps = {
  documentTitle: string;
  scene: keyof typeof scenes;
  title: string;
  intro: string;
  leaving?: boolean;
  children: ReactNode;
};

export function AuthLayout({ documentTitle, scene, title, intro, leaving = false, children }: AuthLayoutProps) {
  const { photo, caption } = scenes[scene];

  return (
    <>
      <div className={`auth-page${leaving ? " is-leaving" : ""}`}>
        <title>{documentTitle}</title>
        <aside className="auth-visual">
          <div className="auth-photo" data-scene={scene}>
            <img src={photo} alt="" />
          </div>
          <div className="brand-lockup">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-copy">
              <strong>THELMA</strong>
              <small>The app for working families</small>
            </span>
          </div>
          <p className="auth-caption">{caption}</p>
        </aside>
        <main className="auth-panel">
          <div className="auth-content">
            <h1>{title}</h1>
            <p className="auth-intro">{intro}</p>
            {children}
          </div>
        </main>
      </div>
      {leaving && (
        <div className="login-transition" role="status" aria-live="polite">
          <div className="transition-mark"><span className="brand-mark" aria-hidden="true" /></div>
          <p>Welcome to THELMA</p>
          <strong>A little more room<br />for your day.</strong>
          <div className="transition-dots" aria-hidden="true"><span /><span /><span /></div>
        </div>
      )}
    </>
  );
}
