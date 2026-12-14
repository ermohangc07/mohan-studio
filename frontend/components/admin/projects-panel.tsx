"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { type AdminProject, api } from "./api";
import { useApiData } from "./use-api";
import { ErrorText, inputClass, Label, Panel } from "./ui";

const empty: Omit<AdminProject, "id"> = {
  slug: "",
  title: "",
  kind: "",
  summary: "",
  stack: [],
  team: null,
  highlights: [],
  preview: "news",
  image: null,
  sort_order: 0,
  published: true,
};

export function ProjectsPanel() {
  const { data: projects, error, reload: load } = useApiData<AdminProject[]>("admin/projects");
  const [editing, setEditing] = useState<AdminProject | Omit<AdminProject, "id"> | null>(null);

  async function remove(project: AdminProject) {
    if (!window.confirm(`Delete "${project.title}" from the website? This cannot be undone.`)) return;
    await api(`admin/projects/${project.id}`, { method: "DELETE" });
    load();
  }

  if (editing) {
    return (
      <ProjectForm
        initial={editing}
        onDone={() => {
          setEditing(null);
          load();
        }}
      />
    );
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-fg-muted">
          Changes appear on the live site within a few seconds.
        </p>
        <Button onClick={() => setEditing(empty)}>Add project</Button>
      </div>
      <ErrorText text={error} />
      {projects?.length === 0 ? (
        <p className="text-fg-muted">
          No projects in the database yet, so the site shows the projects from your resume.
        </p>
      ) : null}
      {projects?.map((project) => (
        <Panel key={project.id} className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-medium text-fg">{project.title}</p>
            <p className="text-sm text-fg-muted">
              /projects/{project.slug} · {project.published ? "Published" : "Hidden"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setEditing(project)}>
              Edit
            </Button>
            <Button variant="ghost" onClick={() => remove(project)}>
              Delete
            </Button>
          </div>
        </Panel>
      ))}
    </div>
  );
}

function ProjectForm({
  initial,
  onDone,
}: {
  initial: AdminProject | Omit<AdminProject, "id">;
  onDone: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const isNew = !("id" in initial);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    const text = (name: string) => String(f.get(name) ?? "").trim();
    const lines = (name: string, split: RegExp) =>
      text(name)
        .split(split)
        .map((s) => s.trim())
        .filter(Boolean);

    const body = {
      slug: text("slug"),
      title: text("title"),
      kind: text("kind"),
      summary: text("summary"),
      stack: lines("stack", /,/),
      team: text("team") || null,
      highlights: lines("highlights", /\n/),
      preview: text("preview"),
      image: text("image") || null,
      sort_order: Number(text("sort_order") || 0),
      published: f.get("published") === "on",
    };

    setBusy(true);
    setError(null);
    try {
      await api(isNew ? "admin/projects" : `admin/projects/${(initial as AdminProject).id}`, {
        method: isNew ? "POST" : "PUT",
        body,
      });
      onDone();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel>
      <h2 className="text-h3">{isNew ? "Add project" : `Edit “${initial.title}”`}</h2>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
        <TextField name="title" label="Title" value={initial.title} required />
        <TextField
          name="slug"
          label="URL slug (lowercase-with-dashes)"
          value={initial.slug}
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
        />
        <TextField name="kind" label="Type (e.g. Final Year Project)" value={initial.kind} required />
        <TextField name="team" label="Team (optional)" value={initial.team ?? ""} />
        <TextField
          name="stack"
          label="Technologies (comma separated)"
          value={initial.stack.join(", ")}
          wide
        />
        <div className="sm:col-span-2">
          <Label htmlFor="summary">Summary</Label>
          <textarea id="summary" name="summary" rows={3} required defaultValue={initial.summary} className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="highlights">What I built (one point per line)</Label>
          <textarea
            id="highlights"
            name="highlights"
            rows={5}
            defaultValue={initial.highlights.join("\n")}
            className={inputClass}
          />
        </div>
        <div>
          <Label htmlFor="preview">Drawn preview style</Label>
          <select id="preview" name="preview" defaultValue={initial.preview} className={inputClass}>
            <option value="news">News studio</option>
            <option value="shop">Shop grid</option>
          </select>
        </div>
        <TextField name="image" label="Screenshot URL (optional)" value={initial.image ?? ""} />
        <TextField name="sort_order" label="Order (lower shows first)" value={String(initial.sort_order)} type="number" />
        <label className="flex items-center gap-3 self-end pb-2.5 text-sm text-fg">
          <input type="checkbox" name="published" defaultChecked={initial.published} className="size-4 accent-[var(--color-accent)]" />
          Show on the website
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <Button type="submit" disabled={busy}>
            {busy ? "Saving…" : "Save project"}
          </Button>
          <Button variant="ghost" onClick={onDone}>
            Cancel
          </Button>
          <ErrorText text={error} />
        </div>
      </form>
    </Panel>
  );
}

function TextField({
  name,
  label,
  value,
  required,
  pattern,
  type = "text",
  wide,
}: {
  name: string;
  label: string;
  value: string;
  required?: boolean;
  pattern?: string;
  type?: string;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <Label htmlFor={name}>{label}</Label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={value}
        required={required}
        pattern={pattern}
        className={inputClass}
      />
    </div>
  );
}
