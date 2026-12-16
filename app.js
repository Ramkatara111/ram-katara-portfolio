{
const S = window.SITE, $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const ext = 'target="_blank" rel="noopener noreferrer"';
document.documentElement.classList.add("js");

/* ---------- shared bits ---------- */
const icon = {
  LinkedIn: '<path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45Z"/>',
  GitHub: '<path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/>',
  Email: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 5h18v14H3zM3 7l9 6 9-6"/>',
  Resume: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 2h9l5 5v15H5zM14 2v5h5M9 12h6M9 16h6"/>'
};
const socials = [["LinkedIn", S.linkedin], ["GitHub", S.github], ["Email", "mailto:" + S.email], ["Resume", S.resume]].filter(x => x[1])
  .map(([n, u]) => `<a href="${esc(u)}" aria-label="${n}" title="${n}" ${u.startsWith("mailto") ? "" : ext}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${icon[n]}</svg></a>`).join("");
$$(".icons,.soc").forEach(e => e.innerHTML = socials);
const pages = { home: ["hero", "projects", "contact"], projects: ["projects"], about: ["about"], experience: ["experience"], education: ["education"], contact: ["contact"] };
const menu = Object.keys(pages).map(p => `<a href="#${p}" data-p="${p}">${p}</a>`).join("");
$(".links").innerHTML = menu; $("#menu").innerHTML = menu; $("#menu").replaceWith(...$("#menu").childNodes);
$$(".sign").forEach(e => e.textContent = S.initials);

/* ---------- content ---------- */
$(".nm.a").textContent = S.first; $(".nm.b").textContent = S.last;
$(".who img").src = S.portrait;
$(".pitch h2").innerHTML = S.tagline.map(esc).join("<br>");
$(".gh").innerHTML = `<a href="${esc(S.github)}" ${ext}>${esc(S.githubName)}<i>↗</i></a>`;
$(".keys").innerHTML = S.board.map(b => `<span>${esc(b[1])}</span>`).join("");
$(".stats").innerHTML = S.stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");
$(".more").href = S.github;
$(".list").innerHTML = S.projects.map((p, i) => `<article class="project r">
  <div class="shot ${esc(p.slug)}"><img src="${esc(p.image)}" alt="${esc(p.title)}: ${esc(p.subtitle)}" width="1536" height="1024"></div>
  <div class="info"><div class="meta"><span>0${i + 1}</span><b>${esc(p.category)}</b></div><h3>${esc(p.title)}</h3><h4>${esc(p.subtitle)}</h4>
  <p>${esc(p.text)}</p><p>${esc(p.details)}</p>
  <ul class="tags">${p.tech.map((t, k) => `<li class="r" style="--d:${k * .05}s">${esc(t)}</li>`).join("")}</ul>
  <div class="go"><a href="${esc(p.code)}" ${ext}>Source Code ↗</a>${p.live ? `<a href="${esc(p.live)}" ${ext}>View Project ↗</a>` : ""}</div></div></article>`).join("");

{ // AboutMe.js
  const str = t => `<span class="s">"${esc(t)}"</span>`, prop = k => `<span class="p">${k}</span>: `, out = [];
  const line = (i, h) => out.push(`<div style="--i:${i}">${h}</div>`);
  line(0, '<span class="k">const</span> developer = {'); line(0, "");
  const keys = Object.entries(S.about);
  keys.forEach(([k, v], n) => {
    const end = n < keys.length - 1 ? "," : "";
    if (Array.isArray(v)) line(1, prop(k) + "[" + v.map(str).join(", ") + "]" + end);
    else if (typeof v === "object") { line(1, prop(k) + "{"); Object.entries(v).forEach(([a, b]) => line(2, prop(a) + str(b))); line(1, "}" + end); }
    else line(1, prop(k) + str(v) + end);
    if (n < keys.length - 1) line(0, "");
  });
  line(0, "};"); line(0, ""); line(0, '<span class="k">export default</span> developer;');
  $(".code").innerHTML = out.join("");
}
const li = a => a.map(t => `<li>${esc(t)}</li>`).join(""), mark = t => `<div class="mark" aria-hidden="true"><span>${esc(t)}</span></div>`;
$(".rows").innerHTML = S.experience.map(e => `<article class="row r"><div class="lft">${mark(e.mark)}<div><span class="date">${esc(e.date)}</span><h3>${esc(e.role)}</h3><div class="it">${esc(e.org)}</div></div></div><div class="rgt"><ul>${li(e.points)}</ul></div></article>`).join("");
const E = S.education;
$(".edu").innerHTML = `<div class="lft">${mark(E.mark)}</div><div class="rgt"><span class="date">${esc(E.date)}</span><h3>${esc(E.degree)}</h3><h4>${E.branch.map(esc).join("<br>")}</h4><div class="it">${esc(E.school)}</div><p>${esc(E.text)}</p></div>`;
$(".cards").innerHTML = `<div class="card r"><h3>Technical focus</h3><ul>${li(E.focus)}</ul></div><div class="card r" style="--d:.1s"><h3>Achievements</h3><ul>${li(E.achievements)}</ul></div>`;
$(".form>p").textContent = S.contactLine;
$(".direct").innerHTML = `Or write to <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`;
$(".quote").innerHTML = `<p>"${esc(S.quote[0])}"</p><span>${esc(S.quote[1])}</span>`;
$("footer p").textContent = `© ${new Date().getFullYear()} ${S.name}`;

/* ---------- rotating role ---------- */
{
  const el = $(".role span"); let i = 0; el.textContent = S.roles[0];
  if (!calm) setInterval(() => {
    el.className = "out";
    setTimeout(() => { el.textContent = S.roles[i = (i + 1) % S.roles.length]; el.className = "pre"; el.offsetWidth; el.className = ""; }, 480);
  }, 2800);
}

/* ---------- LED board: 44 x 7 grid that spells the stack in a 5 x 7 font ---------- */
{
  const F = { A: "7e1111117e", B: "7f49494936", C: "3e41414122", D: "7f4141221c", E: "7f49494941", F: "7f09090901", G: "3e4149497a", H: "7f0808087f", I: "00417f4100", J: "2040413f01", K: "7f08142241", L: "7f40404040", M: "7f020c027f", N: "7f0408107f", O: "3e4141413e", P: "7f09090906", Q: "3e4151215e", R: "7f09192946", S: "4649494931", T: "01017f0101", U: "3f4040403f", V: "1f2040201f", W: "3f4038403f", X: "6314081463", Y: "0708700807", Z: "6151494543", ".": "0060600000", "+": "08083e0808", " ": "0000000000" };
  const box = $(".leds"), C = 44; box.innerHTML = Array.from({ length: C * 7 }, (_, i) => `<i style="--c:${i / 7 | 0}"></i>`).join("");
  const cell = [...box.children], keys = $$(".keys span"); let n = 0;
  const draw = w => {
    const cols = [...w].flatMap(ch => [...(F[ch] || F[" "]).match(/../g).map(h => parseInt(h, 16)), 0]); cols.pop();
    const off = (C - cols.length) >> 1;
    cell.forEach((e, i) => {
      const c = (i / 7 | 0) - off, on = cols[c] >> (i % 7) & 1, r = Math.random();
      e.className = on ? (r > .3 ? "l4" : "l3") : r > .93 ? "l2" : r > .8 ? "l1" : "";
    });
    keys.forEach((k, i) => k.className = i === n ? "now" : "");
    box.setAttribute("aria-label", "Dot display reading " + w);
  };
  setTimeout(() => draw(S.board[0][0]), calm ? 0 : 1500);
  if (!calm) setInterval(() => { if (!document.hidden && !$("#hero").hidden) draw(S.board[n = (n + 1) % S.board.length][0]); }, 3600);
  const b = $(".board"), t = $(".tilt");
  if (!calm && matchMedia("(hover:hover)").matches) {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = `rotateX(${-y * 14}deg) rotateY(${x * 14}deg) scale(1.02)`; });
    b.addEventListener("pointerleave", () => t.style.transform = "");
  }
}

/* ---------- smooth scroll, reveals, pages ---------- */
let lenis = null;
if (window.Lenis && !calm && matchMedia("(hover:hover)").matches) {
  lenis = new Lenis({ duration: 1.2, smoothWheel: true }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f);
}
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .05 });
const sheet = $(".sheet"), burger = $(".burger");
const toggle = o => { sheet.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); sheet.inert = !o; if (lenis) o ? lenis.stop() : lenis.start(); if (o) $("button", sheet).focus(); };
burger.onclick = () => toggle(true); $("button", sheet).onclick = () => { toggle(false); burger.focus(); };
addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("open")) { toggle(false); burger.focus(); } });
const show = first => {
  const p = pages[location.hash.slice(1)] ? location.hash.slice(1) : "home";
  $$("main>section").forEach(s => s.hidden = !pages[p].includes(s.id));
  $$("[data-p]").forEach(a => a.dataset.p === p ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  toggle(false);
  if (!first) lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0);
  io.disconnect(); $$(".r").forEach(e => { e.classList.remove("in"); io.observe(e); });
};
addEventListener("hashchange", () => show()); show(true); scrollTo(0, 0);
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => { if (a.hash === (location.hash || "#home")) { e.preventDefault(); toggle(false); lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" }); } }));
const bar = () => $(".nav").classList.toggle("on", scrollY > 30); addEventListener("scroll", bar, { passive: true }); bar();

/* ---------- contact form ---------- */
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, b = $("button", f), note = $(".note"), d = new FormData(f);
  b.disabled = true; b.textContent = "Sending…"; note.hidden = true;
  let ok = false;
  try {
    d.append("_subject", "New portfolio message"); d.append("_template", "table"); d.append("_captcha", "false");
    const r = await fetch("https://formsubmit.co/ajax/" + S.email, { method: "POST", headers: { Accept: "application/json" }, body: d });
    ok = String((await r.json()).success) === "true";
  } catch { }
  b.disabled = false; b.textContent = "Send Message →"; note.hidden = false;
  if (ok) { f.reset(); note.textContent = "Message received. I'll get back to you soon."; return; }
  note.innerHTML = `This message couldn't be sent from here. Please email it to <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>.<button type="button">Copy message</button>`;
  $("button", note).onclick = async ev => {
    const t = `To: ${S.email}\n\n${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`;
    try { await navigator.clipboard.writeText(t); ev.target.textContent = "Copied"; } catch { ev.target.textContent = "Copy failed, select the text above"; }
  };
});
}
