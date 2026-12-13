const OPENING_ROLES = new Set(["book-title", "subtitle", "author", "translator", "editor", "publication", "copyright"]);
const MAX_OPENING_URL = 2 * 1024 * 1024;
function localArtSource(src) {
  return typeof src === "string" && src.length <= MAX_OPENING_URL && /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(src);
}
function artBlob(src) {
  const comma = src.indexOf(",");
  const bytes = Uint8Array.from(atob(src.slice(comma + 1)), ch => ch.charCodeAt(0));
  return new Blob([bytes], { type: src.slice(5, src.indexOf(";")) });
}
// Reject oversized bitmaps before decode. Only static PNG, JPEG and WebP headers are accepted.
function bitmapSize(bytes, type) {
  const d = new DataView(bytes.buffer), tag = i => String.fromCharCode(...bytes.subarray(i, i + 4));
  if (type === "image/png" && d.getUint32(0) === 0x89504e47 && d.getUint32(4) === 0x0d0a1a0a && tag(12) === "IHDR") {
    for (let i = 8; i + 12 <= bytes.length; i += 12 + d.getUint32(i)) {
      if (tag(i + 4) === "acTL") return [];
      if (tag(i + 4) === "IDAT") return [d.getUint32(16), d.getUint32(20)];
    }
  }
  if (type === "image/webp" && tag(0) === "RIFF" && tag(8) === "WEBP") {
    if (tag(12) === "VP8L" && bytes[20] === 0x2f) {
      const packed = d.getUint32(21, true);
      return [1 + (packed & 16383), 1 + ((packed >>> 14) & 16383)];
    }
    if (tag(12) === "VP8 ") return [d.getUint16(26, true) & 16383, d.getUint16(28, true) & 16383];
    if (tag(12) === "VP8X" && !(bytes[20] & 2)) {
      const size = i => 1 + bytes[i] + 256 * bytes[i + 1] + 65536 * bytes[i + 2];
      return [size(24), size(27)];
    }
  }
  if (type === "image/jpeg" && d.getUint16(0) === 0xffd8) {
    let i = 2;
    while (i + 4 < bytes.length && bytes[i++] === 0xff) {
      while (bytes[i] === 0xff) i++;
      const marker = bytes[i++], length = d.getUint16(i);
      if (length < 2 || i + length > bytes.length || marker === 0xda) return [];
      if ([0xc0, 0xc1, 0xc2].includes(marker)) return [d.getUint16(i + 5), d.getUint16(i + 3)];
      i += length;
    }
  }
  return [];
}
async function checkedArtwork(blob) {
  if (!blob.size || 4 * Math.ceil(blob.size / 3) + ("data:" + blob.type + ";base64,").length > MAX_OPENING_URL) return null;
  let url;
  try {
    const [w, h] = bitmapSize(new Uint8Array(await blob.arrayBuffer()), blob.type);
    if (!(w > 0 && h > 0 && w * h <= 4000000)) return null;
    url = URL.createObjectURL(blob);
    const img = new Image();
    img.src = url;
    await img.decode();
    if (img.naturalWidth * img.naturalHeight !== w * h) return null;
    return { blob, width: img.naturalWidth, height: img.naturalHeight };
  } catch { return null; }
  finally { if (url) URL.revokeObjectURL(url); }
}
async function openingImage(src) {
  if (!localArtSource(src)) return null;
  try { return await checkedArtwork(artBlob(src)); } catch { return null; }
}
// Separate display artwork from the legacy author field so older backups can still restore the source blocks.
function openingPicture(blocks) {
  return blocks[0]?.openingPicture || blocks.find(b => b.openingArt)?.openingArt;
}
function validPortablePicture(pic) {
  return localArtSource(pic?.src) && typeof pic.alt === "string" && pic.alt.length <= 1000 &&
    (pic.crop === undefined || validCrop(pic.crop));
}
async function decodeOpeningArt(blocks) {
  const result = blocks.slice();
  for (const [i, b] of blocks.entries()) {
    const key = b.openingPicture ? "openingPicture" : "openingArt";
    if (!b[key] || b[key].blob instanceof Blob) continue;
    const { src, crop, alt } = b[key];
    const art = await openingImage(src);
    if (!art) throw new UErr("The title artwork could not be restored.");
    result[i] = { ...b, [key]: { ...art, alt, ...(crop ? { crop } : {}) } };
  }
  return result;
}
const cropEdges = ["left", "top", "right", "bottom"];
function validCrop(c) {
  return Array.isArray(c) && c.length === 4 && c.every(v => Number.isInteger(v) && v >= 0 && v < 100)
    && c[0] + c[2] < 100 && c[1] + c[3] < 100;
}
// Remember the former presentation without copying its words, chapter ID or artwork.
function originalOpeningKind(b) {
  if (b.openingRole) return b.openingKind || "p";
  return b.k === "h" ? "h" + (b.l || 2) : b.k;
}
async function markImportedOpening(section, blocks) {
  const parts = [];
  for (const el of section.querySelectorAll("p,h1,h2,h3,h4,h5,h6")) {
    const role = el.dataset.role || (el.closest('[data-role="publication-details"]') ? "publication" : "");
    if (!OPENING_ROLES.has(role)) return;
    const from = [];
    domToBlocks(el, from);
    if (from.length !== 1 || from[0].x !== blocks[parts.length]?.x || blocks[parts.length].s || parts.length >= 64) return;
    parts.push(role);
  }
  const rank = { "book-title": 0, subtitle: 1, author: 2, translator: 3, editor: 3, publication: 4, copyright: 4 };
  if (parts[0] !== "book-title" || parts.filter(r => r === "book-title").length !== 1 ||
      parts.filter(r => r === "author").length !== 1 || parts.some((r, i) => i && rank[r] < rank[parts[i - 1]])) return;
  for (const [i, role] of parts.entries()) {
    blocks[i].openingKind = originalOpeningKind(blocks[i]);
    blocks[i].k = "front"; blocks[i].openingRole = role;
    delete blocks[i].l;
  }
  const img = section.querySelector('figure[data-role="title-artwork"] img');
  if (!img) return;
  const art = await openingImage(img.getAttribute("src"));
  if (art) blocks[parts.indexOf("author")].openingArt = { ...art, alt: (img.getAttribute("alt") || "").slice(0, 1000) };
}
function clearOpeningImage() {
  if (R.openingImage) URL.revokeObjectURL(R.openingImage.url);
  R.openingImage = null;
}
function openingHTML(b, i, marks, previousRole = R.blocks[i - 1]?.openingRole) {
  const role = b.openingRole, art = b.openingArt;
  let before = "";
  if (role === "author" && art?.blob instanceof Blob) {
    if (R.openingImage?.blob !== art.blob) {
      clearOpeningImage();
      R.openingImage = { blob: art.blob, url: URL.createObjectURL(art.blob) };
    }
    before = `<img class="opening-art" src="${R.openingImage.url}" width="${Number(art.width)}" height="${Number(art.height)}" alt="${esc(art.alt)}">`;
    if (validCrop(art.crop) && art.crop.some(Boolean)) {
      const [left, top, right, bottom] = art.crop;
      const w = art.width * (100 - left - right) / 100, h = art.height * (100 - top - bottom) / 100;
      before = `<svg class="opening-art" role="img" aria-label="${esc(art.alt)}" viewBox="${art.width * left / 100} ${art.height * top / 100} ${w} ${h}" width="${w}" height="${h}"><image href="${R.openingImage.url}" width="${art.width}" height="${art.height}"/></svg>`;
    }
  }
  const detail = role === "publication" || role === "copyright";
  if (detail && !["publication", "copyright"].includes(previousRole)) before = '<hr class="opening-rule">';
  const tag = role === "book-title" ? "h1" : "div";
  let html = inlineHTML(b.x, marks);
  if (detail && !html.includes('class="vs"')) html = html.replaceAll(" / ", VBR);
  return `<${tag} class="opening opening-${role}${R.openingWide ? " opening-wide" : ""}"${i === null ? "" : ` data-i="${i}"`}>${before}${html}${marginHTML(marks, b.x)}</${tag}>`;
}
// Read and write the current book in the same transaction. Only the matched front paragraphs change.
async function attachOpening(id, parsed) {
  const front = [];
  for (const b of parsed.blocks) { if (!b.openingRole) break; front.push(b); }
  if (!front.length) throw new UErr("Choose the HTML with the illustrated title page.");
  if (!idb) throw new UErr("Local storage is unavailable. Reopen Marginalia to save the title page.");
  return editOpening(id, (old, record) => {
    const catalogue = norm(fold(record.title)), source = norm(fold(parsed.title));
    const mainTitle = title => norm(fold(title.split(/:\s+/, 1)[0]));
    const sameTitle = catalogue === source || mainTitle(record.title) === source || mainTitle(parsed.title) === catalogue;
    if (!sameTitle || norm(fold(record.author || "")) !== norm(fold(parsed.author || "")))
      throw new UErr("Choose the marked HTML for this book and author.");
    if (!front.every((b, i) => old[i]?.x === b.x && ["p", "front", "h"].includes(old[i].k)
        && !old[i].s && !old[i].stj && !old[i].sth && (!old[i].st || old[i].st === "title"))) {
      throw new UErr("The opening paragraphs differ from this edition. Your book was kept.");
    }
    const next = old.slice();
    front.forEach((b, i) => {
      next[i] = { ...old[i], k: "front", openingKind: originalOpeningKind(old[i]), openingRole: b.openingRole };
      delete next[i].openingPage; delete next[i].openingPicture;
      delete next[i].l;
      delete next[i].openingArt;
      if (b.openingArt) next[i].openingArt = b.openingArt;
    });
    // Paragraphs an earlier, longer opening marked go back to what they were before it.
    for (let j = front.length; old[j]?.openingRole; j++) {
      const { openingRole, openingKind, openingArt, ...rest } = old[j], kind = openingKind || "p";
      next[j] = /^h[1-6]$/.test(kind) ? { ...rest, k: "h", l: +kind[1] } : { ...rest, k: kind };
    }
    return next;
  }, true);
}
async function editOpening(id, edit, showIllustrated = false) {
  let next, record, problem;
  await idbTx(["texts", "content"], store => {
    const t = store("texts").get(id), c = store("content").get(id);
    c.onsuccess = () => {
      const old = c.result;
      if (!t.result?.hasContent || !Array.isArray(old) || !old.length) {
        problem = new UErr("This edition is unavailable."); return;
      }
      try { next = edit(old, t.result); } catch (e) { problem = e; return; }
      record = { ...t.result, openingVersion: 1, openingRevision: gid(), updatedAt: Date.now() };
      if (showIllustrated) delete record.openingPlain;
      store("content").put(next, id); store("texts").put(record, id);
    };
  });
  if (problem) throw problem;
  S.content.set(id, next); S.texts.set(id, record); render();
}
async function setOpeningPlain(id, plain) {
  let record;
  await idbDo("texts", store => {
    const request = store.get(id);
    request.onsuccess = () => {
      if (!request.result?.openingRevision) return;
      record = { ...request.result, updatedAt: Date.now() };
      if (plain) record.openingPlain = true;
      else delete record.openingPlain;
      store.put(record, id);
    };
  });
  if (!record) throw new UErr("This illustrated title page is unavailable.");
  S.texts.set(id, record);
  go({ screen: "reader", textId: id, at: 0, opening: true });
}
function openingSheet(id) {
  openSheet('<h2>Apply illustrated title page</h2><p class="hint">Choose your illustrated HTML for this edition. Only the matching opening paragraphs are updated.</p><div class="field"><label for="opening-file">Book HTML</label><input id="opening-file" type="file" name="opening" required accept=".html,.htm,.xhtml"></div>', async fd => {
    const f = fd.get("opening");
    if (!f?.size) return "Choose the illustrated HTML first.";
    await attachOpening(id, await parseFile(f, () => {}));
    return () => go({ screen: "reader", textId: id, at: 0, opening: true });
  });
}

// Old marked openings already contain an explicit opt-in. Upgrade that record on its first read.
async function migrateOpening(id) {
  let next;
  if (idb) await idbTx(["texts", "content"], store => {
    const t = store("texts").get(id), c = store("content").get(id);
    c.onsuccess = () => {
      if (!t.result || !(c.result?.[0]?.openingRole || c.result?.[0]?.openingPage)) return;
      next = { ...t.result, openingVersion: 1, openingRevision: t.result.openingRevision || gid() };
      store("texts").put(next, id);
    };
  });
  else if (S.texts.has(id)) next = { ...S.texts.get(id), openingVersion: 1 };
  if (next) S.texts.set(id, next);
}

function validOpeningPage(rows) {
  return Array.isArray(rows) && rows.length > 0 && rows.length <= 128 &&
    rows[0]?.role === "book-title" && rows.every(row => row && OPENING_ROLES.has(row.role) &&
      typeof row.x === "string" && row.x.length <= 40000);
}

function editionRows(t, blocks) {
  const rows = [];
  for (const b of blocks) {
    if (!b.openingRole) break;
    rows.push({ role: b.openingRole, x: b.x });
  }
  if (rows.length) return rows;
  const front = [];
  for (const b of blocks.slice(0, 32)) {
    if (b.k === "pg") continue;
    if (b.k !== "front" && b.st !== "title") break;
    const line = plain(b.x || "").trim();
    if (/^(table of )?contents$/i.test(line)) break;
    if (line) front.push(line);
  }
  const [main, ...subs] = (t.title || "").split(/:\s+/);
  const titleAt = front.findIndex(line => norm(fold(line)) === norm(fold(main)));
  const next = titleAt >= 0 ? front[titleAt + 1] : "";
  const isCredit = line => /^(?:translated|edited) by\b/i.test(line);
  const isDetail = line => /©|copyright|\b(?:published by|first published|all rights reserved)\b/i.test(line);
  const subtitle = subs.join(": ") || (next && next !== t.author && !isCredit(next) && !isDetail(next) &&
    next !== t.publisher && !/^\d{4}$/.test(next) ? next : "");
  const byline = front.find(line => /^by\s+\S/i.test(line));
  rows.push({ role: "book-title", x: main }, { role: "subtitle", x: next === byline && !subs.length ? "" : subtitle },
    { role: "author", x: t.author || byline?.replace(/^by\s+/i, "") || "" });
  for (const line of front.filter(isCredit)) rows.push({ role: /^edited/i.test(line) ? "editor" : "translator", x: line });
  for (const role of ["translator", "editor"]) if (t[role] && !rows.some(row => row.role === role))
    rows.push({role, x: t[role]});
  const details = front.filter(isDetail);
  for (const line of details.length ? details : [t.edition, [t.publisher, t.year].filter(Boolean).join(" · ")])
    rows.push({ role: "publication", x: line });
  return rows.filter(row => row.x);
}

// A separately composed opening has no passage offsets. The original blocks remain selectable below it.
function customOpeningHTML(first) {
  const rows = R.blocks?.[0]?.openingPage, t = S.texts.get(R.tid);
  if (first !== 0 || !rows || t?.openingPlain || t?.openingVersion !== 1) return "";
  const art = R.blocks[0].openingPicture;
  return rows.map((row, i) => openingHTML({ x: row.x, openingRole: row.role, openingArt: row.role === "author" ? art : null },
    null, null, i ? rows[i - 1].role : "")).join("");
}

async function titlePageSheet(id) {
  if (!idb) throw new UErr("Local storage is unavailable. Reopen Marginalia to save a title page.");
  const blocks = await loadContent(id), t = S.texts.get(id);
  if (!blocks?.length || !t?.hasContent) throw new UErr("Load this book’s text first.");
  const original = editionRows(t, blocks), rows = blocks[0].openingPage || original;
  const previous = openingPicture(blocks);
  const revision = t.openingRevision;
  const value = role => rows.filter(row => row.role === role).map(row => plain(row.x)).join("\n");
  const field = (role, label, required = false) => `<div class="field"><label for="op-${role}">${label}</label><input id="op-${role}" name="${role}" maxlength="4000" value="${esc(value(role))}" ${required ? "required" : ""}></div>`;
  const credits = rows.filter(row => ["translator","editor"].includes(row.role));
  const creditField = (role, label) => `<div class="field"><label for="op-${role}">${label}</label><textarea id="op-${role}" name="${role}" rows="2">${esc(value(role))}</textarea></div>`;
  const publications = rows.filter(row => ["publication","copyright"].includes(row.role));
  const crops = cropEdges.map((edge, i) => `<label>${edge}<input name="${edge}" type="number" min="0" max="99" value="${previous?.crop?.[i] || 0}"></label>`).join("");
  openSheet(`<h2>Title page</h2><p class="hint">These fields set the interior opening. The book’s text and shelf details stay as saved.</p>
    ${field("book-title","Title",true)}${field("subtitle","Subtitle")}${field("author","Author")}
    ${creditField("translator","Translator credit")}${creditField("editor","Editor credit")}
    <div class="field"><label for="art-file">Interior artwork</label><input id="art-file" type="file" name="image" accept="image/jpeg,image/png,image/webp"></div>
    ${S.covers.has(id) ? '<label><input type="checkbox" name="cover"> Use the local shelf cover as the artwork source</label>' : ""}
    <div class="field"><label for="art-credit">Image description and credit</label><input id="art-credit" name="alt" maxlength="1000" value="${esc(previous?.alt || "")}"></div>
    <fieldset><legend>Crop from each edge (%)</legend><div class="opening-crop">${crops}</div></fieldset>
    ${previous ? '<label><input type="checkbox" name="remove"> Remove interior artwork</label>' : ""}
    <div class="field"><label for="op-publication">Publication and copyright, one line per entry</label><textarea id="op-publication" name="publication" rows="5">${esc(publications.map(row => plain(row.x)).join("\n"))}</textarea></div>
    <button type="button" class="btn" id="m-opening">Apply illustrated title page from HTML</button>`, async fd => {
    const crop = cropEdges.map(edge => Number(fd.get(edge)));
    if (!validCrop(crop)) return "Leave part of the picture visible. Enter whole percentages.";
    let art = previous;
    const file = fd.get("image"), replacement = file?.size ? file : fd.has("cover") ? S.covers.get(id) : null;
    if (fd.has("remove")) art = null;
    else {
      if (replacement) { art = await checkedArtwork(replacement); if (!art) return "Choose a static JPEG, PNG or WebP up to 1.5 MiB and 4 megapixels."; }
      if (art) art = { ...art, alt: String(fd.get("alt") || "").trim(), crop };
    }
    const edited = [];
    function line(role, text, candidates) {
      const same = candidates.find(row => plain(row.x) === text);
      edited.push(same || { role, x: text });
    }
    for (const role of ["book-title","subtitle","author"]) {
      const text = String(fd.get(role) || "").trim();
      if (text || (role === "author" && art)) line(role, text, rows.filter(row => row.role === role));
    }
    if (["translator", "editor"].every(role => String(fd.get(role) || "") === value(role))) edited.push(...credits);
    else for (const role of ["translator", "editor"]) {
      for (const text of String(fd.get(role) || "").split("\n").map(s => s.trim()).filter(Boolean))
        line(role, text, credits.filter(row => row.role === role));
    }
    for (const text of String(fd.get("publication") || "").split("\n").map(s => s.trim()).filter(Boolean))
      line(/©|copyright/i.test(text) ? "copyright" : "publication", text, publications);
    if (!validOpeningPage(edited)) return "Enter a title and up to 128 lines of opening details.";
    await editOpening(id, (current, record) => {
      if (record.openingRevision !== revision || record.source?.name !== t.source?.name ||
          current.length !== blocks.length || current[0]?.x !== blocks[0].x) throw new UErr("The book changed. Reopen its title page.");
      const reuse = current[0].openingRole && JSON.stringify(edited) === JSON.stringify(editionRows(record, current));
      const next = current.slice(), anchor = reuse ? current.findIndex(b => b.openingRole === "author") : 0;
      next[0] = { ...current[0] };
      if (reuse) delete next[0].openingPage; else next[0].openingPage = edited;
      delete next[0].openingPicture;
      const oldArt = next.findIndex(b => b.openingArt);
      if (oldArt >= 0) { next[oldArt] = { ...next[oldArt] }; delete next[oldArt].openingArt; }
      if (art) next[anchor] = { ...next[anchor], [reuse ? "openingArt" : "openingPicture"]: art };
      return next;
    }, true);
    return () => go({ screen: "reader", textId: id, at: 0, opening: true });
  }, root => { $("#m-opening", root).onclick = () => openingSheet(id); });
}
