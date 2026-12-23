export class HttpError extends Error {
  constructor(readonly status: number, url: string) {
    super(`Request to ${url} failed with ${status}`);
  }
}

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) throw new HttpError(res.status, url);
  return res.json() as Promise<T>;
}
