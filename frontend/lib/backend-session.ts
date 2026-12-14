import "server-only";

/** Ask the API whether the request's cookie belongs to a signed-in admin. */
export async function isAdmin(cookieHeader: string | null): Promise<boolean> {
  const base = process.env.BACKEND_URL;
  if (!base || !cookieHeader) return false;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/v1/auth/me`, {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}
