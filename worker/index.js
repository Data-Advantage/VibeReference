// Cloudflare Worker in front of the static Next.js export in ./out.
// Sends the apex domain to www (the canonical host), then serves static assets.
// Path redirects live in public/_redirects.

const APEX = "vibereference.com";
const CANONICAL = "www.vibereference.com";

const worker = {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: (req: Request) => Promise<Response> } }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === APEX) {
      url.hostname = CANONICAL;
      return Response.redirect(url.toString(), 308);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
