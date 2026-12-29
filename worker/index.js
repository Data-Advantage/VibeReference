// Cloudflare Worker in front of the static Next.js export in ./out.
// Sends the apex domain, and plain http, to https://www (the canonical host),
// then serves static assets. Path redirects live in public/_redirects.

const APEX = "vibereference.com";
const CANONICAL = "www.vibereference.com";
// Same value Vercel sent: browsers keep using https for two years.
const HSTS = "max-age=63072000";

const worker = {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: (req: Request) => Promise<Response> } }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);
    if (
      url.hostname === APEX ||
      (url.hostname === CANONICAL && url.protocol === "http:")
    ) {
      url.protocol = "https:";
      url.hostname = CANONICAL;
      return new Response(null, {
        status: 308,
        headers: {
          Location: url.toString(),
          "Strict-Transport-Security": HSTS,
        },
      });
    }

    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.set("Strict-Transport-Security", HSTS);
    return response;
  },
};

export default worker;
