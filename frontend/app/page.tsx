export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-fg-subtle">
        00 — Design tokens
      </p>
      <h1 className="text-5xl font-semibold tracking-tight">
        Mohan <span className="text-accent">Studio</span>
      </h1>
      <p className="max-w-md text-center text-fg-muted">
        Charcoal canvas, white type, one lime signal.
      </p>
      <div className="flex gap-3">
        <div className="size-12 rounded-card border border-line bg-canvas" />
        <div className="size-12 rounded-card border border-line bg-surface" />
        <div className="size-12 rounded-card border border-line bg-surface-2" />
        <div className="size-12 rounded-card bg-accent" />
      </div>
      <a
        href="#"
        className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity duration-150 ease-out-quint hover:opacity-90"
      >
        Test focus with Tab
      </a>
    </main>
  );
}
