"use client";


import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { api, type Message } from "./api";
import { useApiData } from "./use-api";
import { ErrorText, Panel } from "./ui";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kathmandu",
});

export function MessagesPanel() {
  const { data: messages, error: loadError, reload: load } = useApiData<Message[]>("admin/messages");

  async function toggleRead(msg: Message) {
    await api(`admin/messages/${msg.id}`, { method: "PATCH", body: { is_read: !msg.is_read } });
    load();
  }

  async function remove(msg: Message) {
    if (!window.confirm(`Delete the message from ${msg.name}? This cannot be undone.`)) return;
    await api(`admin/messages/${msg.id}`, { method: "DELETE" });
    load();
  }

  if (loadError) return <ErrorText text={loadError} />;
  if (!messages) return <p className="text-fg-muted">Loading messages…</p>;
  if (messages.length === 0) return <p className="text-fg-muted">No messages yet.</p>;

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div className="grid gap-4">
      <p className="text-sm text-fg-muted">
        {messages.length} message{messages.length === 1 ? "" : "s"}, {unread} unread.
      </p>
      {messages.map((msg) => (
        <Panel key={msg.id} className={cn(!msg.is_read && "border-accent/40")}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-medium text-fg">
                {!msg.is_read ? <span className="mr-2 text-accent">●<span className="sr-only">Unread:</span></span> : null}
                {msg.name}
              </p>
              <a href={`mailto:${msg.email}`} className="text-sm text-fg-muted underline">
                {msg.email}
              </a>
            </div>
            <p className="font-mono text-label text-fg-subtle uppercase">
              {dateFormat.format(new Date(msg.created_at))}
              {msg.email_sent ? "" : " · email not sent"}
            </p>
          </div>
          <p className="mt-4 whitespace-pre-wrap text-fg">{msg.message}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => toggleRead(msg)}>
              Mark as {msg.is_read ? "unread" : "read"}
            </Button>
            <Button variant="ghost" onClick={() => remove(msg)}>
              Delete
            </Button>
          </div>
        </Panel>
      ))}
    </div>
  );
}
