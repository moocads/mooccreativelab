import "server-only";

/**
 * Minimal server-side Strapi 5 REST client for mooc-cms.
 * Uses STRAPI_URL + STRAPI_API_TOKEN (never exposed to the browser).
 */
const baseUrl = () => process.env.STRAPI_URL?.replace(/\/$/, "") ?? "";
const token = () => process.env.STRAPI_API_TOKEN ?? "";

export function strapiConfigured(): boolean {
  return Boolean(baseUrl() && token());
}

type Method = "GET" | "POST" | "PUT" | "DELETE";

export async function strapiFetch<T>(path: string, options: { method?: Method; body?: unknown } = {}): Promise<T> {
  const { method = "GET", body } = options;
  const response = await fetch(`${baseUrl()}/api${path}`, {
    method,
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  if (!response.ok) {
    const detail = (await response.text()).slice(0, 300);
    throw new Error(`Strapi ${method} ${path} failed: ${response.status} ${detail}`);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
