import { API_URL, RESPONSE_FIELD } from "../config/apiConfig.js";

export async function predictScore(payload) {
  let res;
  try {
    res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error("Could not get a response from the API. Check that uvicorn is running and look at its terminal.");
  }

  const body = await res.json().catch(() => null);
  if (res.status === 422 && Array.isArray(body?.detail)) {
    throw new Error(body.detail.map((d) => `${d.loc.at(-1)}: ${d.msg}`).join("; "));
  }
  if (!res.ok) throw new Error(`Server error ${res.status}. Check the uvicorn terminal.`);

  const score = body?.[RESPONSE_FIELD];
  if (typeof score !== "number") throw new Error(`The response has no numeric "${RESPONSE_FIELD}" field.`);
  return score;
}
