// ============================================================
// styles.js — Style ideas: finished work from every approved tailor in
// one feed. Customers browse it, open a photo, and press "Make me this":
// the photo goes into their order as the style to copy, and the order goes
// to the tailor who made it.
//
// Live: wearvia_style_gallery() in supabase/fit-trust-gallery.sql (only
// approved tailors, only their public details). Demo: the sample tailors'
// portfolios in this browser.
// ============================================================

const STYLE_PAGE_SIZE = 24;
const styleIdeas = { filter: "All", rows: [], total: 0, status: "idle", key: null, error: "" };

// The filter chips: the outfit types customers order
function styleIdeaFilters() {
  return ["All"].concat(OUTFITS.filter(o => o.name !== "Custom").map(o => o.name));
}

// Demo: every approved sample tailor's portfolio, as gallery rows
function demoStyleRows() {
  const f = styleIdeas.filter;
  return (db.designers || [])
    .filter(d => (d.admin_status || "approved") === "approved")
    .flatMap(d => (d.portfolio || []).map(p => ({
      id: p.id, image: p.image, title: p.title || "", category: p.outfit_category || "", tailor: d })))
    .filter(r => f === "All" || r.category === f || (r.tailor.speciality_tags || []).some(t => t.toLowerCase().startsWith(f.toLowerCase())));
}

// Loads (or loads more of) the feed for the chosen filter
function loadStyleIdeas(more, key) {
  if (!Cloud.live) return;
  key = key || styleIdeas.filter;
  if (!more && styleIdeas.key === key && styleIdeas.status !== "error") return;
  if (styleIdeas.status === "loading") return;
  if (!more) { styleIdeas.rows = []; styleIdeas.total = 0; }
  styleIdeas.key = key;
  styleIdeas.status = "loading";
  Cloud.styleGallery({ speciality: key === "All" ? null : key, limit: STYLE_PAGE_SIZE, offset: styleIdeas.rows.length })
    .then(({ rows, total }) => {
      if (styleIdeas.key !== key) return;
      rows.forEach(r => { if (!tailorCache.has(r.tailor.id)) tailorCache.set(r.tailor.id, r.tailor); });
      styleIdeas.rows = styleIdeas.rows.concat(rows.filter(r => !styleIdeas.rows.some(x => x.id === r.id)));
      styleIdeas.total = total;
      styleIdeas.status = "done";
    })
    .catch(error => { styleIdeas.status = "error"; styleIdeas.error = error.message || "Couldn't load style ideas."; })
    .finally(() => { const s = currentRoute().screen; if (s === "styles" || s === "home") renderAll(); });
}

function styleIdeaRows() {
  if (!Cloud.live) return demoStyleRows();
  loadStyleIdeas(false);
  return styleIdeas.rows;
}

function setStyleFilter(name) {
  styleIdeas.filter = name;
  renderAll();
}

function styleIdeaCard(r, i) {
  const t = r.tailor;
  const country = countryByCode(t.country_code);
  const canOrder = t.custom_orders !== false;
  return `<figure class="style-idea">
    <button type="button" class="style-idea-photo" onclick="openStyleIdea(${i})" aria-label="Open photo${r.title ? ": " + escapeHtml(r.title) : ""} by ${escapeHtml(t.business_name)}">
      <img src="${escapeHtml(photoUrl(r.image))}" alt="${escapeHtml(r.title || "Outfit by " + t.business_name)}" loading="lazy"></button>
    <figcaption>
      ${r.title ? `<b>${escapeHtml(r.title)}</b>` : ""}
      <a class="style-idea-tailor" href="#/tailor/${encodeURIComponent(t.slug || t.id)}">${escapeHtml(t.business_name)}</a> ${verifiedBadge(t)}
      <span class="meta">${country ? country.flag + " " : ""}${escapeHtml(t.city || tailorAreaText(t) || "")}</span>
      ${canOrder ? `<button type="button" class="nh-btn-lime style-idea-cta" onclick="makeThisStyle(${i})">Make me this</button>`
        : `<span class="meta">Not taking custom orders right now</span>`}
    </figcaption>
  </figure>`;
}

function screenStyleIdeas() {
  const rows = styleIdeaRows();
  const live = Cloud.live;
  const loading = live && styleIdeas.status === "loading";
  const more = live && styleIdeas.status === "done" && rows.length < styleIdeas.total;
  return `
    ${cTop("Style ideas", "home")}
    <div class="content style-ideas">
      <p class="meta">Finished outfits from tailors on ${APP_NAME}. See one you love? Press <b>Make me this</b> and that tailor gets the photo with your order.</p>
      <div class="optbtns style-filters" role="group" aria-label="Show">
        ${styleIdeaFilters().map(n => `<button type="button" class="optbtn ${styleIdeas.filter === n ? "sel" : ""}" aria-pressed="${styleIdeas.filter === n}" onclick="setStyleFilter('${escapeHtml(n)}')">${escapeHtml(n)}</button>`).join("")}
      </div>
      ${live && styleIdeas.status === "error" ? `<div class="notice warn">${escapeHtml(styleIdeas.error)} <button class="link-button" onclick="styleIdeas.key=null; loadStyleIdeas(false)">Try again</button></div>` : ""}
      ${rows.length ? `<div class="style-idea-grid">${rows.map(styleIdeaCard).join("")}</div>`
        : loading ? `<p class="auth-loading"><span class="gen-spin"></span>Loading…</p>`
        : `<div class="empty">No ${styleIdeas.filter === "All" ? "" : escapeHtml(styleIdeas.filter) + " "}photos yet. ${styleIdeas.filter === "All" ? "Tailors' work appears here once they add it to their profile." : `<button class="link-button" onclick="setStyleFilter('All')">Show all styles</button>`}</div>`}
      ${loading && rows.length ? `<p class="auth-loading"><span class="gen-spin"></span>Loading…</p>` : ""}
      ${more ? `<button class="btn-outline" onclick="loadStyleIdeas(true)">Show more</button>` : ""}
    </div>
    ${cNav("home")}`;
}

// A few for the home page (nothing shows until there are some)
function homeStyleIdeasHtml() {
  let rows;
  if (!Cloud.live) rows = demoStyleRows();
  else {
    if (styleIdeas.key !== "All") loadStyleIdeas(false, "All");
    rows = styleIdeas.key === "All" ? styleIdeas.rows : [];
  }
  rows = rows.slice(0, 6);
  if (!rows.length) return "";
  return `
    <section class="nh-section">
      <div class="nh-section-head"><h2>Style ideas</h2><button class="nh-more" onclick="openStyleIdeas()">See all →</button></div>
      <div class="nh-row">${rows.map(r => `<button class="nh-product" onclick="openStyleIdeas()">
        <img src="${escapeHtml(photoUrl(r.image))}" alt="" loading="lazy">
        <b>${escapeHtml(r.title || r.tailor.business_name)}</b>
        <small>${escapeHtml(r.tailor.business_name)}${isVerifiedTailor(r.tailor) ? " · ✓ Verified" : ""}</small>
      </button>`).join("")}</div>
    </section>`;
}

function openStyleIdeas() {
  styleIdeas.filter = "All";
  go("styles");
}

function currentStyleRows() {
  return Cloud.live ? styleIdeas.rows : demoStyleRows();
}

// Opens the photo full size (swipe through the rest)
function openStyleIdea(index) {
  const rows = currentStyleRows();
  if (!rows[index]) return;
  styleViewer = { photos: rows.map(r => r.image), index, title: "Style ideas", returnFocus: document.activeElement };
  document.addEventListener("keydown", styleViewerKeys);
  drawStyleViewer();
}

// "Make me this": the photo becomes the order's style photo, and the order goes to that tailor
function makeThisStyle(index) {
  const r = currentStyleRows()[index];
  if (!r) return;
  const t = r.tailor;
  if (Cloud.live && !Cloud.me) {
    try { sessionStorage.setItem("wearvia-after-sign-in", "styles"); } catch (e) { /* private browsing */ }
    Auth.flash(`Sign in or create a free account to order this style from ${t.business_name}.`);
    Auth.show("signIn");
    return;
  }
  toast("Adding the photo to your order…");
  // The full tailor (currency, prices) before the order starts
  const full = Cloud.live && t.slug ? Cloud.tailorPage(t.slug).catch(() => null) : Promise.resolve(null);
  const photo = fetch(photoUrl(r.image))
    .then(res => res.blob())
    .then(blob => new File([blob], "style.jpg", { type: blob.type || "image/jpeg" }))
    .then(file => resizeImage(file, STYLE_PHOTO_MAX_SIZE, STYLE_PHOTO_QUALITY))
    .then(url => PhotoStore.put(url, "style"))
    .catch(() => null);
  Promise.all([full, photo]).then(([, ref]) => {
    const current = db.draft;
    if (current && current.designerId && current.designerId !== t.id && current.designDone
        && !confirm(`Start a new order with ${t.business_name} for this style? Your other order's choices will be replaced.`)) {
      if (ref) PhotoStore.remove(ref);
      return;
    }
    if (current && (current.designerId !== t.id || current.designDone)) {
      clearDraftInspiration();
      db.draft = null;
    }
    const insp = draftInspiration();
    const note = `I'd like this style from ${t.business_name}'s work${r.title ? ` ("${r.title}")` : ""}.`;
    if (ref && insp.photos.length < MAX_STYLE_PHOTOS) insp.photos.unshift(ref);
    else if (!ref) insp.link = insp.link || (/^https?:/.test(photoUrl(r.image)) ? photoUrl(r.image) : "");
    if (!insp.note) insp.note = note;
    if (r.category && OUTFITS.some(o => o.name === r.category)) draft().outfit = r.category;
    saveData();
    requestQuoteFrom(t.id);
  });
}
