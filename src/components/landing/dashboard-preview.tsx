import { useEffect, useRef, useState } from "react";

const dashboardUrl =
  import.meta.env.VITE_DASHBOARD_URL || (import.meta.env.DEV && "http://localhost:5173");

export function DashboardPreview({ onSettled }: { onSettled: (ready: boolean) => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const originRef = useRef<string | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  function requestReady() {
    if (originRef.current) {
      iframeRef.current?.contentWindow?.postMessage("thelma:preview-check", originRef.current);
    }
  }

  useEffect(() => {
    if (!dashboardUrl) {
      onSettled(true);
      return;
    }

    try {
      const url = new URL(dashboardUrl, window.location.href);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        setUnavailable(true);
        onSettled(true);
        return;
      }
      originRef.current = url.origin;
    } catch {
      setUnavailable(true);
      onSettled(true);
      return;
    }

    let settled = false;
    let revealTimeout: number | undefined;
    const timeout = window.setTimeout(() => {
      settled = true;
      setUnavailable(true);
      onSettled(true);
    }, 10000);
    function handleMessage(event: MessageEvent) {
      if (
        settled ||
        event.origin !== originRef.current ||
        event.source !== iframeRef.current?.contentWindow ||
        event.data !== "thelma:preview-ready"
      ) return;
      settled = true;
      window.clearTimeout(timeout);
      revealTimeout = window.setTimeout(() => onSettled(true), 500);
    }

    window.addEventListener("message", handleMessage);
    requestReady();
    return () => {
      window.clearTimeout(timeout);
      window.clearTimeout(revealTimeout);
      window.removeEventListener("message", handleMessage);
    };
  }, [onSettled]);

  return (
    <div className="dashboard-frame dashboard-embed">
      {dashboardUrl && !unavailable ? (
        <iframe
          ref={iframeRef}
          title="Interactive THELMA dashboard"
          name="thelma-dashboard-preview"
          src={dashboardUrl}
          sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
          onLoad={requestReady}
        />
      ) : unavailable ? (
        <p>Dashboard preview couldn’t load. Check the dashboard server and reload this page.</p>
      ) : (
        <p>Dashboard unavailable. Set VITE_DASHBOARD_URL to enable the interactive preview.</p>
      )}
    </div>
  );
}
