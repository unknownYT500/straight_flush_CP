(function () {
  const STORAGE_KEY = "sf_cp_reviewed_v1";
  const data = window.CP_DATA || { topics: [], notes: [] };

  let state = {
    view: "home", // "home" | "topic" | "note"
    activeFolder: null,
    activeNoteId: null,
    filter: "all", // "all" | "concept" | "problem" | "cf"
    query: "",
    openFolders: new Set(),
    reviewed: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")),
    labOpen: true,
  };

  const $ = (id) => document.getElementById(id);

  function saveReviewed() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.reviewed]));
    updateProgress();
  }

  function updateProgress() {
    const total = data.notes.length;
    const done = data.notes.filter((n) => state.reviewed.has(n.id)).length;
    const pill = $("progressPill");
    if (pill) pill.textContent = `${done} / ${total} reviewed`;
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Preserve whitelisted inline HTML tags while safely escaping math/C++ < and >
  function renderRichText(str) {
    const tokens = [];
    const safe = String(str ?? "").replace(
      /<(\/?(?:code|b|strong|i|em|sub|sup)|br\s*\/?)>/gi,
      (m) => {
        const idx = tokens.length;
        tokens.push(m);
        return `\u0000TAG${idx}\u0000`;
      }
    );
    return esc(safe).replace(/\u0000TAG(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
  }

  function slugify(s) {
    return encodeURIComponent(s);
  }

  function matchesFilter(note) {
    if (state.filter === "concept") return note.kind === "concept";
    if (state.filter === "problem") return note.kind === "problem";
    if (state.filter === "cf") {
      return (
        note.platform === "Codeforces" ||
        (note.cfProblems && note.cfProblems.length > 0)
      );
    }
    return true;
  }

  function matchesSearch(note, q) {
    if (!q) return true;
    const ql = q.toLowerCase();
    if (note.title.toLowerCase().includes(ql)) return true;
    if (note.folder.toLowerCase().includes(ql)) return true;
    if ((note.summary || "").toLowerCase().includes(ql)) return true;
    if ((note.problemCode || "").toLowerCase().includes(ql)) return true;
    if ((note.tags || []).some((t) => t.toLowerCase().includes(ql))) return true;
    if ((note.cfProblems || []).some((p) => (p.name + " " + p.code).toLowerCase().includes(ql))) return true;
    for (const s of note.sections || []) {
      if ((s.heading || "").toLowerCase().includes(ql)) return true;
      if ((s.formula || "").toLowerCase().includes(ql)) return true;
      if ((s.bullets || []).some((b) => b.toLowerCase().includes(ql))) return true;
    }
    return false;
  }

  function parseHash() {
    const h = decodeURIComponent(window.location.hash || "");
    if (h.startsWith("#note/")) {
      const id = h.slice(6);
      const found = data.notes.find((n) => n.id === id);
      if (found) {
        state.view = "note";
        state.activeNoteId = id;
        state.activeFolder = found.folder;
        state.openFolders.add(found.folder);
        return;
      }
    }
    if (h.startsWith("#topic/")) {
      const folder = h.slice(7);
      const exists = data.topics.some((t) => t.folder === folder);
      if (exists) {
        state.view = "topic";
        state.activeFolder = folder;
        state.activeNoteId = null;
        state.openFolders.add(folder);
        return;
      }
    }
    state.view = "home";
    state.activeFolder = null;
    state.activeNoteId = null;
  }

  function navigate(hash) {
    window.location.hash = hash;
    $("sidebar").classList.remove("open");
  }

  function renderSidebar() {
    const tree = $("sidebarTree");
    $("totalBadge").textContent = String(data.notes.length);
    $("navHome").classList.toggle("active", state.view === "home");

    let html = "";
    for (const topic of data.topics) {
      const notes = data.notes.filter(
        (n) => n.folder === topic.folder && matchesFilter(n)
      );
      if (state.filter !== "all" && notes.length === 0) continue;

      const isOpen = state.openFolders.has(topic.folder) || state.activeFolder === topic.folder;
      const isTopicActive = state.view === "topic" && state.activeFolder === topic.folder;

      html += `
        <div class="folder-group ${isOpen ? "open" : ""}" data-folder="${esc(topic.folder)}">
          <button class="folder-header ${isTopicActive ? "active" : ""}" data-folder-btn="${esc(topic.folder)}">
            <span class="folder-left">
              <span class="folder-caret">${isOpen ? "▾" : "▸"}</span>
              <span class="folder-name">${esc(topic.label)}</span>
            </span>
            <span class="folder-count">${notes.length}</span>
          </button>
          <div class="folder-items">
            ${notes
              .map((n) => {
                const active = state.view === "note" && state.activeNoteId === n.id;
                const done = state.reviewed.has(n.id);
                const mini = n.platform === "Codeforces" ? "CF" : n.platform === "CSES" ? "CSES" : n.kind === "problem" ? "PROB" : "";
                return `
                  <div class="note-link ${active ? "active" : ""}" data-note-id="${esc(n.id)}">
                    <span style="display:flex;align-items:center;gap:6px;min-width:0;">
                      <span class="note-dot ${done ? "done" : ""}"></span>
                      <span class="note-link-title">${esc(n.title)}</span>
                    </span>
                    ${mini ? `<span class="note-kind-mini">${mini}</span>` : ""}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }
    tree.innerHTML = html;

    tree.querySelectorAll("[data-folder-btn]").forEach((btn) => {
      btn.onclick = () => {
        const folder = btn.dataset.folderBtn;
        if (state.activeFolder === folder && state.view === "topic") {
          if (state.openFolders.has(folder)) state.openFolders.delete(folder);
          else state.openFolders.add(folder);
          renderSidebar();
        } else {
          state.openFolders.add(folder);
          navigate("#topic/" + slugify(folder));
        }
      };
    });
    tree.querySelectorAll("[data-note-id]").forEach((el) => {
      el.onclick = () => navigate("#note/" + slugify(el.dataset.noteId));
    });
  }

  function renderNoteCard(n) {
    const done = state.reviewed.has(n.id);
    const badge =
      n.platform === "Codeforces"
        ? `<span class="badge badge-violet">${esc(n.problemCode || "Codeforces")} ${esc(n.rating || "")}</span>`
        : n.platform === "CSES"
        ? `<span class="badge badge-emerald">CSES</span>`
        : n.kind === "problem"
        ? `<span class="badge badge-amber">${esc(n.platform || "Problem")}</span>`
        : `<span class="badge badge-cyan">Concept</span>`;

    return `
      <div class="note-card" data-open-note="${esc(n.id)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          ${badge}
          <span style="font-size:11px;font-family:var(--font-mono);color:${done ? "var(--emerald)" : "var(--text-muted)"};">
            ${done ? "✓ Reviewed" : esc(n.complexity?.time || "")}
          </span>
        </div>
        <h4 class="note-card-title">${esc(n.title)}</h4>
        <p class="note-card-sum">${renderRichText(n.summary)}</p>
      </div>
    `;
  }

  function renderSearchPanel() {
    if (!state.query.trim()) return "";
    const hits = data.notes.filter((n) => matchesFilter(n) && matchesSearch(n, state.query));
    return `
      <div class="search-results">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-size:13.5px;font-weight:700;color:var(--cyan);">Search results for "${esc(state.query)}" (${hits.length})</span>
          <button class="btn" id="clearSearchBtn">Clear</button>
        </div>
        ${
          hits.length
            ? `<div class="notes-list" style="margin-bottom:0;">${hits.slice(0, 24).map(renderNoteCard).join("")}</div>`
            : `<div style="color:var(--text-muted);font-size:13px;">No matching notes found.</div>`
        }
      </div>
    `;
  }

  function renderHome() {
    const concepts = data.notes.filter((n) => n.kind === "concept").length;
    const problems = data.notes.filter((n) => n.kind === "problem").length;
    const cfCount = data.topics.reduce((acc, t) => acc + (t.codeforces ? t.codeforces.length : 0), 0);
    const done = data.notes.filter((n) => state.reviewed.has(n.id)).length;

    const cards = data.topics
      .map((t) => {
        const tNotes = data.notes.filter((n) => n.folder === t.folder);
        const cNum = tNotes.filter((n) => n.kind === "concept").length;
        const pNum = tNotes.filter((n) => n.kind === "problem").length;
        const doneNum = tNotes.filter((n) => state.reviewed.has(n.id)).length;
        return `
          <div class="topic-card" data-open-topic="${esc(t.folder)}">
            <div class="topic-card-top">
              <h3 class="topic-card-title">${esc(t.label)}</h3>
              <span class="badge badge-cyan">${tNotes.length} notes</span>
            </div>
            <p class="topic-card-desc">${esc(t.tagline)}</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${cNum ? `<span class="badge badge-slate">${cNum} concepts</span>` : ""}
              ${pNum ? `<span class="badge badge-violet">${pNum} problems</span>` : ""}
              <span class="badge badge-emerald">Interactive Lab</span>
            </div>
            <div class="topic-card-foot">
              <span>${doneNum}/${tNotes.length} reviewed</span>
              <span style="color:var(--cyan);font-weight:600;">Open →</span>
            </div>
          </div>
        `;
      })
      .join("");

    $("mainContent").innerHTML = `
      ${renderSearchPanel()}
      <div class="dash-header">
        <div>
          <h1 class="dash-title">Straight Flush CP</h1>
          <p class="dash-sub">Concise competitive programming notes, C++ templates, interactive labs, and Codeforces practice.</p>
        </div>
        <div class="stats-row">
          <div class="stat-box"><div class="stat-val">${data.notes.length}</div><div class="stat-lbl">Total Notes</div></div>
          <div class="stat-box"><div class="stat-val">${concepts}</div><div class="stat-lbl">Core Guides</div></div>
          <div class="stat-box"><div class="stat-val">${problems}</div><div class="stat-lbl">Solved Walkthroughs</div></div>
          <div class="stat-box"><div class="stat-val">${cfCount}+</div><div class="stat-lbl">CF Practice Links</div></div>
          <div class="stat-box"><div class="stat-val" style="color:var(--emerald)">${done}</div><div class="stat-lbl">Reviewed</div></div>
        </div>
      </div>
      <div class="topic-grid">${cards}</div>
    `;
  }

  function renderCfList(items) {
    if (!items || !items.length) return "";
    return items
      .map((p) => {
        const linkHtml = p.url
          ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="badge badge-violet">${esc(p.code || "Codeforces")} ↗</a>`
          : p.code
          ? `<span class="badge badge-violet">${esc(p.code)}</span>`
          : "";
        return `
          <div class="cf-item">
            <div class="cf-item-top">
              <span class="cf-name">${esc(p.name)}</span>
              ${linkHtml}
            </div>
            ${p.note ? `<div class="cf-desc">${renderRichText(p.note)}</div>` : ""}
          </div>
        `;
      })
      .join("");
  }

  function renderTopic(folder) {
    const topic = data.topics.find((t) => t.folder === folder);
    const notes = data.notes.filter((n) => n.folder === folder && matchesFilter(n));

    $("mainContent").innerHTML = `
      ${renderSearchPanel()}
      <div class="breadcrumb">
        <span class="crumb-link" id="crumbHome">Home</span>
        <span>/</span>
        <span>${esc(topic.label)}</span>
      </div>

      <div class="page-header">
        <div>
          <h1 class="page-title">${esc(topic.label)}</h1>
          <p class="dash-sub">${esc(topic.tagline)}</p>
        </div>
        <span class="badge badge-cyan">${notes.length} notes</span>
      </div>

      <div class="lab-panel">
        <div class="lab-head" id="labToggle">
          <span class="lab-title">&#9889; Interactive Lab: ${esc(topic.labTitle || topic.label)}</span>
          <span style="font-size:12px;color:var(--text-secondary);">${state.labOpen ? "Hide" : "Show"}</span>
        </div>
        <div class="lab-body" id="labBody" style="display:${state.labOpen ? "block" : "none"};"></div>
      </div>

      <h3 style="margin:0 0 10px;font-size:16px;color:var(--text-primary);">Notes &amp; Walkthroughs</h3>
      <div class="notes-list">${notes.map(renderNoteCard).join("")}</div>

      <div class="two-col">
        <div class="section-card">
          <h3>Codeforces Practice Questions</h3>
          ${renderCfList(topic.codeforces || [])}
        </div>
        <div class="section-card">
          <h3>Key Applications</h3>
          <ul>
            ${(topic.applications || []).map((a) => `<li>${renderRichText(a)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    if (state.labOpen && window.TopicLabs) {
      window.TopicLabs.mount(folder, $("labBody"));
    }
    $("labToggle").onclick = () => {
      state.labOpen = !state.labOpen;
      render();
    };
  }

  function renderCodeBlock(codeObj, idx) {
    if (!codeObj || !codeObj.snippet) return "";
    const highlighted = window.highlightCpp ? window.highlightCpp(codeObj.snippet) : esc(codeObj.snippet);
    const cid = `code_${idx}`;
    return `
      <div class="code-card">
        <div class="code-head">
          <span>${esc(codeObj.title || "C++ Implementation")}</span>
          <button class="copy-btn" data-copy="${cid}">Copy C++</button>
        </div>
        <pre class="code-pre" id="${cid}"><code>${highlighted}</code></pre>
      </div>
    `;
  }

  function renderNote(noteId) {
    const idx = data.notes.findIndex((n) => n.id === noteId);
    const note = data.notes[idx];
    const topic = data.topics.find((t) => t.folder === note.folder);
    const done = state.reviewed.has(note.id);

    const topicNotes = data.notes.filter((n) => n.folder === note.folder);
    const posInTopic = topicNotes.findIndex((n) => n.id === note.id);
    const prev = posInTopic > 0 ? topicNotes[posInTopic - 1] : idx > 0 ? data.notes[idx - 1] : null;
    const next = posInTopic < topicNotes.length - 1 ? topicNotes[posInTopic + 1] : idx < data.notes.length - 1 ? data.notes[idx + 1] : null;

    const badges = [];
    if (note.kind === "concept") badges.push(`<span class="badge badge-cyan">Concept</span>`);
    else badges.push(`<span class="badge badge-violet">${esc(note.platform || "Problem")}</span>`);
    if (note.problemCode) badges.push(`<span class="badge badge-violet">${esc(note.problemCode)}</span>`);
    if (note.rating) badges.push(`<span class="badge badge-amber">${esc(note.rating)}</span>`);
    if (note.complexity?.time) badges.push(`<span class="badge badge-emerald">Time: ${esc(note.complexity.time)}</span>`);
    if (note.complexity?.space) badges.push(`<span class="badge badge-slate">Space: ${esc(note.complexity.space)}</span>`);

    const sectionsHtml = (note.sections || [])
      .map((s) => {
        let tableHtml = "";
        if (s.table && s.table.headers) {
          tableHtml = `
            <table class="data-table">
              <thead><tr>${s.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>${(s.table.rows || []).map((r) => `<tr>${r.map((c) => `<td>${renderRichText(c)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          `;
        }
        return `
          <div class="section-card">
            <h3>${esc(s.heading)}</h3>
            ${s.bullets?.length ? `<ul>${s.bullets.map((b) => `<li>${renderRichText(b)}</li>`).join("")}</ul>` : ""}
            ${s.formula ? `<div class="formula-box">${renderRichText(s.formula)}</div>` : ""}
            ${tableHtml}
            ${s.diagramNote ? `<div class="diagram-note"><b>Diagram / Trace:</b> ${renderRichText(s.diagramNote)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const pitfallsHtml =
      note.pitfalls && note.pitfalls.length
        ? `
        <div class="pitfalls-box">
          <h3>Pitfalls &amp; Edge Cases</h3>
          <ul>${note.pitfalls.map((p) => `<li>${renderRichText(p)}</li>`).join("")}</ul>
        </div>
      `
        : "";

    const codes = [];
    if (note.code) codes.push(note.code);
    if (note.additionalCodes) codes.push(...note.additionalCodes);

    const appsHtml = (note.applications || []).length
      ? `<ul>${note.applications.map((a) => `<li>${renderRichText(a)}</li>`).join("")}</ul>`
      : `<div style="color:var(--text-muted);font-size:13px;">See topic applications in ${esc(topic.label)}.</div>`;

    const cfItems = (note.cfProblems && note.cfProblems.length) ? note.cfProblems : (topic.codeforces || []).slice(0, 3);

    $("mainContent").innerHTML = `
      ${renderSearchPanel()}
      <div class="breadcrumb">
        <span class="crumb-link" id="crumbHome">Home</span>
        <span>/</span>
        <span class="crumb-link" id="crumbTopic">${esc(topic.label)}</span>
        <span>/</span>
        <span>${esc(note.title)}</span>
      </div>

      <div class="page-header">
        <div>
          <h1 class="page-title">${esc(note.title)}</h1>
          <div class="badge-row">${badges.join("")}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn" id="openTopicLabBtn">Open Interactive Lab</button>
          <button class="btn ${done ? "btn-done" : ""}" id="toggleReviewedBtn">
            ${done ? "✓ Reviewed" : "Mark Reviewed"}
          </button>
        </div>
      </div>

      <div class="takeaway-box">${renderRichText(note.summary)}</div>

      ${sectionsHtml}
      ${pitfallsHtml}
      ${codes.map((c, i) => renderCodeBlock(c, i)).join("")}

      <div class="two-col">
        <div class="section-card">
          <h3>Applications</h3>
          ${appsHtml}
        </div>
        <div class="section-card">
          <h3>Codeforces Practice &amp; Links</h3>
          ${renderCfList(cfItems)}
        </div>
      </div>

      <div style="font-size:11.5px;color:var(--text-muted);font-family:var(--font-mono);">
        Source note: ${esc(note.sourceFile)}
      </div>

      <div class="pager">
        ${prev ? `<button class="btn" id="prevNoteBtn">← ${esc(prev.title)}</button>` : `<span></span>`}
        ${next ? `<button class="btn btn-primary" id="nextNoteBtn">${esc(next.title)} →</button>` : `<span></span>`}
      </div>
    `;

    $("crumbTopic").onclick = () => navigate("#topic/" + slugify(note.folder));
    $("openTopicLabBtn").onclick = () => {
      state.labOpen = true;
      navigate("#topic/" + slugify(note.folder));
    };
    $("toggleReviewedBtn").onclick = () => {
      if (state.reviewed.has(note.id)) state.reviewed.delete(note.id);
      else state.reviewed.add(note.id);
      saveReviewed();
      render();
    };
    if (prev) $("prevNoteBtn").onclick = () => navigate("#note/" + slugify(prev.id));
    if (next) $("nextNoteBtn").onclick = () => navigate("#note/" + slugify(next.id));

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.onclick = () => {
        const pre = $(btn.dataset.copy);
        if (!pre) return;
        navigator.clipboard?.writeText(pre.innerText).then(() => {
          btn.textContent = "Copied!";
          setTimeout(() => { btn.textContent = "Copy C++"; }, 1200);
        });
      };
    });
  }

  function render() {
    renderSidebar();
    updateProgress();
    if (state.view === "note" && state.activeNoteId) {
      renderNote(state.activeNoteId);
    } else if (state.view === "topic" && state.activeFolder) {
      renderTopic(state.activeFolder);
    } else {
      renderHome();
    }

    // Bind delegated clicks inside mainContent
    const main = $("mainContent");
    const crumbHome = $("crumbHome");
    if (crumbHome) crumbHome.onclick = () => navigate("#");
    const clearBtn = $("clearSearchBtn");
    if (clearBtn) clearBtn.onclick = () => { state.query = ""; $("searchInput").value = ""; render(); };

    main.querySelectorAll("[data-open-topic]").forEach((el) => {
      el.onclick = () => {
        state.openFolders.add(el.dataset.openTopic);
        navigate("#topic/" + slugify(el.dataset.openTopic));
      };
    });
    main.querySelectorAll("[data-open-note]").forEach((el) => {
      el.onclick = () => navigate("#note/" + slugify(el.dataset.openNote));
    });
  }

  // Global Listeners
  window.addEventListener("hashchange", () => {
    parseHash();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  $("brandHome").onclick = () => navigate("#");
  $("navHome").onclick = () => navigate("#");
  $("menuBtn").onclick = () => $("sidebar").classList.toggle("open");

  $("searchInput").addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  document.querySelectorAll("#filterChips .filter-chip").forEach((chip) => {
    chip.onclick = () => {
      state.filter = chip.dataset.filter;
      document.querySelectorAll("#filterChips .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      render();
    };
  });

  document.addEventListener("keydown", (e) => {
    if ((e.key === "/" && document.activeElement !== $("searchInput")) || (e.ctrlKey && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      $("searchInput").focus();
    } else if (e.key === "Escape" && document.activeElement === $("searchInput")) {
      $("searchInput").blur();
    }
  });

  parseHash();
  render();
})();
