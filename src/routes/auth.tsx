import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { lovable } from "@/integrations/lovable-client";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { error_description?: string; error?: string } => ({
    ...(typeof search["error"] === "string" ? { error: search["error"] } : {}),
    ...(typeof search["error_description"] === "string" ? { error_description: search["error_description"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Admin Sign In | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Sign in to manage the DUS website content." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Sign In | DUS" },
      { property: "og:description", content: "DUS website admin panel sign in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const router = useRouter();
  const { lang } = useLang();
  const search = Route.useSearch();
  const { data: session } = lovable.auth.useSession();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const start = (mode: "in" | "up") => {
    setBusy(true); setErr("");
    const opts = { callbackURL: "/admin", errorCallbackURL: "/auth", locale: lang };
    const p = mode === "in" ? lovable.auth.signIn(opts) : lovable.auth.signUp(opts);
    void p.then(async (res) => {
      setBusy(false);
      if (res?.error) { setErr("Sign in did not complete. Please try again."); return; }
      await router.invalidate();
      void nav({ to: "/admin", replace: true });
    });
  };

  const failed = search.error ? (search.error_description || "Sign in did not complete.") : "";

  return (
    <div className="d-flex align-items-center justify-content-center bg-light" style={{ minHeight: "100vh", padding: 16 }}>
      <div className="bg-white shadow p-5" style={{ width: "100%", maxWidth: 420, borderTop: "4px solid var(--primary)" }}>
        <img src="/media/dus_logo_clear.png" alt="DUS logo" style={{ height: 70, width: "auto" }} className="mb-3" />
        <h1 className="display-6 mb-1">DUS Admin</h1>
        <p className="text-muted mb-4">Sign in to edit your website.</p>
        {(err || failed) && <p className="text-danger">{err || failed}</p>}
        {session ? (
          <button className="btn btn-primary w-100 py-3" onClick={() => void nav({ to: "/admin" })}>Open admin panel</button>
        ) : (
          <>
            <button className="btn btn-primary w-100 py-3 mb-2" disabled={busy} onClick={() => start("in")}>{busy ? "Signing in…" : "Sign In"}</button>
            <button className="btn btn-light border w-100 py-2" disabled={busy} onClick={() => start("up")}>Create admin account</button>
          </>
        )}
        <a href="/" className="d-block text-center mt-3">← Back to website</a>
      </div>
    </div>
  );
}
