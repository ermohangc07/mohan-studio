/** Browser-side calls to the API through the same-origin proxy. */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function api<T = unknown>(
  path: string,
  init: { method?: string; body?: unknown } = {},
): Promise<T> {
  const res = await fetch(`/api/backend/v1/${path}`, {
    method: init.method ?? "GET",
    headers: init.body === undefined ? undefined : { "content-type": "application/json" },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = (data as { detail?: unknown }).detail;
    const message =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail
              .map((d: { loc?: unknown[]; msg?: string }) =>
                `${(d.loc ?? []).slice(1).join(".")}: ${d.msg ?? ""}`,
              )
              .join("; ")
          : `Request failed (${res.status})`;
    throw new ApiError(res.status, message);
  }
  return data as T;
}

export type Message = {
  id: number;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  email_sent: boolean;
  created_at: string;
};

export type AdminProject = {
  id: number;
  slug: string;
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  team: string | null;
  highlights: string[];
  preview: "news" | "shop";
  image: string | null;
  sort_order: number;
  published: boolean;
};

export type AdminPhoto = {
  id: number;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: string;
  sort_order: number;
  published: boolean;
};
