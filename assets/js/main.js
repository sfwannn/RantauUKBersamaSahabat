/* Rantau UK — page behaviour. All content comes from content.js. No data leaves the page. */
(function () {
  "use strict";

  const C = window.RANTAU;
  const CHAPTERS = window.RANTAU_CHAPTERS;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);

  /* ---------- Plain text slots ---------- */
  $$("[data-text]").forEach((el) => {
    const v = get(el.dataset.text);
    if (typeof v === "string") el.textContent = v;
  });

  /* ---------- Icons (original line drawings) ---------- */
  const ICON = {
    connect: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.7 10.7 15.3 7.3M8.7 13.3l6.6 3.4"/>',
    support: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    celebrate: '<path d="M12 2c3 .4 6 1.6 7.5 3.6-2.5 1.2-5 1.6-7.5 2-2.5-.4-5-.8-7.5-2C6 3.6 9 2.4 12 2Z"/><path d="M12 7.6c1.2 1.6 1.2 3.4 0 5.4-1.2-2-1.2-3.8 0-5.4Z"/><path d="M12 13c3.4.4 6.2 2 7.5 5.4-2-1.2-4.6-1.6-7.5-.8-2.9-.8-5.5-.4-7.5.8C5.8 15 8.6 13.4 12 13Z"/>',
    giveback: '<path d="M12 21v-9"/><path d="M12 12c0-4 3-6 7-6 0 4-3 6-7 6Z"/><path d="M12 15c0-3-2.4-5-6-5 0 3 2.4 5 6 5Z"/>',
    food: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M7 3l2 6M17 3l-2 6"/>',
    stage: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
    kids: '<path d="M12 2 19 9 12 22 5 9Z"/><path d="M5 9h14M12 2v20"/>',
    talks: '<path d="M4 5h16v11H9l-5 4Z"/><path d="M8 9h8M8 12h5"/>',
    night: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
    plane: '<path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5Z"/>',
    tick: '<circle class="bg" cx="12" cy="12" r="11"/><path d="m7 12.5 3.2 3.2L17 9"/>'
  };
  const svg = (name, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;

  /* ---------- Hero facts ---------- */
  $("#facts").innerHTML = C.about.key_facts.map((f) => `
    <li><span class="facts__value">${esc(f.value)}</span><span class="facts__label">${esc(f.label.charAt(0).toUpperCase() + f.label.slice(1))}</span></li>
  `).join("");

  /* ---------- Rantau Line (chapters tablist) ---------- */
  const stops = $("#chapter-stops");
  const panel = $("#chapter-panel");
  stops.innerHTML = CHAPTERS.map((ch, i) => `
    <button class="stop" role="tab" id="stop-${i}" aria-controls="chapter-panel" aria-selected="false" tabindex="-1">
      <span class="stop__dot" aria-hidden="true"></span><span>${esc(ch.name)}</span>
    </button>`).join("");
  const stopBtns = $$(".stop", stops);
  function selectChapter(i, focus) {
    stopBtns.forEach((b, j) => {
      const on = i === j;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    });
    const ch = CHAPTERS[i];
    panel.setAttribute("aria-labelledby", `stop-${i}`);
    panel.innerHTML = `
      <p class="chapter__name">${esc(ch.name)}</p>
      <p class="chapter__count">${esc(ch.societies)}</p>
      <p class="chapter__places">${esc(ch.places)}</p>
      <p class="chapter__note">${esc(ch.note)}</p>`;
    if (focus) stopBtns[i].focus();
  }
  stopBtns.forEach((b, i) => {
    b.addEventListener("click", () => selectChapter(i));
    b.addEventListener("keydown", (e) => {
      const n = stopBtns.length;
      const map = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 };
      if (e.key in map) { e.preventDefault(); selectChapter((map[e.key] + n) % n, true); }
    });
  });
  selectChapter(CHAPTERS.findIndex((c) => c.name.startsWith("London")));

  /* ---------- History timeline ---------- */
  const motifColours = ["#B4182D", "#F5C400", "#FFE27A", "#B4182D", "#F5C400", "#FFE27A", "#B4182D", "#F5C400"];
  const track = $("#timeline");
  track.innerHTML = C.history.milestones.map((m, i) => `
    <li class="milestone" style="--m:${motifColours[i % motifColours.length]};--mw:${30 + ((i * 17) % 50)}%">
      <p class="milestone__year">${m.year}</p>
      <h3 class="milestone__title">${esc(m.title)}</h3>
      <p class="milestone__body">${esc(m.body)}</p>
      <div class="milestone__motif" aria-hidden="true"></div>
    </li>`).join("");
  const sizeString = () => track.style.setProperty("--track-w", track.scrollWidth + "px");
  sizeString();
  window.addEventListener("resize", sizeString);
  const [prevBtn, nextBtn] = $$("[data-scroll]");
  const step = () => (track.querySelector(".milestone")?.getBoundingClientRect().width || 320) + 24;
  $$("[data-scroll]").forEach((b) => b.addEventListener("click", () => {
    track.scrollBy({ left: step() * Number(b.dataset.scroll), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
  const syncButtons = () => {
    prevBtn.disabled = track.scrollLeft < 4;
    nextBtn.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
  };
  track.addEventListener("scroll", syncButtons, { passive: true });
  syncButtons();

  /* ---------- Vision, commitments, values ---------- */
  const commitIcons = ["connect", "support", "celebrate", "giveback"];
  $("#commitments").innerHTML = C.vision_mission.commitments.map((c, i) => `
    <li>
      ${svg(commitIcons[i], "commit__icon")}
      <h4 class="commit__title">${esc(c.title)}</h4>
      <p class="commit__body">${esc(c.body)}</p>
    </li>`).join("");
  $("#values").innerHTML = C.vision_mission.values.map((v) => `
    <div class="value"><dt lang="ms">${esc(v.name)}</dt><dd>${esc(v.meaning)}</dd></div>`).join("");

  /* ---------- Committee boarding passes ---------- */
  const initials = { "Tan Mei Ling": "ML", "Daniel Wong Jun Hao": "DW", "Jessica Anak Linggi": "JL", "Siti Hajar Kamal": "SH", "Arvin Raj Selvam": "AR" };
  const monogram = (n) => initials[n] || n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  $("#committee-list").innerHTML = C.committee.members.map((m) => `
    <li class="pass">
      <div class="pass__main">
        <p class="pass__role">${esc(m.role)}</p>
        <h3 class="pass__name">${esc(m.name)}</h3>
        <div class="pass__route">
          <p class="pass__place"><small>From</small><strong>${esc(m.hometown)}</strong></p>
          <div class="pass__flight" aria-hidden="true">${svg("plane")}</div>
          <p class="pass__place pass__place--to"><small>Now in</small><strong>${esc(m.uk_base)}</strong></p>
        </div>
        <p class="pass__bio">${esc(m.bio)}</p>
        <blockquote class="pass__quote">“${esc(m.quote)}”</blockquote>
      </div>
      <div class="pass__stub">
        <span class="avatar" aria-hidden="true">${esc(monogram(m.name))}</span>
        <p class="pass__term"><strong>2025–27</strong>Unpaid volunteer</p>
      </div>
    </li>`).join("");

  /* ---------- Festival ---------- */
  const F = C.flagship_event;

  // String lights: a few sagging wires with bulbs
  (function lights() {
    const el = $("#lights");
    const spans = [[0, 300], [300, 620], [620, 900], [900, 1200]];
    let out = "";
    spans.forEach(([a, b], si) => {
      const mid = (a + b) / 2, sag = 46 + (si % 2) * 10;
      out += `<path class="wire" d="M${a} 6 Q${mid} ${sag * 2 - 6} ${b} 6"/>`;
      const n = 7;
      for (let k = 1; k < n; k++) {
        const t = k / n;
        const x = (1 - t) * (1 - t) * a + 2 * (1 - t) * t * mid + t * t * b;
        const y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * (sag * 2 - 6) + t * t * 6;
        const red = (k + si) % 4 === 0 ? " bulb--red" : "";
        out += `<circle class="glow" cx="${x.toFixed(1)}" cy="${(y + 6).toFixed(1)}" r="11"/><circle class="bulb${red}" cx="${x.toFixed(1)}" cy="${(y + 6).toFixed(1)}" r="4.5"/>`;
      }
    });
    el.innerHTML = out;
  })();

  // Days until gates open: Sat 12 June 2027, 11:00 BST (UTC+1)
  (function countdown() {
    const open = Date.UTC(2027, 5, 12, 10, 0, 0);
    const close = Date.UTC(2027, 5, 13, 20, 0, 0);
    const now = Date.now();
    const el = $("#countdown");
    if (now < open) {
      const days = Math.ceil((open - now) / 864e5);
      el.textContent = days === 1 ? "1 day" : `${days.toLocaleString("en-GB")} days`;
    } else if (now < close) {
      el.textContent = "Open now";
    } else {
      el.textContent = "See you in 2028";
      el.previousElementSibling.textContent = "Festival 2027";
    }
  })();

  $("#fest-stats").innerHTML = F.last_year.map((s) => `
    <li><strong>${esc(s.value)}</strong><span>${esc(s.label.charAt(0).toUpperCase() + s.label.slice(1))}</span></li>`).join("");

  const zoneKeys = ["food", "stage", "kids", "talks", "night"];
  const zoneMap = { food: "food", stage: "stage", kids: "kids", talks: "talks", night: "food" };
  $("#zones").innerHTML = F.highlights.map((h, i) => `
    <li class="zone" data-zone="${zoneMap[zoneKeys[i]]}" tabindex="0">
      <span class="zone__icon">${svg(zoneKeys[i])}</span>
      <div><h4 class="zone__title" lang="ms">${esc(h.title)}</h4><p class="zone__body">${esc(h.body)}</p></div>
    </li>`).join("");
  $$(".zone").forEach((z) => {
    const target = $(`.map-zone[data-zone="${z.dataset.zone}"]`);
    const on = () => target && target.classList.add("is-lit");
    const off = () => target && target.classList.remove("is-lit");
    z.addEventListener("mouseenter", on); z.addEventListener("mouseleave", off);
    z.addEventListener("focus", on); z.addEventListener("blur", off);
  });

  // Programme tabs
  const tabsEl = $("#day-tabs");
  const panelsEl = $("#programme-panels");
  const shortDay = (d) => d.replace("Saturday", "Sat").replace("Sunday", "Sun");
  tabsEl.innerHTML = F.programme.map((d, i) => `
    <button class="tab" role="tab" id="day-tab-${i}" aria-controls="day-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(shortDay(d.day))}</button>`).join("");
  panelsEl.innerHTML = F.programme.map((d, i) => `
    <div role="tabpanel" id="day-panel-${i}" aria-labelledby="day-tab-${i}" ${i === 0 ? "" : "hidden"}>
      <ol class="slots">${d.items.map((it) => `
        <li class="${parseInt(it.time, 10) >= 18 ? "is-evening" : ""}"><time datetime="${F.dates[i === 0 ? "start" : "end"]}T${it.time}">${esc(it.time)}</time><span>${esc(it.title)}</span></li>`).join("")}
      </ol>
    </div>`).join("");
  const dayTabs = $$(".tab", tabsEl);
  function selectDay(i, focus) {
    dayTabs.forEach((t, j) => { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1; });
    $$('[role="tabpanel"]', panelsEl).forEach((p, j) => (p.hidden = i !== j));
    if (focus) dayTabs[i].focus();
  }
  dayTabs.forEach((t, i) => {
    t.addEventListener("click", () => selectDay(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); selectDay((i + 1) % dayTabs.length, true); }
    });
  });

  // Tickets
  $("#ticket-list").innerHTML = F.tickets.map((t, i) => {
    const m = t.type.match(/^(.*?)\s*\((.*)\)$/);
    const name = m ? m[1] : t.type, note = m ? m[2] : "";
    return `<li class="stub${i === 0 ? " stub--featured" : ""}">
      <span class="stub__type">${esc(name)}${note ? `<span class="stub__note">${esc(note.charAt(0).toUpperCase() + note.slice(1))}</span>` : ""}</span>
      <span class="stub__price">${esc(t.price)}</span></li>`;
  }).join("");

  /* ---------- Join ---------- */
  $("#voices").innerHTML = C.optional_extras.testimonials.map((t) => `
    <figure class="voice"><blockquote>${esc(t.quote)}</blockquote>
      <figcaption><strong>${esc(t.name)}</strong>, ${esc(t.context)}</figcaption></figure>`).join("");
  const involveForms = ["join", "volunteer", "affiliate", "partner"];
  const involveGo = ["Join for free", "Choose a role", "Affiliate your group", "Start a conversation"];
  $("#involve").innerHTML = C.optional_extras.get_involved.map((g, i) => `
    <li><button type="button" data-form="${involveForms[i]}">
      <span class="involve__title">${esc(g.title)}</span>
      <span class="involve__body">${esc(g.body)}</span>
      <span class="involve__go">${involveGo[i]}</span>
    </button></li>`).join("");

  /* ---------- Footer ---------- */
  const ct = C.contact;
  $("#contact-list").innerHTML = `
    <li><span>General</span><br>${esc(ct.email)}</li>
    <li><span>Festival</span><br>${esc(ct.festival_email)}</li>
    <li><span>Welfare helpline</span><br>${esc(ct.helpline)}</li>`;
  const so = ct.social;
  $("#social-list").innerHTML = [["Instagram", so.instagram], ["TikTok", so.tiktok], ["Facebook", so.facebook], ["LinkedIn", so.linkedin]]
    .map(([n, h]) => `<li><a href="#">${n}: ${esc(h)}</a></li>`).join("");
  $$('#social-list a').forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));

  /* ---------- Mock forms (nothing is sent or stored) ---------- */
  const regions = CHAPTERS.map((c) => c.name);
  const FORMS = {
    tickets: {
      title: "Get Festival Rantau tickets",
      intro: "Sat 12 – Sun 13 June 2027 at Riverside Fields. Under 12s go free.",
      fields: [
        { id: "tier", label: "Ticket", type: "select", options: F.tickets.filter((t) => t.price !== "Free").map((t) => `${t.type}|${t.price}`) },
        { id: "day", label: "Day", type: "select", options: ["Saturday 12 June", "Sunday 13 June"] },
        { id: "qty", label: "How many", type: "number", min: 1, max: 10, value: 1 }
      ],
      total: true,
      submit: "Reserve demo tickets",
      done: ["Demo tickets reserved", "Nothing was charged and no details were stored. On the real site, this is where you'd pay."]
    },
    join: {
      title: "Join Rantau UK",
      intro: "Membership is free. Tell us roughly where you are and we'll point you to your nearest chapter.",
      fields: [
        { id: "region", label: "Nearest chapter", type: "select", options: regions },
        { id: "interest", label: "I'm most interested in", type: "select", options: ["Events and the festival", "An Arrival Buddy", "The welfare helpline", "The newsletter"] }
      ],
      submit: "Join for free",
      done: ["You've joined (in demo)", "Nothing was stored. On the real site, your chapter would get in touch."]
    },
    volunteer: {
      title: "Volunteer with Rantau UK",
      intro: "Help at the festival, mentor a new student, or take a shift on the helpline rota.",
      fields: [
        { id: "role", label: "Role", type: "select", options: ["Festival steward", "Arrival Buddy mentor", "Welfare helpline rota", "Anywhere I'm needed"] },
        { id: "when", label: "Availability", type: "select", options: ["Festival weekend only", "A few hours a month", "A few hours a week"] }
      ],
      submit: "Offer to volunteer",
      done: ["Thank you for offering", "This is a demo, so nothing was sent. On the real site, the volunteer team would reply."]
    },
    stall: {
      title: "Apply for a stall",
      intro: "60 stalls are planned for Jalan Makan and the craft lane in 2027.",
      fields: [
        { id: "kind", label: "Stall type", type: "select", options: ["Food", "Craft and heritage", "Community group"] },
        { id: "state", label: "Which state's flavours?", type: "select", options: ["Johor", "Kedah", "Kelantan", "Melaka", "Negeri Sembilan", "Pahang", "Penang", "Perak", "Perlis", "Sabah", "Sarawak", "Selangor", "Terengganu", "Kuala Lumpur", "Mixed"] }
      ],
      submit: "Send stall application",
      done: ["Stall application sent (in demo)", "Nothing was stored. On the real site, the festival team would follow up."]
    },
    affiliate: {
      title: "Affiliate your association",
      intro: "Campus society or regional group? Become association number 43.",
      fields: [
        { id: "type", label: "Your group is a", type: "select", options: ["Campus society", "Regional association", "Faith or cultural group", "Professional network"] },
        { id: "aregion", label: "Region", type: "select", options: regions }
      ],
      submit: "Request affiliation",
      done: ["Affiliation requested (in demo)", "Nothing was stored. On the real site, the Secretary-General would be in touch."]
    },
    partner: {
      title: "Partner with us",
      intro: "Sponsor Festival Rantau, the student hardship fund or a community programme.",
      fields: [
        { id: "org", label: "Organisation type", type: "select", options: ["Business", "Charity or foundation", "University", "Public body"] },
        { id: "what", label: "Interested in", type: "select", options: ["Festival sponsorship", "Student hardship fund", "Careers programme", "Something else"] }
      ],
      submit: "Start a conversation",
      done: ["Conversation started (in demo)", "Nothing was sent. On the real site, the Partnerships team would reply."]
    }
  };

  const dialog = $("#sheet");
  const body = $("#sheet-body");
  const title = $("#sheet-title");
  let opener = null;
  let current = null;

  const priceOf = (s) => { const m = /£(\d+)/.exec(s); return m ? Number(m[1]) : 0; };

  function fieldHTML(f) {
    if (f.type === "select") {
      return `<div class="field"><label for="f-${f.id}">${esc(f.label)}</label>
        <select id="f-${f.id}">${f.options.map((o) => {
          const [label, price] = o.split("|");
          return `<option value="${esc(o)}">${esc(label)}${price ? ` (${esc(price)})` : ""}</option>`;
        }).join("")}</select></div>`;
    }
    return `<div class="field"><label for="f-${f.id}">${esc(f.label)}</label>
      <input id="f-${f.id}" type="number" inputmode="numeric" min="${f.min}" max="${f.max}" value="${f.value}" aria-describedby="f-${f.id}-hint" />
      <p class="field__hint" id="f-${f.id}-hint">Between ${f.min} and ${f.max}.</p></div>`;
  }

  function updateTotal() {
    const tier = $("#f-tier"), qty = $("#f-qty"), out = $("#total-value");
    if (!tier || !qty || !out) return;
    const n = Math.max(0, Math.min(10, parseInt(qty.value, 10) || 0));
    out.textContent = `£${priceOf(tier.value) * n}`;
  }

  function openForm(key, from) {
    const cfg = FORMS[key] || FORMS.join;
    current = cfg; opener = from || null;
    title.textContent = cfg.title;
    body.innerHTML = `
      <p class="sheet__intro">${esc(cfg.intro)}</p>
      ${cfg.fields.map(fieldHTML).join("")}
      ${cfg.total ? `<div class="total" aria-live="polite"><span>Total</span><strong id="total-value">£0</strong></div>` : ""}
      <p class="sheet__demo">Demo only: nothing you choose here is sent or saved.</p>
      <div class="sheet__actions">
        <button class="btn btn--navy" type="submit">${esc(cfg.submit)}</button>
        <button class="btn btn--ghost" type="button" data-close>Cancel</button>
      </div>`;
    if (cfg.total) { $$("#f-tier, #f-qty").forEach((el) => el.addEventListener("input", updateTotal)); updateTotal(); }
    if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
    const first = body.querySelector("select, input");
    if (first) first.focus();
  }

  function closeForm() {
    if (dialog.open) dialog.close();
  }
  dialog.addEventListener("close", () => { if (opener) opener.focus(); });
  dialog.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) { e.preventDefault(); closeForm(); return; }
    if (e.target === dialog) closeForm(); // backdrop
  });

  $("#sheet-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!current) return;
    const qty = $("#f-qty");
    if (qty) {
      const n = parseInt(qty.value, 10);
      const hint = $("#f-qty-hint");
      if (!(n >= 1 && n <= 10)) {
        hint.className = "field__error";
        hint.textContent = "Choose between 1 and 10 tickets.";
        qty.setAttribute("aria-invalid", "true");
        qty.focus();
        return;
      }
    }
    const [h, p] = current.done;
    body.innerHTML = `
      <div class="done" role="status">
        <svg class="done__mark" viewBox="0 0 24 24" aria-hidden="true">${ICON.tick}</svg>
        <h3>${esc(h)}</h3><p>${esc(p)}</p>
      </div>
      <div class="sheet__actions"><button class="btn btn--navy" type="button" data-close>Done</button></div>`;
    body.querySelector("[data-close]").focus();
  });

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-form]");
    if (t) { e.preventDefault(); openForm(t.dataset.form, t); }
  });

  /* ---------- Mobile nav ---------- */
  const toggle = $(".nav__toggle");
  const links = $("#nav-links");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open);
    links.classList.toggle("is-open", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) { toggle.setAttribute("aria-expanded", "false"); links.classList.remove("is-open"); }
  });
})();
