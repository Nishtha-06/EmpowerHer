export async function safetyRequest({
  apiBaseUrl,
  userId,
  path,
  method = 'GET',
  body,
}) {
  if (!apiBaseUrl || !userId) {
    throw new Error('API base URL and user identity are required.');
  }

  const response = await fetch(`${apiBaseUrl.replace(/\/$/, '')}${path}`, {
    method,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'x-user-id': userId,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error || 'Safety request failed.');
  }
  return payload;
}
