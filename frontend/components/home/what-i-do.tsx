import { Reveal } from "@/components/ui/reveal";
import { Viewfinder } from "@/components/ui/viewfinder";
import { cn } from "@/lib/cn";

/**
 * "What I do": four tiles in a bento grid. Every sentence comes from the
 * resume; every drawing is decorative and hidden from screen readers.
 */
export function WhatIDo() {
  return (
    <Reveal as="ul" stagger className="grid gap-5 lg:grid-cols-12">
      <Tile
        className="lg:col-span-7"
        index="01"
        verb="Build"
        title="Python & Django web applications"
        text="REST APIs, accounts, catalogues and carts: two full Django projects, from database to interface."
      >
        <CodeArt />
      </Tile>
      <Tile
        className="lg:col-span-5"
        index="02"
        verb="Teach"
        title="Coding & robotics, Grade 8–9"
        text="Python and robotics through project-based lessons at Bright Future SS/College."
      >
        <RobotArt />
      </Tile>
      <Tile
        className="lg:col-span-7"
        index="03"
        verb="Learn"
        title="Networking"
        text="The OSI and TCP/IP models, IP addressing, and the basics of routing and switching."
      >
        <NetworkArt />
      </Tile>
      <Tile
        className="lg:col-span-5"
        index="04"
        verb="See"
        title="Photography & videography"
        text="Trained at Idea Media Training Nepal. The same eye for detail, behind a camera."
      >
        <ViewfinderArt />
      </Tile>
    </Reveal>
  );
}

function Tile({
  className,
  index,
  verb,
  title,
  text,
  children,
}: {
  className?: string;
  index: string;
  verb: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <li
      className={cn(
        "flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="relative flex h-48 items-center justify-center border-b border-line bg-canvas/60 sm:h-56"
      >
        {children}
      </div>
      <div className="p-6 sm:p-8">
        <p className="font-mono text-label text-fg-subtle uppercase">
          <span className="text-accent">{index}</span> / {verb}
        </p>
        <h3 className="mt-3 text-h3">{title}</h3>
        <p className="mt-2 max-w-[48ch] text-[0.9375rem]/relaxed text-fg-muted">
          {text}
        </p>
      </div>
    </li>
  );
}

/* A tiny Django view, coloured like an editor. Illustration only. */
function CodeArt() {
  const kw = "text-accent";
  const fn = "text-fg";
  const str = "text-fg-muted";
  const dim = "text-fg-subtle";
  return (
    <div className="w-full max-w-md px-6">
      <div className="rounded-image border border-line bg-surface font-mono text-[0.75rem] leading-6 shadow-lg shadow-black/30">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="ml-3 text-fg-subtle">shop/views.py</span>
        </div>
        <pre className="overflow-hidden px-4 py-3 whitespace-pre">
          <span className={kw}>def</span> <span className={fn}>product_list</span>
          <span className={dim}>(request):</span>
          {"\n"}
          {"    "}
          <span className={fn}>products</span> <span className={dim}>=</span>{" "}
          <span className={fn}>Product</span>
          <span className={dim}>.objects.all()</span>
          {"\n"}
          {"    "}
          <span className={kw}>return</span> <span className={fn}>render</span>
          <span className={dim}>(request,</span>
          {"\n"}
          {"        "}
          <span className={str}>&quot;shop/list.html&quot;</span>
          <span className={dim}>,</span>
          {"\n"}
          {"        "}
          <span className={dim}>{"{"}</span>
          <span className={str}>&quot;products&quot;</span>
          <span className={dim}>: products{"})"}</span>
          <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-accent motion-reduce:animate-none" />
        </pre>
      </div>
    </div>
  );
}

/* A small robot on a circuit trace, in line drawing. */
function RobotArt() {
  return (
    <svg
      viewBox="0 0 240 160"
      className="h-full max-h-44 w-auto text-fg-subtle"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* circuit traces */}
      <path d="M10 140h50l10-10h30M140 130h30l10 10h50" className="text-line-strong" stroke="currentColor" />
      <circle cx="10" cy="140" r="3" />
      <circle cx="230" cy="140" r="3" />
      {/* antenna */}
      <path d="M120 22v-12" />
      <circle cx="120" cy="8" r="3" className="text-accent" fill="currentColor" stroke="none" />
      {/* head */}
      <rect x="92" y="22" width="56" height="40" rx="8" />
      <circle cx="108" cy="42" r="4" className="text-accent" fill="currentColor" stroke="none" />
      <circle cx="132" cy="42" r="4" className="text-accent" fill="currentColor" stroke="none" />
      <path d="M112 54h16" />
      {/* body */}
      <rect x="86" y="68" width="68" height="50" rx="6" />
      <rect x="102" y="80" width="36" height="16" rx="2" />
      <path d="M108 88h4M118 88h4M128 88h4" />
      {/* arms */}
      <path d="M86 80H70v24M154 80h16v24" />
      {/* wheels */}
      <circle cx="102" cy="126" r="8" />
      <circle cx="138" cy="126" r="8" />
    </svg>
  );
}

/* A small network: two switches behind a router, hosts on each side,
   with packets moving along the links. */
const nodes = [
  { id: "r", x: 200, y: 40, label: "R1" },
  { id: "s1", x: 110, y: 100, label: "SW1" },
  { id: "s2", x: 290, y: 100, label: "SW2" },
  { id: "h1", x: 50, y: 160, label: ".10" },
  { id: "h2", x: 160, y: 160, label: ".11" },
  { id: "h3", x: 240, y: 160, label: ".20" },
  { id: "h4", x: 350, y: 160, label: ".21" },
];

const links: [string, string][] = [
  ["r", "s1"],
  ["r", "s2"],
  ["s1", "h1"],
  ["s1", "h2"],
  ["s2", "h3"],
  ["s2", "h4"],
];

// Routes the packets follow (host → switch → router → switch → host).
const packetRoutes = [
  { d: "M50 160 L110 100 L200 40 L290 100 L350 160", dur: "4s", begin: "0s" },
  { d: "M240 160 L290 100 L200 40 L110 100 L160 160", dur: "4s", begin: "1.3s" },
  { d: "M160 160 L110 100 L50 160", dur: "2.6s", begin: "0.6s" },
];

function NetworkArt() {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full max-w-lg px-4">
      {links.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={byId[a].x}
          y1={byId[a].y}
          x2={byId[b].x}
          y2={byId[b].y}
          stroke="var(--color-line-strong)"
          strokeWidth="1.5"
        />
      ))}
      {/* Packets: hidden for people who prefer reduced motion */}
      <g className="motion-reduce:hidden">
        {packetRoutes.map((route) => (
          <rect
            key={route.d}
            x="-4"
            y="-4"
            width="8"
            height="8"
            rx="1.5"
            fill="var(--color-accent)"
          >
            <animateMotion
              path={route.d}
              dur={route.dur}
              begin={route.begin}
              repeatCount="indefinite"
            />
          </rect>
        ))}
      </g>
      {nodes.map((node) => {
        const isRouter = node.id === "r";
        const isSwitch = node.id.startsWith("s");
        return (
          <g key={node.id}>
            {isRouter ? (
              <circle
                cx={node.x}
                cy={node.y}
                r="16"
                fill="var(--color-surface-2)"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
              />
            ) : (
              <rect
                x={node.x - (isSwitch ? 20 : 14)}
                y={node.y - 11}
                width={isSwitch ? 40 : 28}
                height="22"
                rx="4"
                fill="var(--color-surface-2)"
                stroke="var(--color-line-strong)"
                strokeWidth="1.5"
              />
            )}
            <text
              x={node.x}
              y={node.y + 3.5}
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
              fill="var(--color-fg-muted)"
            >
              {node.label}
            </text>
          </g>
        );
      })}
      <text
        x="392"
        y="20"
        textAnchor="end"
        fontSize="10"
        fontFamily="var(--font-geist-mono)"
        fill="var(--color-fg-subtle)"
      >
        192.168.1.0/24
      </text>
    </svg>
  );
}

/* A miniature viewfinder with a level horizon line. */
function ViewfinderArt() {
  return (
    <Viewfinder className="aspect-[3/2] h-36 sm:h-40">
      <div className="relative h-full overflow-hidden bg-[linear-gradient(to_bottom,var(--color-surface-2),var(--color-surface)_60%,var(--color-canvas))]">
        <div className="absolute inset-x-0 top-[60%] h-px bg-fg-subtle/50" />
        <div className="absolute top-[60%] left-1/2 h-px w-10 -translate-x-1/2 bg-accent" />
        <div className="absolute top-1/2 left-1/2 size-8 -translate-1/2 border border-fg-subtle/60" />
        <div className="absolute inset-x-3 top-2 flex justify-between font-mono text-[0.625rem] text-fg-subtle uppercase">
          <span>
            <span className="text-accent">●</span> REC
          </span>
          <span>1/125 · f/4</span>
        </div>
        <div className="absolute inset-x-3 bottom-2 flex justify-between font-mono text-[0.625rem] text-fg-subtle uppercase">
          <span>Level 0°</span>
          <span>3:2</span>
        </div>
      </div>
    </Viewfinder>
  );
}
