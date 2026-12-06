// Lightweight offline C++ syntax highlighter (zero external CDN dependency)
window.highlightCpp = function highlightCpp(code) {
  const esc = (s) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const keywords = new Set([
    "if","else","for","while","do","switch","case","break","continue","return",
    "struct","class","public","private","const","static","using","namespace",
    "sizeof","true","false","auto","template","typename","inline","nullptr","new","delete"
  ]);
  const types = new Set([
    "int","long","double","float","char","bool","void","string","vector","array",
    "pair","tuple","map","set","unordered_map","unordered_set","queue","priority_queue",
    "deque","stack","bitset","ll","ull","uint64_t","int64_t","size_t"
  ]);

  const lines = code.split("\n");
  return lines.map((line) => {
    const trimmed = line.trimStart();
    if (trimmed.startsWith("#")) {
      return `<span class="tok-pp">${esc(line)}</span>`;
    }
    let out = "";
    let i = 0;
    const n = line.length;
    while (i < n) {
      // Line comment
      if (line[i] === "/" && line[i + 1] === "/") {
        out += `<span class="tok-com">${esc(line.slice(i))}</span>`;
        break;
      }
      // String / char literal
      if (line[i] === '"' || line[i] === "'") {
        const q = line[i];
        let j = i + 1;
        while (j < n) {
          if (line[j] === "\\") { j += 2; continue; }
          if (line[j] === q) { j++; break; }
          j++;
        }
        out += `<span class="tok-str">${esc(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // Number
      if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
        let j = i;
        while (j < n && /[0-9a-fA-FxXuUlLeE.]/.test(line[j])) j++;
        out += `<span class="tok-num">${esc(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // Identifier
      if (/[A-Za-z_]/.test(line[i])) {
        let j = i;
        while (j < n && /[A-Za-z0-9_]/.test(line[j])) j++;
        const word = line.slice(i, j);
        if (keywords.has(word)) {
          out += `<span class="tok-kw">${esc(word)}</span>`;
        } else if (types.has(word)) {
          out += `<span class="tok-type">${esc(word)}</span>`;
        } else if (line[j] === "(") {
          out += `<span class="tok-fn">${esc(word)}</span>`;
        } else {
          out += esc(word);
        }
        i = j;
        continue;
      }
      out += esc(line[i]);
      i++;
    }
    return out;
  }).join("\n");
};
