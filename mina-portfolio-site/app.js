{
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const safe = (url, mail = false) => {
    if (!url) return "";
    const u = new URL(url, location.href);
    if (["https:", "http:"].includes(u.protocol) || (mail && u.protocol === "mailto:")) return u.href;
    return "";
  };
  let lastTrigger = null;

  /* project tiles */
  const story = document.querySelector("#story");
  const storyBody = document.querySelector("#story-body");
  document.querySelector("#tiles").replaceChildren(...portfolio.projects.map(p => {
    const btn = el("button", "tile");
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-label", `${p.org}: ${p.title}. Open the case study`);
    const face = el("span", "tile-face");
    if (p.logo) {
      const img = el("img");
      img.src = p.logo;
      img.alt = "";
      face.append(img);
    } else {
      const w = el("span", "word", p.logoText);
      w.append(el("i"), el("small", "", "Emotion, faces & voices"));
      face.append(w);
    }
    const text = el("span", "tile-text");
    text.append(el("b", "", p.org.replace(" · PSYCH 115", "")), el("span", "", p.period));
    btn.append(face, text, el("span", "tile-sub", p.title));
    btn.addEventListener("click", () => openStory(p, btn));
    return btn;
  }));

  function openStory(p, trigger) {
    lastTrigger = trigger;
    storyBody.replaceChildren();
    const head = el("div", "s-head");
    const h = el("h2", "", p.title);
    h.id = "story-title";
    head.append(el("p", "meta", `${p.org} · ${p.period}`), h, el("p", "role", p.role));
    const panel = el("div", "s-panel " + (p.layout || "stack"));
    p.gallery.forEach(([src, title]) => {
      const im = el("img");
      im.src = src;
      im.alt = title;
      panel.append(im);
    });
    const main = el("div", "s-body");
    p.body.forEach(([title, content]) => {
      const s = el("section");
      s.append(el("h3", "", title));
      if (Array.isArray(content)) {
        const ul = el("ul");
        content.forEach(item => ul.append(el("li", "", item)));
        s.append(ul);
      } else s.append(el("p", "", content));
      main.append(s);
    });
    if (p.stats) {
      const s = el("section");
      s.append(el("h3", "", "Key findings"));
      const box = el("div", "stats");
      p.stats.forEach(([num, txt]) => {
        const d = el("div", "stat");
        d.append(el("b", "", num), el("span", "", txt));
        box.append(d);
      });
      s.append(box);
      main.append(s);
    }
    const caps = el("section");
    caps.append(el("h3", "", p.category === "research" ? "Figures" : "Design decisions"));
    const ul = el("ul", "caps");
    p.gallery.forEach(([, title, cap]) => {
      const li = el("li");
      li.append(el("b", "", title + ". "), document.createTextNode(cap));
      ul.append(li);
    });
    caps.append(ul);
    main.append(caps);
    if (p.outcome) main.append(el("p", "outcome", p.outcome));
    const link = safe(p.link);
    if (link) {
      const a = el("a", "s-link", "View the code and results on GitHub ↗");
      a.href = link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      main.append(a);
    }
    storyBody.append(head, el("p", "s-sum", p.summary), panel, main);
    story.showModal();
    story.scrollTop = 0;
  }

  /* experience */
  document.querySelector("#exp-list").replaceChildren(...portfolio.experience.map(([role, org, when, text]) => {
    const li = el("li");
    const t = el("div");
    t.append(el("b", "", role), document.createTextNode(" "), el("span", "org", "at " + org));
    li.append(t, el("span", "when", when), el("p", "", text));
    return li;
  }));

  /* résumé */
  const resume = document.querySelector("#resume");
  const pages = document.querySelector("#resume-pages");
  portfolio.resumeImages.forEach((src, i) => {
    const im = el("img");
    im.src = src;
    im.alt = `Résumé of Mina Kyunga Kim, page ${i + 1}`;
    im.loading = "lazy";
    pages.append(im);
  });
  const pdf = safe(portfolio.resume);
  if (pdf) document.querySelector("#resume-pdf").href = pdf;
  else document.querySelector("#resume-pdf").remove();
  document.querySelectorAll("[data-open-resume]").forEach(b => b.addEventListener("click", () => {
    lastTrigger = b;
    resume.showModal();
    resume.scrollTop = 0;
  }));

  /* shared dialog behavior */
  [story, resume].forEach(d => {
    d.querySelector(".close").addEventListener("click", () => d.close());
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => { if (lastTrigger) lastTrigger.focus({ preventScroll: true }); });
  });

  /* contact links */
  const links = document.querySelector("#links");
  [
    [portfolio.email, "mailto:" + portfolio.email, true, "personal"],
    [portfolio.schoolEmail, "mailto:" + portfolio.schoolEmail, true, "school"],
    ["LinkedIn ↗", portfolio.linkedin, false, ""]
  ].forEach(([label, url, mail, tag]) => {
    if (!label) return;
    const href = safe(url, mail);
    if (!href) return;
    const a = el("a", "", label);
    a.href = href;
    if (!mail) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    if (tag) a.append(el("small", "", tag));
    links.append(a);
  });
}
