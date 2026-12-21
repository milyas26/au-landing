/** A heading as a URL fragment: "Foto dan nama tampilan" → "foto-dan-nama-tampilan". */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Anchors for a page's headings, unique on the page: a heading that repeats gets the given
 * context in front ("advanced" → "direct-message-advanced"), then a number if it still repeats.
 */
export function anchorFor(title: string, used: Set<string>, context?: string) {
  let id = slugify(title);
  if (used.has(id) && context) id = `${slugify(context)}-${id}`;
  for (let n = 2; used.has(id); n++) id = `${slugify(title)}-${n}`;
  used.add(id);
  return id;
}
