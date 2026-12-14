"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { api, ApiError } from "./api";
import { MessagesPanel } from "./messages-panel";
import { PhotosPanel } from "./photos-panel";
import { ProjectsPanel } from "./projects-panel";
import { ErrorText, inputClass, Label, Panel } from "./ui";

type Auth = { state: "loading" } | { state: "signed-out" } | { state: "signed-in"; email: string };
const tabs = ["Messages", "Projects", "Photos"] as const;
type Tab = (typeof tabs)[number];

/** The whole admin panel: sign-in, then tabs for messages and content. */
export function AdminApp() {
  const [auth, setAuth] = useState<Auth>({ state: "loading" });
  const [tab, setTab] = useState<Tab>("Messages");

  // On first load, ask the API whether this browser is already signed in.
  useEffect(() => {
    let ignore = false;
    api<{ email: string }>("auth/me")
      .then((me) => !ignore && setAuth({ state: "signed-in", email: me.email }))
      .catch(() => !ignore && setAuth({ state: "signed-out" }));
    return () => {
      ignore = true;
    };
  }, []);

  async function signOut() {
    await api("auth/logout", { method: "POST" }).catch(() => undefined);
    setAuth({ state: "signed-out" });
  }

  if (auth.state === "loading") {
    return <p className="text-fg-muted" role="status">Loading…</p>;
  }
  if (auth.state === "signed-out") {
    return <LoginForm onSignedIn={(email) => setAuth({ state: "signed-in", email })} />;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-label text-fg-subtle uppercase">
            <span className="text-accent">Admin</span> — {auth.email}
          </p>
          <h1 className="mt-3 text-h2">Studio dashboard</h1>
        </div>
        <Button variant="secondary" onClick={signOut}>
          Sign out
        </Button>
      </div>

      <div role="tablist" aria-label="Admin sections" className="mt-10 flex gap-2 border-b border-line">
        {tabs.map((name) => (
          <button
            key={name}
            role="tab"
            type="button"
            id={`tab-${name}`}
            aria-selected={tab === name}
            aria-controls={`panel-${name}`}
            onClick={() => setTab(name)}
            className={cn(
              "-mb-px inline-flex min-h-11 items-center border-b-2 px-4 text-sm transition-colors",
              tab === name
                ? "border-accent text-fg"
                : "border-transparent text-fg-muted hover:text-fg",
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-8">
        {tab === "Messages" ? <MessagesPanel /> : null}
        {tab === "Projects" ? <ProjectsPanel /> : null}
        {tab === "Photos" ? <PhotosPanel /> : null}
      </div>
    </div>
  );
}

function LoginForm({ onSignedIn }: { onSignedIn: (email: string) => void }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError(null);
    try {
      const me = await api<{ email: string }>("auth/login", { method: "POST", body: data });
      onSignedIn(me.email);
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 429
          ? "Too many attempts. Please wait 15 minutes."
          : "Wrong email or password.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel className="mx-auto max-w-md">
      <h1 className="text-h3">Admin sign in</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
        <div>
          <Label htmlFor="admin-email">Email</Label>
          <input id="admin-email" name="email" type="email" autoComplete="username" required className={inputClass} />
        </div>
        <div>
          <Label htmlFor="admin-password">Password</Label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
          />
        </div>
        <ErrorText text={error} />
        <Button type="submit" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </Panel>
  );
}
