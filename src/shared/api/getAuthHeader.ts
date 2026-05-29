export function getAuthHeader(request: Request): Record<string, string> {
  const authorization = request.headers.get("Authorization");

  return authorization ? { Authorization: authorization } : {};
}
