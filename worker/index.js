/*
 * Runs before the static files, except /_next/* (run_worker_first in wrangler.jsonc):
 * - http:// and www. go to https://hubbit.city with a 301, so search engines see one address.
 * - Cloudflare's own 307s (/tutorial/ or /tutorial.html to /tutorial) become 301s.
 * - The home page's clip (public/sorotan) gets byte ranges: static assets always answer with the
 *   whole file, and Safari won't play a video without ranges.
 */
const HOST = "hubbit.city";

/** The https://hubbit.city address for a request on http:// or www., otherwise null. Try it locally with `wrangler dev --host localhost`: wrangler dev poses as hubbit.city over http. */
function canonicalUrl(request) {
  const url = new URL(request.url);
  if (url.hostname !== HOST && url.hostname !== `www.${HOST}`) return null;
  if (url.hostname === HOST && url.protocol === "https:") return null;
  url.protocol = "https:";
  url.hostname = HOST;
  url.port = "";
  // Without the slash here, /en/ would take two redirects.
  url.pathname = url.pathname.replace(/\/+$/, "") || "/";
  return url.href;
}

const worker = {
  async fetch(request, env) {
    const canonical = canonicalUrl(request);
    if (canonical) return Response.redirect(canonical, 301);

    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
    const asset = await env.ASSETS.fetch(request);
    if (asset.status === 307) return new Response(null, { status: 301, headers: asset.headers });
    if (asset.status !== 200 || !/^\/sorotan\/.+\.mp4$/.test(new URL(request.url).pathname)) return asset;
    const headers = new Headers(asset.headers);
    headers.set("Accept-Ranges", "bytes");
    if (request.method !== "GET" || !range || (!range[1] && !range[2])) return new Response(asset.body, { headers });

    const file = await asset.arrayBuffer();
    const size = file.byteLength;
    // "-500" asks for the last 500 bytes.
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(file.slice(start, end + 1), { status: 206, headers });
  },
};

export default worker;
