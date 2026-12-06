// Interactive Topic Sandboxes & Visualizers for Straight Flush CP
window.TopicLabs = (function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Shared 7-node rooted tree used for Tree DP / Euler Tour / Binary Lifting
  const TREE_7 = {
    nodes: [
      { id: 1, val: 4, x: 260, y: 34, p: 0, d: 0 },
      { id: 2, val: 2, x: 145, y: 105, p: 1, d: 1 },
      { id: 3, val: 5, x: 375, y: 105, p: 1, d: 1 },
      { id: 4, val: 3, x: 80, y: 185, p: 2, d: 2 },
      { id: 5, val: 7, x: 205, y: 185, p: 2, d: 2 },
      { id: 6, val: 2, x: 315, y: 185, p: 3, d: 2 },
      { id: 7, val: 1, x: 435, y: 185, p: 3, d: 2 },
    ],
    edges: [
      [1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]
    ],
    adj: {
      1: [2, 3],
      2: [4, 5],
      3: [6, 7],
      4: [], 5: [], 6: [], 7: []
    }
  };

  function renderTreeSvg(nodes, edges, highlightMap = {}, labelFn = (n) => `${n.id}`) {
    const W = 520, H = 225;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" style="display:block;">`;
    for (const [u, v] of edges) {
      const nu = nodes.find((n) => n.id === u);
      const nv = nodes.find((n) => n.id === v);
      const edgeHi = highlightMap[`e_${u}_${v}`] || highlightMap[`e_${v}_${u}`];
      svg += `<line x1="${nu.x}" y1="${nu.y}" x2="${nv.x}" y2="${nv.y}" stroke="${edgeHi || '#32405d'}" stroke-width="${edgeHi ? 3 : 2}" />`;
    }
    for (const n of nodes) {
      const st = highlightMap[n.id] || {};
      const fill = st.fill || "#141926";
      const stroke = st.stroke || "#38bdf8";
      const textCol = st.text || "#e6edf7";
      svg += `<g class="svg-node" data-node="${n.id}" style="cursor:pointer;">`;
      svg += `<circle cx="${n.x}" cy="${n.y}" r="20" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />`;
      svg += `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="${textCol}" font-family="monospace" font-size="12" font-weight="700">${esc(labelFn(n))}</text>`;
      if (st.sub) {
        svg += `<text x="${n.x}" y="${n.y + 33}" text-anchor="middle" fill="#9aa7bd" font-family="monospace" font-size="10.5">${esc(st.sub)}</text>`;
      }
      svg += `</g>`;
    }
    svg += `</svg>`;
    return svg;
  }

  // 1. BIT MANIPULATION LAB
  function mountBitLab(el) {
    let a = 13, b = 6, k = 2;
    const render = () => {
      const ua = a >>> 0, ub = b >>> 0;
      const bin16 = (v) => (v & 0xffff).toString(2).padStart(16, "0");
      const lsb = ua ? (ua & (-ua)) >>> 0 : 0;
      const clr = ua & (ua - 1);
      const pop = ua.toString(2).split("1").length - 1;
      const pow2 = ua > 0 && (ua & (ua - 1)) === 0;
      const submasks = [];
      let m = ua & 0xff; // show submasks for lower 8 bits safely
      for (let s = m; s > 0 && submasks.length < 32; s = (s - 1) & m) {
        submasks.push(s);
      }

      const mkBits = (val, who) => {
        let h = `<div class="bit-row">`;
        for (let bit = 15; bit >= 0; bit--) {
          const on = (val >> bit) & 1;
          h += `<div class="bit-cell ${on ? "on" : ""}" data-who="${who}" data-bit="${bit}"><span>${on}</span><small>${bit}</small></div>`;
        }
        return h + `</div>`;
      };

      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">A <input id="bitA" class="lab-input" type="number" value="${a}" style="width:92px"></label>
          <label class="lab-label">B <input id="bitB" class="lab-input" type="number" value="${b}" style="width:92px"></label>
          <label class="lab-label">Shift k <input id="bitK" class="lab-input" type="number" min="0" max="15" value="${k}" style="width:65px"></label>
          <button class="btn" id="bitPreset13">Preset 13 &amp; 6</button>
        </div>
        <div style="font-size:12px;color:var(--text-secondary);">Click bits (0..15) to toggle A or B:</div>
        <div style="margin-top:6px;font-family:var(--font-mono);font-size:12px;color:var(--cyan);">A = ${a} (${bin16(ua)})</div>
        ${mkBits(ua, "a")}
        <div style="margin-top:6px;font-family:var(--font-mono);font-size:12px;color:var(--violet);">B = ${b} (${bin16(ub)})</div>
        ${mkBits(ub, "b")}
        <div class="lab-output" style="margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px 14px;">
          <div><b>A &amp; B</b> = ${(ua & ub) >>> 0} <span style="color:var(--text-muted)">(${bin16(ua & ub)})</span></div>
          <div><b>A | B</b> = ${(ua | ub) >>> 0} <span style="color:var(--text-muted)">(${bin16(ua | ub)})</span></div>
          <div><b>A ^ B</b> = ${(ua ^ ub) >>> 0} <span style="color:var(--text-muted)">(${bin16(ua ^ ub)})</span></div>
          <div><b>~A (32-bit)</b> = ${~a}</div>
          <div><b>A &lt;&lt; ${k}</b> = ${(ua << k) >>> 0}</div>
          <div><b>A &gt;&gt; ${k}</b> = ${ua >>> k}</div>
          <div><b>LSB (A &amp; -A)</b> = ${lsb}</div>
          <div><b>Clear LSB (A &amp; (A-1))</b> = ${clr >>> 0}</div>
          <div><b>popcount(A)</b> = ${pop} | <b>isPow2</b> = ${pow2}</div>
        </div>
        <div style="margin-top:8px;font-size:12px;color:var(--text-secondary);font-family:var(--font-mono);">
          Submasks of (A &amp; 255 = ${m.toString(2)}): ${submasks.length ? submasks.map((s) => s.toString(2).padStart(4, "0")).join(", ") : "0"}
        </div>
      `;
      el.querySelector("#bitA").onchange = (e) => { a = parseInt(e.target.value || "0", 10); render(); };
      el.querySelector("#bitB").onchange = (e) => { b = parseInt(e.target.value || "0", 10); render(); };
      el.querySelector("#bitK").onchange = (e) => { k = Math.max(0, Math.min(15, parseInt(e.target.value || "0", 10))); render(); };
      el.querySelector("#bitPreset13").onclick = () => { a = 13; b = 6; k = 2; render(); };
      el.querySelectorAll(".bit-cell").forEach((c) => {
        c.onclick = () => {
          const bit = Number(c.dataset.bit);
          if (c.dataset.who === "a") a ^= (1 << bit);
          else b ^= (1 << bit);
          render();
        };
      });
    };
    render();
  }

  // 2. BITMASK DP LAB (4-node TSP + Subset Explorer)
  function mountBitmaskDpLab(el) {
    const n = 4;
    const w = [
      [0, 10, 15, 20],
      [10, 0, 35, 25],
      [15, 35, 0, 30],
      [20, 25, 30, 0],
    ];
    let selectedMask = 5; // 0101 -> {0, 2}
    const render = () => {
      const INF = 1e9;
      const dp = Array.from({ length: 1 << n }, () => Array(n).fill(INF));
      dp[1][0] = 0;
      for (let mask = 1; mask < (1 << n); mask++) {
        for (let u = 0; u < n; u++) {
          if (!(mask & (1 << u)) || dp[mask][u] >= INF) continue;
          for (let v = 0; v < n; v++) {
            if (mask & (1 << v)) continue;
            const nm = mask | (1 << v);
            dp[nm][v] = Math.min(dp[nm][v], dp[mask][u] + w[u][v]);
          }
        }
      }
      let bestTour = INF;
      for (let u = 1; u < n; u++) bestTour = Math.min(bestTour, dp[(1 << n) - 1][u] + w[u][0]);

      const setEls = [];
      for (let i = 0; i < n; i++) if (selectedMask & (1 << i)) setEls.push(i);
      const rowCells = [];
      for (let m = 1; m < (1 << n); m++) {
        if (!(m & 1)) continue;
        const bin = m.toString(2).padStart(n, "0");
        const best = Math.min(...dp[m]);
        rowCells.push(`<button class="arr-cell ${m === selectedMask ? 'hi-cyan' : ''}" data-mask="${m}" style="cursor:pointer;">${bin}<br><small>${best >= INF ? '∞' : best}</small></button>`);
      }

      const trans = [];
      for (let u = 0; u < n; u++) {
        if (!(selectedMask & (1 << u)) || dp[selectedMask][u] >= INF) continue;
        for (let v = 0; v < n; v++) {
          if (selectedMask & (1 << v)) continue;
          const nm = selectedMask | (1 << v);
          trans.push(`dp[${selectedMask.toString(2).padStart(n,'0')}][${u}] (${dp[selectedMask][u]}) + w(${u},${v})=${w[u][v]} → dp[${nm.toString(2).padStart(n,'0')}][${v}] = ${dp[nm][v]}`);
        }
      }

      el.innerHTML = `
        <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">
          4-city TSP starting at node <code>0</code>. Best closed tour cost = <b style="color:var(--emerald)">${bestTour}</b>. Click any subset mask (must include bit 0):
        </div>
        <div class="array-strip">${rowCells.join("")}</div>
        <div class="lab-output" style="margin-top:8px;">
          <div>Selected Mask: <b>${selectedMask.toString(2).padStart(n,'0')}</b> = {${setEls.join(", ")}}</div>
          <div>End costs dp[mask][0..3]: [ ${dp[selectedMask].map((x) => x >= INF ? "∞" : x).join(", ")} ]</div>
          <div style="margin-top:6px;color:var(--cyan);">Transitions from this mask:</div>
          ${trans.length ? trans.map((t) => `<div>• ${esc(t)}</div>`).join("") : `<div>• Full mask reached! Close tour via + w[u][0].</div>`}
        </div>
      `;
      el.querySelectorAll("[data-mask]").forEach((btn) => {
        btn.onclick = () => { selectedMask = Number(btn.dataset.mask); render(); };
      });
    };
    render();
  }

  // 3. SEGMENT TREE LAB
  function mountSegTreeLab(el) {
    let arr = [2, 5, 7, 1, 2, 3, 8, 1];
    let op = "sum";
    let ql = 1, qr = 5;
    let updPos = 2, updVal = 10;

    const combine = (a, b) => op === "sum" ? a + b : op === "min" ? Math.min(a, b) : Math.max(a, b);
    const identity = () => op === "sum" ? 0 : op === "min" ? Infinity : -Infinity;

    const render = () => {
      const n = arr.length;
      const tree = Array(4 * n).fill(0);
      const meta = [];

      function build(idx, l, r, depth) {
        if (l === r) {
          tree[idx] = arr[l];
        } else {
          const mid = (l + r) >> 1;
          build(2 * idx + 1, l, mid, depth + 1);
          build(2 * idx + 2, mid + 1, r, depth + 1);
          tree[idx] = combine(tree[2 * idx + 1], tree[2 * idx + 2]);
        }
        let status = "partial";
        if (r < ql || l > qr) status = "none";
        else if (ql <= l && r <= qr) status = "full";
        meta.push({ idx, l, r, depth, val: tree[idx], status });
      }
      build(0, 0, n - 1, 0);

      function query(idx, l, r) {
        if (r < ql || l > qr) return identity();
        if (ql <= l && r <= qr) return tree[idx];
        const mid = (l + r) >> 1;
        return combine(query(2 * idx + 1, l, mid), query(2 * idx + 2, mid + 1, r));
      }
      const ans = query(0, 0, n - 1);

      // Group meta by depth for crisp visual display
      const maxD = Math.max(...meta.map((m) => m.depth));
      let levelsHtml = "";
      for (let d = 0; d <= maxD; d++) {
        const nodes = meta.filter((m) => m.depth === d).sort((a, b) => a.l - b.l);
        levelsHtml += `<div style="display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">`;
        for (const nd of nodes) {
          const cls = nd.status === "full" ? "hi-emerald" : nd.status === "partial" ? "hi-amber" : "hi-rose";
          levelsHtml += `<div class="arr-cell ${cls}" title="tree[${nd.idx}]"><b>${nd.val}</b><br><small>[${nd.l}..${nd.r}]</small></div>`;
        }
        levelsHtml += `</div>`;
      }

      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">Array <input id="stArr" class="lab-input" value="${arr.join(", ")}" style="width:210px"></label>
          <label class="lab-label">Op
            <select id="stOp" class="lab-select">
              <option value="sum" ${op==='sum'?'selected':''}>Sum</option>
              <option value="min" ${op==='min'?'selected':''}>Min</option>
              <option value="max" ${op==='max'?'selected':''}>Max</option>
            </select>
          </label>
          <label class="lab-label">Query [${ql}, ${qr}]
            <input id="stQl" class="lab-input" type="number" min="0" max="${n-1}" value="${ql}" style="width:55px">
            <input id="stQr" class="lab-input" type="number" min="0" max="${n-1}" value="${qr}" style="width:55px">
          </label>
          <label class="lab-label">Update pos
            <input id="stPos" class="lab-input" type="number" min="0" max="${n-1}" value="${updPos}" style="width:55px">
            to <input id="stVal" class="lab-input" type="number" value="${updVal}" style="width:65px">
            <button class="btn btn-primary" id="stApplyUpd">Update</button>
          </label>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12px;margin-bottom:10px;">
          <span class="badge badge-emerald">Green = Complete Overlap</span>
          <span class="badge badge-amber">Amber = Partial Overlap (recurse)</span>
          <span class="badge badge-slate" style="color:var(--rose);border-color:var(--rose);">Red = No Overlap (identity)</span>
          <span class="badge badge-cyan">${op.toUpperCase()}(${ql}, ${qr}) = ${ans}</span>
        </div>
        <div class="lab-output">${levelsHtml}</div>
      `;
      el.querySelector("#stArr").onchange = (e) => {
        const parsed = e.target.value.split(",").map((x) => parseInt(x.trim(), 10)).filter((x) => !Number.isNaN(x)).slice(0, 12);
        if (parsed.length >= 2) {
          arr = parsed;
          ql = Math.min(ql, arr.length - 1);
          qr = Math.min(qr, arr.length - 1);
          updPos = Math.min(updPos, arr.length - 1);
          render();
        }
      };
      el.querySelector("#stOp").onchange = (e) => { op = e.target.value; render(); };
      el.querySelector("#stQl").onchange = (e) => { ql = Math.max(0, Math.min(arr.length - 1, parseInt(e.target.value || "0", 10))); render(); };
      el.querySelector("#stQr").onchange = (e) => { qr = Math.max(ql, Math.min(arr.length - 1, parseInt(e.target.value || "0", 10))); render(); };
      el.querySelector("#stPos").onchange = (e) => { updPos = Math.max(0, Math.min(arr.length - 1, parseInt(e.target.value || "0", 10))); };
      el.querySelector("#stVal").onchange = (e) => { updVal = parseInt(e.target.value || "0", 10); };
      el.querySelector("#stApplyUpd").onclick = () => { arr[updPos] = updVal; render(); };
    };
    render();
  }

  // 4. FENWICK TREE LAB
  function mountFenwickLab(el) {
    let arr = [3, 2, -1, 6, 5, 4, -3, 3];
    let qIdx = 6, qL = 2, qR = 7;
    let updIdx = 3, updDelta = 4;

    const render = () => {
      const n = arr.length;
      const bit = Array(n + 1).fill(0);
      for (let i = 1; i <= n; i++) {
        for (let idx = i; idx <= n; idx += idx & -idx) bit[idx] += arr[i - 1];
      }
      const querySteps = [];
      let sum = 0;
      for (let i = qIdx; i > 0; i -= i & -i) {
        querySteps.push(i);
        sum += bit[i];
      }
      const updateSteps = [];
      for (let i = updIdx; i <= n; i += i & -i) updateSteps.push(i);

      const pref = (x) => {
        let s = 0;
        for (let i = x; i > 0; i -= i & -i) s += bit[i];
        return s;
      };

      const bitCells = bit.slice(1).map((v, k) => {
        const idx = k + 1;
        const lsb = idx & -idx;
        const lo = idx - lsb + 1;
        const cls = querySteps.includes(idx) ? "hi-cyan" : updateSteps.includes(idx) ? "hi-amber" : "";
        return `<div class="arr-cell ${cls}"><b>BIT[${idx}]=${v}</b><br><small>bin:${idx.toString(2)} | [${lo}..${idx}]</small></div>`;
      }).join("");

      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">Prefix idx <input id="fwQ" class="lab-input" type="number" min="1" max="${n}" value="${qIdx}" style="width:60px"></label>
          <label class="lab-label">Range [${qL}, ${qR}]
            <input id="fwL" class="lab-input" type="number" min="1" max="${n}" value="${qL}" style="width:55px">
            <input id="fwR" class="lab-input" type="number" min="1" max="${n}" value="${qR}" style="width:55px">
          </label>
          <label class="lab-label">Add idx
            <input id="fwU" class="lab-input" type="number" min="1" max="${n}" value="${updIdx}" style="width:55px">
            += <input id="fwD" class="lab-input" type="number" value="${updDelta}" style="width:60px">
            <button class="btn btn-primary" id="fwApply">Update</button>
          </label>
        </div>
        <div class="array-strip">${arr.map((v, i) => `<div class="arr-cell">a[${i+1}]=${v}</div>`).join("")}</div>
        <div class="array-strip">${bitCells}</div>
        <div class="lab-output" style="margin-top:8px;">
          <div><span style="color:var(--cyan);">Query(${qIdx})</span> = <b>${sum}</b> via jump chain (<code>i -= i &amp; -i</code>): <b>${querySteps.join(" → ")}</b></div>
          <div>Range(${qL}, ${qR}) = query(${qR}) - query(${qL - 1}) = ${pref(qR)} - ${pref(qL - 1)} = <b style="color:var(--emerald)">${pref(qR) - pref(qL - 1)}</b></div>
          <div><span style="color:var(--amber);">Update(${updIdx}, +delta)</span> path (<code>i += i &amp; -i</code>): <b>${updateSteps.join(" → ")}</b></div>
        </div>
      `;
      el.querySelector("#fwQ").onchange = (e) => { qIdx = Math.max(1, Math.min(n, parseInt(e.target.value || "1", 10))); render(); };
      el.querySelector("#fwL").onchange = (e) => { qL = Math.max(1, Math.min(n, parseInt(e.target.value || "1", 10))); render(); };
      el.querySelector("#fwR").onchange = (e) => { qR = Math.max(qL, Math.min(n, parseInt(e.target.value || "1", 10))); render(); };
      el.querySelector("#fwU").onchange = (e) => { updIdx = Math.max(1, Math.min(n, parseInt(e.target.value || "1", 10))); render(); };
      el.querySelector("#fwD").onchange = (e) => { updDelta = parseInt(e.target.value || "0", 10); };
      el.querySelector("#fwApply").onclick = () => { arr[updIdx - 1] += updDelta; render(); };
    };
    render();
  }

  // 5. BINARY LIFTING & LCA LAB
  function mountBinaryLiftingLab(el) {
    const MAXB = 4;
    const up = Array.from({ length: 8 }, () => Array(MAXB).fill(0));
    const depth = Array(8).fill(0);
    for (const nd of TREE_7.nodes) {
      up[nd.id][0] = nd.p;
      depth[nd.id] = nd.d;
    }
    for (let j = 1; j < MAXB; j++) {
      for (let u = 1; u <= 7; u++) up[u][j] = up[up[u][j - 1]][j - 1];
    }

    let u = 5, v = 6, k = 2, mode = "lca";
    const render = () => {
      const hi = {};
      let trace = "";
      if (mode === "kth") {
        let cur = u;
        const jumps = [];
        for (let i = 0; i < MAXB; i++) {
          if ((k >> i) & 1) {
            const nxt = up[cur][i];
            jumps.push(`2^${i}=${1<<i}: ${cur} → ${nxt}`);
            hi[cur] = { stroke: "#fbbf24", fill: "#28200d" };
            cur = nxt;
          }
        }
        if (cur > 0) hi[cur] = { stroke: "#34d399", fill: "#0d291f" };
        hi[u] = { stroke: "#38bdf8", fill: "#0c2235" };
        trace = `k=${k} (binary ${k.toString(2)}): ${jumps.join(" | ")} ⇒ Result = ${cur === 0 ? "0 (above root sink)" : cur}`;
      } else {
        let a = u, b = v;
        if (depth[a] < depth[b]) [a, b] = [b, a];
        const diff = depth[a] - depth[b];
        for (let i = 0; i < MAXB; i++) if ((diff >> i) & 1) a = up[a][i];
        let lca = a;
        if (a !== b) {
          for (let i = MAXB - 1; i >= 0; i--) {
            if (up[a][i] !== up[b][i]) { a = up[a][i]; b = up[b][i]; }
          }
          lca = up[a][0];
        }
        hi[u] = { stroke: "#38bdf8", fill: "#0c2235" };
        hi[v] = { stroke: "#a78bfa", fill: "#20173a" };
        hi[lca] = { stroke: "#34d399", fill: "#0d291f" };
        trace = `Step 1: level diff = |${depth[u]}-${depth[v]}|=${diff}. Step 2: max safe jumps with up[a][i] != up[b][i]. Step 3: LCA(${u}, ${v}) = ${lca}.`;
      }

      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">Mode
            <select id="blMode" class="lab-select">
              <option value="lca" ${mode==='lca'?'selected':''}>LCA(u, v)</option>
              <option value="kth" ${mode==='kth'?'selected':''}>K-th Ancestor(u, k)</option>
            </select>
          </label>
          <label class="lab-label">u <input id="blU" class="lab-input" type="number" min="1" max="7" value="${u}" style="width:55px"></label>
          ${mode === "lca"
            ? `<label class="lab-label">v <input id="blV" class="lab-input" type="number" min="1" max="7" value="${v}" style="width:55px"></label>`
            : `<label class="lab-label">k <input id="blK" class="lab-input" type="number" min="0" max="5" value="${k}" style="width:55px"></label>`}
        </div>
        <div class="svg-stage">${renderTreeSvg(TREE_7.nodes, TREE_7.edges, hi, (n) => `${n.id}(d${n.d})`)}</div>
        <div class="lab-output" style="margin-top:8px;">
          <div>${esc(trace)}</div>
          <div style="margin-top:6px;color:var(--text-secondary);">up[u][0..2]: ${[1,2,3,4,5,6,7].map((i)=>`${i}:[${up[i].slice(0,3).join(',')}]`).join("  ")}</div>
        </div>
      `;
      el.querySelector("#blMode").onchange = (e) => { mode = e.target.value; render(); };
      el.querySelector("#blU").onchange = (e) => { u = Math.max(1, Math.min(7, parseInt(e.target.value || "1", 10))); render(); };
      if (el.querySelector("#blV")) el.querySelector("#blV").onchange = (e) => { v = Math.max(1, Math.min(7, parseInt(e.target.value || "1", 10))); render(); };
      if (el.querySelector("#blK")) el.querySelector("#blK").onchange = (e) => { k = Math.max(0, Math.min(5, parseInt(e.target.value || "0", 10))); render(); };
    };
    render();
  }

  // 6. EULER TOUR LAB
  function mountEulerTourLab(el) {
    let variant = "A"; // A: Subtree [in..out], B: Path +W/-W (2N), C: LCA Walk (2N-1)
    let activeNode = 2;

    const render = () => {
      const hi = { [activeNode]: { stroke: "#34d399", fill: "#0d291f" } };
      let stripHtml = "", summary = "";

      if (variant === "A") {
        const tin = {}, tout = {}, flat = [];
        let timer = 0;
        function dfsA(u) {
          tin[u] = timer;
          flat.push({ idx: timer, u, val: TREE_7.nodes[u - 1].val });
          timer++;
          for (const v of TREE_7.adj[u]) dfsA(v);
          tout[u] = timer - 1;
        }
        dfsA(1);
        const L = tin[activeNode], R = tout[activeNode];
        let subSum = 0;
        stripHtml = flat.map((f) => {
          const inSub = f.idx >= L && f.idx <= R;
          if (inSub) subSum += f.val;
          return `<div class="arr-cell ${inSub ? 'hi-emerald' : ''}"><b>node ${f.u}</b><br><small>idx:${f.idx} val:${f.val}</small></div>`;
        }).join("");
        summary = `Subtree Tour (size N=${flat.length}): Node ${activeNode} subtree spans contiguous range [${L}..${R}], sum = ${subSum}.`;
      } else if (variant === "B") {
        const tin = {}, tout = {}, seq = [];
        let timer = 1;
        function dfsB(u) {
          const w = TREE_7.nodes[u - 1].val;
          tin[u] = timer;
          seq.push({ idx: timer++, label: `+${u}`, delta: w, u });
          for (const v of TREE_7.adj[u]) dfsB(v);
          tout[u] = timer;
          seq.push({ idx: timer++, label: `-${u}`, delta: -w, u });
        }
        dfsB(1);
        const prefSum = seq.filter((s) => s.idx <= tin[activeNode]).reduce((a, b) => a + b.delta, 0);
        stripHtml = seq.map((s) => {
          const cls = s.idx <= tin[activeNode] ? (s.u === activeNode ? "hi-emerald" : "hi-cyan") : "";
          return `<div class="arr-cell ${cls}"><b>${s.label}</b><br><small>t=${s.idx} (${s.delta > 0 ? '+' : ''}${s.delta})</small></div>`;
        }).join("");
        summary = `Path Tour (size 2N=${seq.length}): Prefix [1..in[${activeNode}]=${tin[activeNode]}] cancels closed subtrees and sums root→${activeNode} path = ${prefSum}.`;
      } else {
        const tour = [], first = {};
        function dfsC(u, d) {
          if (first[u] === undefined) first[u] = tour.length;
          tour.push({ idx: tour.length, u, d });
          for (const v of TREE_7.adj[u]) {
            dfsC(v, d + 1);
            tour.push({ idx: tour.length, u, d });
          }
        }
        dfsC(1, 0);
        stripHtml = tour.map((t) => `<div class="arr-cell ${t.u === activeNode ? 'hi-emerald' : ''}"><b>${t.u}</b><br><small>d=${t.d}</small></div>`).join("");
        summary = `LCA Walk (size 2N-1=${tour.length}): Min depth between first[u] and first[v] yields LCA(u, v) in O(1) via RMQ.`;
      }

      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">Variant
            <select id="etVar" class="lab-select">
              <option value="A" ${variant==='A'?'selected':''}>Type A: Subtree Tour (N)</option>
              <option value="B" ${variant==='B'?'selected':''}>Type B: Path Tour +W/-W (2N)</option>
              <option value="C" ${variant==='C'?'selected':''}>Type C: LCA Walk (2N-1)</option>
            </select>
          </label>
          <span style="font-size:12.5px;color:var(--text-secondary);">Click any node in the tree to highlight its interval:</span>
        </div>
        <div class="svg-stage">${renderTreeSvg(TREE_7.nodes, TREE_7.edges, hi, (n) => `${n.id}:${n.val}`)}</div>
        <div class="array-strip" style="margin-top:10px;">${stripHtml}</div>
        <div class="lab-output">${esc(summary)}</div>
      `;
      el.querySelector("#etVar").onchange = (e) => { variant = e.target.value; render(); };
      el.querySelectorAll(".svg-node").forEach((g) => {
        g.onclick = () => { activeNode = Number(g.dataset.node); render(); };
      });
    };
    render();
  }

  // 7. TREE DP LAB
  function mountTreeDpLab(el) {
    let mode = "indep";
    const render = () => {
      const sz = {}, dp0 = {}, dp1 = {};
      function dfs(u) {
        sz[u] = 1;
        dp0[u] = 0;
        dp1[u] = TREE_7.nodes[u - 1].val;
        for (const v of TREE_7.adj[u]) {
          dfs(v);
          sz[u] += sz[v];
          dp0[u] += Math.max(dp0[v], dp1[v]);
          dp1[u] += dp0[v];
        }
      }
      dfs(1);

      const match0 = {}, match1 = {};
      function dfsMatch(u) {
        match0[u] = 0;
        for (const v of TREE_7.adj[u]) {
          dfsMatch(v);
          match0[u] += Math.max(match0[v], match1[v]);
        }
        match1[u] = 0;
        for (const v of TREE_7.adj[u]) {
          match1[u] = Math.max(match1[u], match0[u] - Math.max(match0[v], match1[v]) + match0[v] + 1);
        }
      }
      dfsMatch(1);

      const hi = {};
      for (const n of TREE_7.nodes) {
        if (mode === "sub") hi[n.id] = { sub: `sz=${sz[n.id]}` };
        else if (mode === "indep") hi[n.id] = { sub: `(${dp0[n.id]},${dp1[n.id]})` };
        else hi[n.id] = { sub: `(${match0[n.id]},${match1[n.id]})` };
      }

      const info = mode === "sub"
        ? `Subtree sizes sz[u]: root 1 has sz[1] = ${sz[1]}.`
        : mode === "indep"
        ? `Max Weight Independent Set (node values): max(dp0[1]=${dp0[1]}, dp1[1]=${dp1[1]}) = ${Math.max(dp0[1], dp1[1])}.`
        : `Max Tree Matching (edges): max(dp0[1]=${match0[1]}, dp1[1]=${match1[1]}) = ${Math.max(match0[1], match1[1])}.`;

      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">Tree DP Mode
            <select id="tdMode" class="lab-select">
              <option value="indep" ${mode==='indep'?'selected':''}>Max Weight Independent Set (dp0, dp1)</option>
              <option value="match" ${mode==='match'?'selected':''}>Tree Matching (dp0, dp1)</option>
              <option value="sub" ${mode==='sub'?'selected':''}>Subtree Size (sz)</option>
            </select>
          </label>
        </div>
        <div class="svg-stage">${renderTreeSvg(TREE_7.nodes, TREE_7.edges, hi, (n) => `${n.id}:${n.val}`)}</div>
        <div class="lab-output" style="margin-top:8px;">${esc(info)}</div>
      `;
      el.querySelector("#tdMode").onchange = (e) => { mode = e.target.value; render(); };
    };
    render();
  }

  // 8. DIGIT DP LAB
  function mountDigitDpLab(el) {
    let bound = "325";
    let rule = "classy";
    const render = () => {
      const s = String(bound).replace(/\D/g, "") || "0";
      const n = s.length;
      const memo = new Map();
      function dp(pos, tight, state, started) {
        if (pos === n) return started ? 1 : 1; // include 0
        const key = `${pos}|${tight}|${state}|${started}`;
        if (memo.has(key)) return memo.get(key);
        const lim = tight ? Number(s[pos]) : 9;
        let res = 0;
        for (let d = 0; d <= lim; d++) {
          const nt = tight && d === lim ? 1 : 0;
          const ns = started || d > 0 ? 1 : 0;
          if (rule === "classy") {
            const nz = state + (d > 0 ? 1 : 0);
            if (nz <= 3) res += dp(pos + 1, nt, nz, ns);
          } else {
            if (!started || d !== state) res += dp(pos + 1, nt, d, ns);
          }
        }
        memo.set(key, res);
        return res;
      }
      const total = n <= 6 ? dp(0, 1, rule === "classy" ? 0 : -1, 0) : "Enter ≤ 6 digits";
      const prefixRows = s.split("").map((ch, idx) =>
        `<div class="arr-cell hi-cyan"><b>pos ${idx}</b><br><small>digit≤${ch} (tight)</small></div>`
      ).join("");

      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">Upper Bound R <input id="ddR" class="lab-input" value="${s}" style="width:110px"></label>
          <label class="lab-label">Constraint
            <select id="ddRule" class="lab-select">
              <option value="classy" ${rule==='classy'?'selected':''}>Classy (≤ 3 non-zero digits)</option>
              <option value="noadj" ${rule==='noadj'?'selected':''}>Counting Numbers (no equal adjacent)</option>
            </select>
          </label>
        </div>
        <div class="array-strip">${prefixRows}</div>
        <div class="lab-output">
          <div>Valid integers in <b>[0, ${s}]</b> = <b style="color:var(--emerald)">${total}</b></div>
          <div style="color:var(--text-secondary);margin-top:4px;">Range [L, R] uses <code>solve(R) - solve(L - 1)</code>. Memo states visited: ${memo.size}.</div>
        </div>
      `;
      el.querySelector("#ddR").onchange = (e) => { bound = e.target.value.slice(0, 6); render(); };
      el.querySelector("#ddRule").onchange = (e) => { rule = e.target.value; render(); };
    };
    render();
  }

  // 9. MATHS LAB (BinPow, nCr, Harmonic Blocks)
  function mountMathsLab(el) {
    let tab = "binpow";
    let a = 3, b = 13, mod = 1000000007, nCrN = 10, nCrR = 3, harmN = 20;

    const modPowSteps = (base, exp, m) => {
      let res = 1n, cur = BigInt(base) % BigInt(m), e = BigInt(exp), M = BigInt(m);
      const steps = [];
      while (e > 0n) {
        const bit = (e & 1n) === 1n;
        if (bit) res = (res * cur) % M;
        steps.push(`bit=${bit ? 1 : 0} | res=${res} | base=${cur}`);
        cur = (cur * cur) % M;
        e >>= 1n;
      }
      return { res: res.toString(), steps };
    };

    const render = () => {
      let body = "";
      if (tab === "binpow") {
        const { res, steps } = modPowSteps(a, b, mod);
        body = `
          <div class="lab-controls">
            <label class="lab-label">a <input id="mA" class="lab-input" type="number" value="${a}" style="width:75px"></label>
            <label class="lab-label">b <input id="mB" class="lab-input" type="number" min="0" value="${b}" style="width:75px"></label>
            <label class="lab-label">mod <input id="mM" class="lab-input" type="number" min="2" value="${mod}" style="width:120px"></label>
          </div>
          <div class="lab-output">
            <div><b>${a}^${b} mod ${mod}</b> = <b style="color:var(--emerald)">${res}</b></div>
            ${steps.map((s, i) => `<div>step ${i}: ${esc(s)}</div>`).join("")}
          </div>`;
      } else if (tab === "ncr") {
        const N = Math.max(0, Math.min(1000, nCrN));
        const R = Math.max(0, Math.min(N, nCrR));
        const P = 1000000007n;
        const fact = Array(N + 1).fill(1n);
        for (let i = 1; i <= N; i++) fact[i] = (fact[i - 1] * BigInt(i)) % P;
        const inv = (x) => BigInt(modPowSteps(Number(x), Number(P - 2n), Number(P)).res);
        const ans = (fact[N] * inv(fact[R]) % P) * inv(fact[N - R]) % P;
        body = `
          <div class="lab-controls">
            <label class="lab-label">n <input id="ncrN" class="lab-input" type="number" min="0" max="1000" value="${N}" style="width:75px"></label>
            <label class="lab-label">r <input id="ncrR" class="lab-input" type="number" min="0" max="${N}" value="${R}" style="width:75px"></label>
          </div>
          <div class="lab-output">
            <div>C(${N}, ${R}) mod 10^9+7 = <b style="color:var(--emerald)">${ans}</b></div>
            <div>Stars &amp; Bars (x1+..+xr = n, xi≥0): C(n+r-1, r-1)</div>
          </div>`;
      } else {
        const N = Math.max(1, Math.min(10000, harmN));
        const blocks = [];
        for (let l = 1; l <= N; ) {
          const q = Math.floor(N / l);
          const r = Math.floor(N / q);
          blocks.push({ l, r, q });
          l = r + 1;
        }
        body = `
          <div class="lab-controls">
            <label class="lab-label">n <input id="hN" class="lab-input" type="number" min="1" max="10000" value="${N}" style="width:90px"></label>
          </div>
          <div class="lab-output">
            <div>Distinct ⌊${N}/i⌋ blocks (${blocks.length} ≤ 2√n):</div>
            <div class="array-strip">${blocks.slice(0, 24).map((bl) => `<div class="arr-cell"><b>q=${bl.q}</b><br><small>[${bl.l}..${bl.r}]</small></div>`).join("")}</div>
          </div>`;
      }

      el.innerHTML = `
        <div class="lab-controls">
          <button class="filter-chip ${tab==='binpow'?'active':''}" data-tab="binpow">Binary Exponentiation</button>
          <button class="filter-chip ${tab==='ncr'?'active':''}" data-tab="ncr">nCr mod 1e9+7</button>
          <button class="filter-chip ${tab==='harm'?'active':''}" data-tab="harm">⌊n/i⌋ Division Blocks</button>
        </div>
        ${body}
      `;
      el.querySelectorAll("[data-tab]").forEach((btn) => { btn.onclick = () => { tab = btn.dataset.tab; render(); }; });
      if (el.querySelector("#mA")) el.querySelector("#mA").onchange = (e) => { a = parseInt(e.target.value || "0", 10); render(); };
      if (el.querySelector("#mB")) el.querySelector("#mB").onchange = (e) => { b = Math.max(0, parseInt(e.target.value || "0", 10)); render(); };
      if (el.querySelector("#mM")) el.querySelector("#mM").onchange = (e) => { mod = Math.max(2, parseInt(e.target.value || "1000000007", 10)); render(); };
      if (el.querySelector("#ncrN")) el.querySelector("#ncrN").onchange = (e) => { nCrN = parseInt(e.target.value || "0", 10); render(); };
      if (el.querySelector("#ncrR")) el.querySelector("#ncrR").onchange = (e) => { nCrR = parseInt(e.target.value || "0", 10); render(); };
      if (el.querySelector("#hN")) el.querySelector("#hN").onchange = (e) => { harmN = parseInt(e.target.value || "20", 10); render(); };
    };
    render();
  }

  // 10. NUMBER THEORY LAB (Sieve, ExtGCD, Phi)
  function mountNumberTheoryLab(el) {
    let tab = "sieve";
    let sieveN = 60, egA = 35, egB = 15, phiN = 36;

    const extGcd = (a, b) => {
      if (b === 0) return { g: a, x: 1, y: 0, steps: [`base(${a}, 0) → x=1, y=0`] };
      const sub = extGcd(b, a % b);
      const x = sub.y;
      const y = sub.x - Math.floor(a / b) * sub.y;
      sub.steps.push(`(${a}, ${b}) q=${Math.floor(a / b)} → x=${x}, y=${y}`);
      return { g: sub.g, x, y, steps: sub.steps };
    };

    const render = () => {
      let body = "";
      if (tab === "sieve") {
        const N = Math.max(10, Math.min(120, sieveN));
        const isPrime = Array(N + 1).fill(true);
        isPrime[0] = isPrime[1] = false;
        for (let p = 2; p * p <= N; p++) {
          if (isPrime[p]) for (let m = p * p; m <= N; m += p) isPrime[m] = false;
        }
        const cells = [];
        for (let i = 2; i <= N; i++) {
          cells.push(`<div class="arr-cell ${isPrime[i] ? 'hi-emerald' : ''}" style="min-width:34px;padding:4px 5px;">${i}</div>`);
        }
        body = `
          <div class="lab-controls">
            <label class="lab-label">Limit N ≤ 120 <input id="ntN" class="lab-input" type="number" min="10" max="120" value="${N}" style="width:70px"></label>
            <span class="badge badge-emerald">${isPrime.filter(Boolean).length} primes up to ${N}</span>
          </div>
          <div class="array-strip">${cells.join("")}</div>`;
      } else if (tab === "extgcd") {
        const res = extGcd(Math.abs(egA), Math.abs(egB));
        const invMsg = res.g === 1 ? `Inverse of ${egA} mod ${egB} = ${((res.x % egB) + egB) % egB}` : `No modular inverse since gcd = ${res.g} ≠ 1`;
        body = `
          <div class="lab-controls">
            <label class="lab-label">a <input id="egA" class="lab-input" type="number" value="${egA}" style="width:80px"></label>
            <label class="lab-label">b <input id="egB" class="lab-input" type="number" value="${egB}" style="width:80px"></label>
          </div>
          <div class="lab-output">
            <div><b>gcd(${egA}, ${egB}) = ${res.g}</b> | <b>${egA}*(${res.x}) + ${egB}*(${res.y}) = ${res.g}</b></div>
            <div style="color:var(--cyan);margin:4px 0;">${invMsg}</div>
            ${res.steps.map((s) => `<div>• ${esc(s)}</div>`).join("")}
          </div>`;
      } else {
        let n = Math.max(1, phiN), orig = n, ans = n;
        const factors = [];
        for (let p = 2; p * p <= n; p++) {
          if (n % p === 0) {
            let cnt = 0;
            while (n % p === 0) { n /= p; cnt++; }
            ans -= Math.floor(ans / p);
            factors.push(`${p}${cnt > 1 ? `^${cnt}` : ""}`);
          }
        }
        if (n > 1) { ans -= Math.floor(ans / n); factors.push(`${n}`); }
        body = `
          <div class="lab-controls">
            <label class="lab-label">n <input id="phiN" class="lab-input" type="number" min="1" max="1000000000" value="${orig}" style="width:110px"></label>
          </div>
          <div class="lab-output">
            <div>Prime Factorization of ${orig}: <b>${factors.join(" × ") || "1"}</b></div>
            <div>Euler's Totient <b>φ(${orig}) = ${ans}</b></div>
          </div>`;
      }

      el.innerHTML = `
        <div class="lab-controls">
          <button class="filter-chip ${tab==='sieve'?'active':''}" data-tab="sieve">Sieve of Eratosthenes</button>
          <button class="filter-chip ${tab==='extgcd'?'active':''}" data-tab="extgcd">Extended GCD</button>
          <button class="filter-chip ${tab==='phi'?'active':''}" data-tab="phi">Euler φ(n) &amp; Factors</button>
        </div>
        ${body}
      `;
      el.querySelectorAll("[data-tab]").forEach((btn) => { btn.onclick = () => { tab = btn.dataset.tab; render(); }; });
      if (el.querySelector("#ntN")) el.querySelector("#ntN").onchange = (e) => { sieveN = parseInt(e.target.value || "60", 10); render(); };
      if (el.querySelector("#egA")) el.querySelector("#egA").onchange = (e) => { egA = parseInt(e.target.value || "35", 10); render(); };
      if (el.querySelector("#egB")) el.querySelector("#egB").onchange = (e) => { egB = parseInt(e.target.value || "15", 10); render(); };
      if (el.querySelector("#phiN")) el.querySelector("#phiN").onchange = (e) => { phiN = parseInt(e.target.value || "36", 10); render(); };
    };
    render();
  }

  // 11. GREEDY & 12. CONSTRUCTIVE & 13. CSES GRAPHS LABS
  function mountGreedyLab(el) {
    const intervals = [
      { id: "A", l: 1, r: 8 },
      { id: "B", l: 2, r: 4 },
      { id: "C", l: 4, r: 6 },
      { id: "D", l: 5, r: 9 },
      { id: "E", l: 6, r: 8 },
    ];
    const pick = (list) => {
      const res = [];
      let end = -1;
      for (const it of list) {
        if (it.l >= end) { res.push(it); end = it.r; }
      }
      return res;
    };
    const byEnd = pick([...intervals].sort((a, b) => a.r - b.r));
    const byStart = pick([...intervals].sort((a, b) => a.l - b.l));
    const byLen = pick([...intervals].sort((a, b) => (a.r - a.l) - (b.r - b.l)));

    el.innerHTML = `
      <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">
        Interval Scheduling comparison on intervals ${intervals.map(x=>`${x.id}[${x.l},${x.r}]`).join(", ")}:
      </div>
      <div class="lab-output">
        <div><span class="badge badge-emerald">Optimal — Sort by End Time</span> → ${byEnd.map(x=>`${x.id}[${x.l},${x.r}]`).join(", ")} (count = <b>${byEnd.length}</b>)</div>
        <div style="margin-top:6px;"><span class="badge badge-amber">Fails — Sort by Start Time</span> → ${byStart.map(x=>`${x.id}[${x.l},${x.r}]`).join(", ")} (count = ${byStart.length})</div>
        <div style="margin-top:6px;"><span class="badge badge-slate">Shortest Duration</span> → ${byLen.map(x=>`${x.id}[${x.l},${x.r}]`).join(", ")} (count = ${byLen.length})</div>
      </div>`;
  }

  function mountConstructiveLab(el) {
    let n = 4, m = 5;
    const render = () => {
      const N = Math.max(1, Math.min(8, n));
      const M = Math.max(1, Math.min(10, m));
      let rows = "";
      for (let r = 0; r < N; r++) {
        rows += `<div style="display:flex;gap:4px;margin-bottom:4px;">`;
        for (let c = 0; c < M; c++) {
          const val = (r + c) % 2;
          rows += `<div class="arr-cell ${val ? 'hi-cyan' : ''}" style="min-width:30px;padding:4px;">${val}</div>`;
        }
        rows += `</div>`;
      }
      el.innerHTML = `
        <div class="lab-controls">
          <label class="lab-label">Rows N <input id="cN" class="lab-input" type="number" min="1" max="8" value="${N}" style="width:55px"></label>
          <label class="lab-label">Cols M <input id="cM" class="lab-input" type="number" min="1" max="10" value="${M}" style="width:55px"></label>
          <span class="badge badge-cyan">Parity Invariant: (r + c) mod 2</span>
        </div>
        <div class="lab-output">${rows}</div>`;
      el.querySelector("#cN").onchange = (e) => { n = parseInt(e.target.value || "4", 10); render(); };
      el.querySelector("#cM").onchange = (e) => { m = parseInt(e.target.value || "5", 10); render(); };
    };
    render();
  }

  function mountGraphsLab(el) {
    let algo = "dijkstra";
    const edges = [
      [1, 2, 4], [1, 3, 2], [2, 4, 5], [3, 2, 1], [3, 5, 8], [4, 5, 2], [4, 6, 6], [5, 6, 3]
    ];
    let dsuU = 1, dsuV = 2;
    let par = [0, 1, 2, 3, 4, 5, 6], sz = [0, 1, 1, 1, 1, 1, 1];
    const find = (x) => par[x] === x ? x : (par[x] = find(par[x]));

    const render = () => {
      if (algo === "dijkstra") {
        const dist = Array(7).fill(Infinity);
        dist[1] = 0;
        const vis = Array(7).fill(false);
        const steps = [];
        for (let iter = 0; iter < 6; iter++) {
          let u = -1;
          for (let i = 1; i <= 6; i++) if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;
          if (u === -1 || dist[u] === Infinity) break;
          vis[u] = true;
          steps.push(`Pop node ${u} (dist=${dist[u]})`);
          for (const [a, b, w] of edges) {
            if (a === u && dist[u] + w < dist[b]) dist[b] = dist[u] + w;
          }
        }
        el.innerHTML = `
          <div class="lab-controls">
            <button class="filter-chip active" data-algo="dijkstra">Dijkstra (Shortest Path)</button>
            <button class="filter-chip" data-algo="dsu">DSU (Road Construction)</button>
          </div>
          <div class="lab-output">
            <div>Directed weighted graph edges: ${edges.map(([a,b,w])=>`${a}→${b}(${w})`).join(", ")}</div>
            <div class="array-strip" style="margin-top:8px;">${dist.slice(1).map((d,i)=>`<div class="arr-cell hi-emerald">node ${i+1}<br><b>dist=${d}</b></div>`).join("")}</div>
            <div>${steps.map((s)=>`• ${s}`).join("<br>")}</div>
          </div>`;
      } else {
        let comps = 0, maxSz = 0;
        for (let i = 1; i <= 6; i++) if (find(i) === i) { comps++; maxSz = Math.max(maxSz, sz[i]); }
        el.innerHTML = `
          <div class="lab-controls">
            <button class="filter-chip" data-algo="dijkstra">Dijkstra (Shortest Path)</button>
            <button class="filter-chip active" data-algo="dsu">DSU (Road Construction)</button>
            <label class="lab-label">unite(u, v)
              <input id="dsuU" class="lab-input" type="number" min="1" max="6" value="${dsuU}" style="width:50px">
              <input id="dsuV" class="lab-input" type="number" min="1" max="6" value="${dsuV}" style="width:50px">
              <button class="btn btn-primary" id="dsuJoin">Union</button>
              <button class="btn" id="dsuReset">Reset</button>
            </label>
          </div>
          <div class="lab-output">
            <div>Components: <b style="color:var(--cyan)">${comps}</b> | Max Component Size: <b style="color:var(--emerald)">${maxSz}</b></div>
            <div class="array-strip" style="margin-top:8px;">${[1,2,3,4,5,6].map((i)=>`<div class="arr-cell hi-cyan">node ${i}<br><small>rep:${find(i)} sz:${sz[find(i)]}</small></div>`).join("")}</div>
          </div>`;
        el.querySelector("#dsuU").onchange = (e) => { dsuU = Math.max(1, Math.min(6, parseInt(e.target.value || "1", 10))); };
        el.querySelector("#dsuV").onchange = (e) => { dsuV = Math.max(1, Math.min(6, parseInt(e.target.value || "2", 10))); };
        el.querySelector("#dsuJoin").onclick = () => {
          let a = find(dsuU), b = find(dsuV);
          if (a !== b) { if (sz[a] < sz[b]) [a, b] = [b, a]; par[b] = a; sz[a] += sz[b]; }
          render();
        };
        el.querySelector("#dsuReset").onclick = () => {
          par = [0, 1, 2, 3, 4, 5, 6]; sz = [0, 1, 1, 1, 1, 1, 1]; render();
        };
      }
      el.querySelectorAll("[data-algo]").forEach((b) => { b.onclick = () => { algo = b.dataset.algo; render(); }; });
    };
    render();
  }

  const MOUNTERS = {
    "Bit Manipulation": mountBitLab,
    "Bitmask DP": mountBitmaskDpLab,
    "Segment Tree": mountSegTreeLab,
    "Fenwick Tree": mountFenwickLab,
    "Binary Lifting and LCA": mountBinaryLiftingLab,
    "Euler Tour": mountEulerTourLab,
    "DP on Trees and DAGs": mountTreeDpLab,
    "Digit DP": mountDigitDpLab,
    "Maths": mountMathsLab,
    "number_theory": mountNumberTheoryLab,
    "Greedy Algorithms": mountGreedyLab,
    "Constructive Algorithms": mountConstructiveLab,
    "cses/graphs": mountGraphsLab,
  };

  return {
    mount(folder, container) {
      const fn = MOUNTERS[folder];
      if (!fn) { container.style.display = "none"; return; }
      fn(container);
    }
  };
})();
