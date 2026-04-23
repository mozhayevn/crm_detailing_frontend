const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

type HttpOptions = RequestInit & {
  auth?: boolean;
};

export async function http<T>(path: string, options: HttpOptions = {}): Promise<T> {
  const { auth = true, headers, ...rest } = options;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    credentials: auth ? "include" : "omit",
    headers: {
      "Content-Type": "application/json",
      ...headers
    },
    cache: "no-store"
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }

  return res.json() as Promise<T>;
}