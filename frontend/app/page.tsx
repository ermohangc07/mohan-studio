export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-10 px-5 py-24 sm:px-8">
      <p className="font-mono text-label uppercase text-fg-subtle">
        00 — Typography
      </p>
      <h1 className="text-display">
        Mohan <span className="text-accent">Studio</span>
      </h1>
      <h2 className="text-h1">Page title · H1</h2>
      <h3 className="text-h2">Section title · H2</h3>
      <h4 className="text-h3">Card title · H3</h4>
      <p className="max-w-[68ch] text-lead text-fg-muted">
        Lead paragraph. I build Python and Django applications and teach young
        students to code.
      </p>
      <p className="max-w-[68ch] text-fg-muted">
        Body text at 16px with a 1.6 line height and a maximum line length of
        about 68 characters, which keeps long paragraphs comfortable to read on
        every screen size.
      </p>
      <div className="flex gap-3">
        <div className="size-12 rounded-card border border-line bg-canvas" />
        <div className="size-12 rounded-card border border-line bg-surface" />
        <div className="size-12 rounded-card border border-line bg-surface-2" />
        <div className="size-12 rounded-card bg-accent" />
      </div>
    </main>
  );
}
