const upstream = "https://github-contributions-api.jogruber.de/v4/0xgsvs?y=last";

export async function onRequestGet(): Promise<Response> {
  try {
    const response = await fetch(upstream, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      return new Response(JSON.stringify({ error: `upstream returned ${response.status}` }), {
        status: 502,
        headers: { "content-type": "application/json", "cache-control": "no-store" },
      });
    }
    return new Response(await response.text(), {
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    });
  } catch {
    return new Response(JSON.stringify({ error: "upstream unavailable" }), {
      status: 502,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    });
  }
}
