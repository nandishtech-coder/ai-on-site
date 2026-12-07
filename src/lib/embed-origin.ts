function parseHttpUrl(value: string | null | undefined, allowBareDomain = false): URL | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.toLowerCase() === "null") return null;

  let candidate = trimmed;
  if (allowBareDomain && !/^[a-z][a-z\d+.-]*:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    return url;
  } catch {
    return null;
  }
}

function normalizedHost(url: URL): string {
  return url.hostname.toLowerCase().replace(/\.$/, "").replace(/^www\./, "");
}

export function matchesWebsiteDomain(domain: string, origin: string): boolean {
  const botUrl = parseHttpUrl(domain, true);
  const requestUrl = parseHttpUrl(origin);
  return Boolean(botUrl && requestUrl && normalizedHost(botUrl) === normalizedHost(requestUrl));
}

export function isSameOriginRequest(request: Request): boolean {
  const endpointUrl = parseHttpUrl(request.url);
  if (!endpointUrl) return false;

  const rawOrigin = request.headers.get("origin");
  if (rawOrigin?.trim() && rawOrigin.trim().toLowerCase() !== "null") {
    const requestOrigin = parseHttpUrl(rawOrigin);
    return requestOrigin?.origin === endpointUrl.origin;
  }

  const referer = parseHttpUrl(request.headers.get("referer"));
  return referer?.origin === endpointUrl.origin;
}

export function isAllowedBotRequest(domain: string, request: Request): boolean {
  if (isSameOriginRequest(request)) return true;

  const rawOrigin = request.headers.get("origin");
  const candidate = rawOrigin?.trim() && rawOrigin.trim().toLowerCase() !== "null"
    ? parseHttpUrl(rawOrigin)
    : parseHttpUrl(request.headers.get("referer"));
  const botUrl = parseHttpUrl(domain, true);

  return Boolean(candidate && botUrl && normalizedHost(candidate) === normalizedHost(botUrl));
}

export function corsOrigin(request: Request): string | null {
  const rawOrigin = request.headers.get("origin")?.trim();
  if (!rawOrigin) return null;
  if (rawOrigin.toLowerCase() === "null") return "null";
  return parseHttpUrl(rawOrigin)?.origin ?? null;
}