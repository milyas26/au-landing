/*
 * Serves byte ranges for the home page's clip (public/sorotan). Cloudflare's static assets always
 * answer with the whole file, and Safari won't play a video without ranges.
 * Only the paths in `run_worker_first` (wrangler.jsonc) come through here.
 */
const worker = {
  async fetch(request, env) {
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 200) return asset;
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
