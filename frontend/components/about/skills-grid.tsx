import { Tag } from "@/components/ui/tag";
import { skillGroups } from "@/content/skills";

/** Skills grouped by evidence: used, trained, learning. */
export function SkillsGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
      {skillGroups.map((group, i) => (
        <div key={group.title} className="bg-canvas p-6 sm:p-8">
          <p className="font-mono text-label text-fg-subtle uppercase">
            <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>{" "}
            / {group.title}
          </p>
          <p className="mt-3 text-sm text-fg-muted">{group.evidence}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item}>
                <Tag className="text-fg">{item}</Tag>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
