// Marginalia: the Logic Lab. An Argument note's premises and conclusion set beside formulas, a symbol dictionary and a verdict:
// valid or not, with a counterexample, and which premises the conclusion needs. One of the app's scripts, loaded in order by
// index.html (see CLAUDE.md). Nothing here calls out: every check runs on the phone.

/* ---------- reading a formula ----------
   Sentence letters are capitals (P, Q, H2); a capital followed by brackets is a predicate, F(x), R(x, y); lowercase letters are
   names or, under a quantifier, variables. Connectives ¬ ∧ ∨ ⊕ → ↔, the quantifiers ∀x and ∃x, = and ≠, ⊥ and ⊤, and □ ◇ (read,
   kept, never checked). ASCII, words and LaTeX commands are typing shortcuts for the same symbols. Binding, tightest first: ¬ ∀ ∃
   □ ◇; ∧; ∨ and ⊕; →, grouping right; ↔. */
const LG_LATEX = [["\\forall", "∀"], ["\\exists", "∃"], ["\\lnot", "¬"], ["\\neg", "¬"], ["\\land", "∧"], ["\\wedge", "∧"], ["\\lor", "∨"], ["\\vee", "∨"],
  ["\\leftrightarrow", "↔"], ["\\Leftrightarrow", "↔"], ["\\iff", "↔"], ["\\equiv", "↔"], ["\\rightarrow", "→"], ["\\Rightarrow", "→"], ["\\implies", "→"], ["\\supset", "→"], ["\\to", "→"],
  ["\\oplus", "⊕"], ["\\bot", "⊥"], ["\\top", "⊤"], ["\\Box", "□"], ["\\Diamond", "◇"], ["\\neq", "≠"], ["\\ne", "≠"], ["\\therefore", ""], ["\\,", " "], ["\\;", " "], ["\\quad", " "]];
const LG_OPS = [["<->", "↔"], ["<=>", "↔"], ["->", "→"], ["=>", "→"], ["!=", "≠"], ["~=", "≠"], ["↔", "↔"], ["≡", "↔"], ["→", "→"], ["⊃", "→"], ["∧", "∧"], ["&", "∧"], ["^", "∧"], ["·", "∧"],
  ["∨", "∨"], ["|", "∨"], ["⊕", "⊕"], ["¬", "¬"], ["~", "¬"], ["!", "¬"], ["-", "¬"], ["∀", "∀"], ["∃", "∃"], ["□", "□"], ["◇", "◇"], ["◊", "◇"], ["⊥", "⊥"], ["⊤", "⊤"],
  ["≠", "≠"], ["=", "="], ["(", "("], [")", ")"], ["[", "("], ["]", ")"], [",", ","]];
const LG_WORDS = { not: "¬", and: "∧", or: "∨", xor: "⊕", implies: "→", iff: "↔", forall: "∀", exists: "∃" };
const LG_PREC = { "↔": 1, "→": 2, "∨": 3, "⊕": 3, "∧": 4 };
function lgLex(src) {
  let s = String(src || "");
  for (const [k, v] of LG_LATEX) s = s.split(k).join(v);
  s = s.replace(/^\s*[∴∵]/, "").replace(/[{}]/g, " ");
  const out = []; let i = 0;
  while (i < s.length) {
    if (/\s/.test(s[i])) { i++; continue; }
    const op = LG_OPS.find(([k]) => s.startsWith(k, i));
    if (op) { out.push({ op: op[1] }); i += op[0].length; continue; }
    const w = s.slice(i).match(/^\p{L}+/u);
    if (!w) throw new Error(`“${s[i]}” isn't a symbol the Lab reads. Use the keys below the field.`);
    const lw = w[0].toLowerCase();
    if (LG_WORDS[lw] && w[0].length > 1) { out.push({ op: LG_WORDS[lw] }); i += w[0].length; continue; }
    if (w[0].length > 1) throw new Error(`“${w[0]}” is more than one letter. Give each sentence, predicate or name one letter (P, M(x), p) and say what it means in the dictionary.`);
    const sub = s.slice(i + 1).match(/^[0-9′']*/)[0], name = w[0] + sub;
    out.push(/\p{Lu}/u.test(w[0]) ? { U: name } : { L: name }); i += 1 + sub.length;
  }
  return out;
}
function lgParse(src) {
  const toks = lgLex(src); let k = 0;
  if (!toks.length) throw new Error("Empty.");
  const peek = () => toks[k] && toks[k].op, take = () => toks[k++];
  const need = (op, msg) => { if (peek() !== op) throw new Error(msg); take(); };
  const term = () => { const t = take(); if (!t || !t.L) throw new Error("A predicate's brackets hold lowercase names or variables, apart by commas: R(x, y)."); return t.L; };
  const unary = () => {
    const t = take();
    if (!t) throw new Error("It ends too soon: a sentence, a predicate or a bracket is missing.");
    if (t.op === "¬" || t.op === "□" || t.op === "◇") return { op: t.op, a: unary() };
    if (t.op === "∀" || t.op === "∃") { const v = take(); if (!v || !v.L) throw new Error(`${t.op} needs a lowercase variable after it: ${t.op}x.`); return { q: t.op, x: v.L, a: unary() }; }
    if (t.op === "⊥" || t.op === "⊤") return { c: t.op === "⊤" };
    if (t.op === "(") { const e = iff(); need(")", "A bracket is opened and never closed."); return e; }
    if (t.U) {
      if (peek() !== "(") return { v: t.U };
      take(); const args = [term()]; while (peek() === ",") { take(); args.push(term()); }
      need(")", `${t.U}( is never closed.`); return { p: t.U, args };
    }
    if (t.L) {
      const o = peek();
      if (o === "=" || o === "≠") { take(); const b = take(); if (!b || !b.L) throw new Error(`${o} needs a name or variable on its right.`); return o === "=" ? { eq: [t.L, b.L] } : { op: "¬", a: { eq: [t.L, b.L] } }; }
      throw new Error(`“${t.L}” is a name or a variable. A sentence needs a capital: a letter (P) or a predicate (M(${t.L})).`);
    }
    throw new Error(t.op === ")" ? "A closing bracket has no opening one." : `${t.op} needs a sentence on its left.`);
  };
  const and = () => { let a = unary(); while (peek() === "∧") { take(); a = { op: "∧", a, b: unary() }; } return a; };
  const or = () => { let a = and(); while (peek() === "∨" || peek() === "⊕") { const op = take().op; a = { op, a, b: and() }; } return a; };
  const imp = () => { const a = or(); if (peek() === "→") { take(); return { op: "→", a, b: imp() }; } return a; };
  const iff = () => { let a = imp(); while (peek() === "↔") { take(); a = { op: "↔", a, b: imp() }; } return a; };
  const e = iff();
  if (k < toks.length) { const t = toks[k]; throw new Error(t.op === ")" ? "A closing bracket has no opening one." : `Something is missing before ${t.op || t.U || t.L}: a connective between two sentences?`); }
  return e;
}
// A formula written out with the app's symbols and only the brackets it needs.
function lgShow(n, outer = 0) {
  if (n.v) return n.v;
  if (n.c !== undefined) return n.c ? "⊤" : "⊥";
  if (n.p) return `${n.p}(${n.args.join(", ")})`;
  if (n.eq) return `${n.eq[0]} = ${n.eq[1]}`;
  if (n.op === "¬" && n.a.eq) return `${n.a.eq[0]} ≠ ${n.a.eq[1]}`;
  const atomic = (a) => !!(a.v || a.p || a.eq || a.c !== undefined), unary = (a) => !!(a.q || (a.op && !LG_PREC[a.op]));
  if (n.q) return n.q + n.x + (atomic(n.a) ? " " + lgShow(n.a, 9) : unary(n.a) ? lgShow(n.a, 9) : `(${lgShow(n.a)})`);
  if (!LG_PREC[n.op]) return n.op + (n.a.eq ? `(${lgShow(n.a)})` : atomic(n.a) || unary(n.a) ? lgShow(n.a, 9) : `(${lgShow(n.a)})`);
  const p = LG_PREC[n.op], s = `${lgShow(n.a, n.op === "→" ? p + 0.5 : p)} ${n.op} ${lgShow(n.b, n.op === "→" ? p : p + 0.5)}`;
  return p < outer ? `(${s})` : s;
}
// The variables of `bound` that occur free in n (a name is a lowercase letter no quantifier binds).
function lgFree(n, inner) {
  const out = new Set(), walk = (m, b) => {
    if (m.p) m.args.forEach((x) => { if (!b.includes(x)) out.add(x); });
    else if (m.eq) m.eq.forEach((x) => { if (!b.includes(x)) out.add(x); });
    else if (m.q) walk(m.a, [...b, m.x]);
    else if (m.a) { walk(m.a, b); if (m.b) walk(m.b, b); }
  };
  walk(n, inner);
  return [...out];
}
// What a set of formulas uses: sentence letters, predicates with their number of places, names, and whether =, □ or ◇ appear.
function lgSig(nodes) {
  const sig = { letters: new Set(), preds: new Map(), names: new Set(), eq: false, modal: false, quant: false, clash: "", qCount: 0, unnested: true };
  const walk = (n, bound) => {
    if (n.v) { if (sig.preds.has(n.v)) sig.clash = sig.clash || `${n.v} is used both as a sentence letter and as a predicate.`; sig.letters.add(n.v); return; }
    if (n.c !== undefined) return;
    const termAt = (x) => { if (!bound.includes(x)) sig.names.add(x); };
    if (n.p) {
      if (sig.letters.has(n.p)) sig.clash = sig.clash || `${n.p} is used both as a sentence letter and as a predicate.`;
      const had = sig.preds.get(n.p);
      if (had !== undefined && had !== n.args.length) sig.clash = sig.clash || `${n.p} takes ${had} ${had === 1 ? "place" : "places"} in one formula and ${n.args.length} in another.`;
      sig.preds.set(n.p, n.args.length); n.args.forEach(termAt); return;
    }
    if (n.eq) { sig.eq = true; n.eq.forEach(termAt); return; }
    if (n.q) { sig.quant = true; sig.qCount++; if (bound.length && lgFree(n.a, [n.x]).some((x) => bound.includes(x))) sig.unnested = false; walk(n.a, [...bound, n.x]); return; }
    if (n.op === "□" || n.op === "◇") sig.modal = true;
    walk(n.a, bound); if (n.b) walk(n.b, bound);
  };
  nodes.forEach((n) => walk(n, []));
  return sig;
}

/* ---------- checking an argument ----------
   An interpretation (a model) gives each sentence letter a truth value, a domain of things, a thing for each name and, for each
   predicate, the things (or pairs, ...) it is true of. A counterexample is an interpretation that makes every premise true and the
   conclusion false; an argument is valid when there is none. Three cases:
   - letters only: every row of the truth table (exact);
   - one-place predicates, no = and no relations: every set of "kinds" of thing, a kind being which predicates hold of it. Without =,
     two things of one kind can't be told apart, so a model with k predicates has a copy with at most 2^k things that makes the same
     formulas true (Löwenheim 1915; see Boolos, Burgess and Jeffrey, Computability and Logic, ch. 21): checking those is exact;
   - relations or =: every model with a domain of up to a few things, as many as LG_BUDGET allows. Finding a counterexample settles
     it; finding none is evidence and no proof, since first-order validity can't be decided by any such search (Church 1936).
   □ and ◇ are not checked. */
const LG_BUDGET = 300000; // interpretations tried for one question, at most
const LG_MAX_LETTERS = 12;
function lgEval(n, M, env) {
  if (n.v) return M.L[n.v];
  if (n.c !== undefined) return n.c;
  const ref = (x) => (x in env ? env[x] : M.C[x]);
  if (n.p) return M.has(n.p, n.args.map(ref));
  if (n.eq) return ref(n.eq[0]) === ref(n.eq[1]);
  if (n.q) {
    const was = n.x in env ? env[n.x] : undefined, had = n.x in env;
    let out = n.q === "∀";
    for (const d of M.D) { env[n.x] = d; const v = lgEval(n.a, M, env); if (n.q === "∀" ? !v : v) { out = !out; break; } }
    if (had) env[n.x] = was; else delete env[n.x];
    return out;
  }
  const a = lgEval(n.a, M, env);
  if (n.op === "¬") return !a;
  const b = lgEval(n.b, M, env);
  return n.op === "∧" ? a && b : n.op === "∨" ? a || b : n.op === "⊕" ? a !== b : n.op === "→" ? !a || b : a === b;
}
// Every interpretation the method needs, one at a time, smallest first; `see(M)` returns true to stop. Returns how the search went.
function lgModels(sig, see) {
  const letters = [...sig.letters].sort(), names = [...sig.names].sort(), preds = [...sig.preds.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  if (letters.length > LG_MAX_LETTERS) return { mode: "big", why: `This has ${letters.length} sentence letters; the Lab checks up to ${LG_MAX_LETTERS}.` };
  const rows = 2 ** letters.length;
  const lettersAt = (r) => Object.fromEntries(letters.map((v, j) => [v, !((r >> (letters.length - 1 - j)) & 1)])); // the first row is all true, as in textbooks
  // every way of giving each name one of the things in D
  const namings = function* (D) {
    const idx = names.map(() => 0);
    while (true) {
      yield Object.fromEntries(names.map((x, j) => [x, D[idx[j]]]));
      let j = names.length - 1; while (j >= 0 && ++idx[j] === D.length) idx[j--] = 0;
      if (j < 0) return;
    }
  };
  if (!preds.length && !sig.quant && !sig.eq) {
    for (let r = 0; r < rows; r++) if (see({ L: lettersAt(r), D: [], C: {}, has: () => false })) return { mode: "table", stopped: true };
    return { mode: "table" };
  }
  const monadic = !sig.eq && preds.every(([, k]) => k === 1);
  if (monadic) {
    const kPred = preds.length, kinds = 2 ** kPred, pIx = Object.fromEntries(preds.map(([p], j) => [p, j]));
    if (kPred > 8) return { mode: "big", why: `This has ${kPred} one-place predicates; the Lab checks up to 8.` };
    // How many kinds a counterexample can need: every kind (Löwenheim), or, when no quantifier's scope has another variable free in
    // it, one kind for each name and one witness for each quantifier (sig.qCount, sig.unnested: see lgSig).
    const need = Math.min(kinds, sig.unnested ? Math.max(1, names.length + sig.qCount) : kinds);
    const has = (p, [d]) => !!((d >> pIx[p]) & 1);
    const binom = (n, r) => { let x = 1; for (let i = 1; i <= r; i++) x = (x * (n - r + i)) / i; return x; };
    let size = 0, cost = 0;
    while (size < need) { const c = binom(kinds, size + 1) * (size + 1) ** names.length * rows; if (cost + c > LG_BUDGET) break; cost += c; size++; }
    if (!size) return { mode: "big", why: "This has too many predicates and names together to check on a phone." };
    // every set of `r` kinds, in order
    for (let r = 1; r <= size; r++) {
      const pick = [...Array(r).keys()];
      while (true) {
        const D = pick.slice();
        for (const C of namings(D)) for (let row = 0; row < rows; row++) if (see({ L: lettersAt(row), D, C, has, preds })) return { mode: "monadic", stopped: true };
        let j = r - 1; while (j >= 0 && pick[j] === kinds - r + j) j--;
        if (j < 0) break;
        pick[j]++; for (let i = j + 1; i < r; i++) pick[i] = pick[i - 1] + 1;
      }
    }
    return size >= need ? { mode: "monadic" } : { mode: "bounded", upTo: size, kinds: true };
  }
  // relations or =: every model up to the largest domain the budget allows
  let tried = 0, upTo = 0;
  for (let n = 1; n <= 6; n++) {
    const D = [...Array(n).keys()], cells = preds.map(([, k]) => n ** k), bits = cells.reduce((a, b) => a + b, 0);
    const count = 2 ** bits * n ** names.length * rows;
    if (bits > 24 || tried + count > LG_BUDGET) break;
    const off = []; cells.reduce((a, c, j) => { off[j] = a; return a + c; }, 0);
    const pIx = Object.fromEntries(preds.map(([p], j) => [p, j]));
    for (let I = 0; I < 2 ** bits; I++) {
      const has = (p, args) => { const j = pIx[p]; let at = 0; for (const a of args) at = at * n + a; return !!(Math.floor(I / 2 ** (off[j] + at)) & 1); };
      for (const C of namings(D)) for (let r = 0; r < rows; r++) if (see({ L: lettersAt(r), D, C, has, preds })) return { mode: "bounded", stopped: true, upTo: n };
    }
    tried += count; upTo = n;
  }
  if (!upTo) return { mode: "big", why: "This has too many relations to search even a domain of one or two things here." };
  return { mode: "bounded", upTo };
}
// Is `concl` true in every interpretation that makes all of `prem` true? (parsed formulas)
function lgValid(prem, concl) {
  const sig = lgSig([...prem, concl]);
  if (sig.clash) return { err: sig.clash };
  if (sig.modal) return { mode: "modal" };
  let cx = null, live = false;
  const run = lgModels(sig, (M) => {
    if (!prem.every((p) => lgEval(p, M, {}))) return false;
    live = true;
    if (lgEval(concl, M, {})) return false;
    cx = { ...M, C: { ...M.C } }; return true;
  });
  if (run.mode === "big") return { mode: "big", why: run.why };
  return { mode: run.mode, ok: !cx, cx, live, upTo: run.upTo, exact: run.mode !== "bounded" || !!cx, sig };
}
// The whole argument: each premise's formula and the conclusion's, as text. Also which premises the conclusion needs.
function lgCheck(premTexts, conclText) {
  const prem = [], errs = [];
  premTexts.forEach((x, j) => { try { prem.push(lgParse(x)); } catch (e) { errs.push(`Premise ${j + 1}: ${e.message}`); } });
  let concl = null; try { concl = lgParse(conclText); } catch (e) { errs.push(`Conclusion: ${e.message}`); }
  if (errs.length) return { err: errs.join(" ") };
  const v = lgValid(prem, concl);
  if (v.err || v.mode === "modal" || v.mode === "big") return { prem, concl, ...v };
  // which premises are needed: only worth asking of a valid argument whose premises can all be true, and only where it is exact
  if (v.ok && v.live && v.exact && prem.length > 1) {
    v.need = prem.map((_, j) => { const w = lgValid(prem.filter((__, i) => i !== j), concl); return w.mode !== "big" && !w.ok ? w.cx : null; });
  }
  return { prem, concl, ...v };
}

/* ---------- an argument's formal version, stored on its Argument note ----------
   n.logic = { f: [formula for each premise, "" where none], c: conclusion's formula, d: [[symbol, meaning], ...],
               s: [indexes of premises you supplied, not stated in the text], at: when it first had every formula } */
const LG_MAX = { rows: 40, chars: 400, dict: 40 };
const validLogic = (v) => v === undefined || (isObj(v) && Array.isArray(v.f) && v.f.length <= LG_MAX.rows && v.f.every((x) => isS(x) && x.length <= LG_MAX.chars)
  && isS(v.c) && v.c.length <= LG_MAX.chars && optArr(v.d, (x) => Array.isArray(x) && x.length === 2 && x.every(isS) && x[0].length <= 20 && x[1].length <= LG_MAX.chars) && (v.d || []).length <= LG_MAX.dict
  && optArr(v.s, (x) => Number.isInteger(x) && x >= 0 && x < LG_MAX.rows) && optNum(v.at));
const lgFull = (n) => !!(n && n.kind === "argument" && n.logic && (n.premises || []).length && n.logic.c.trim() && (n.premises || []).every((_, j) => (n.logic.f[j] || "").trim()));
// When the premises are reworded in Edit note: a formula stays with its premise's words, else with its place when the count is unchanged.
function lgRealign(oldPrem, newPrem, logic) {
  if (!logic) return undefined;
  const used = new Set(), f = [], s = [];
  newPrem.forEach((x, j) => {
    let i = oldPrem.findIndex((y, k) => y === x && !used.has(k));
    if (i < 0 && oldPrem.length === newPrem.length && !used.has(j)) i = j;
    if (i >= 0) used.add(i);
    f.push(i >= 0 ? logic.f[i] || "" : "");
    if (i >= 0 && (logic.s || []).includes(i)) s.push(j);
  });
  const out = { ...logic, f }; if (s.length) out.s = s; else delete out.s;
  return out;
}
// The formal version as lines of Markdown, for the notes export and Copy for Claude.
function logicMd(n) {
  if (!n || n.kind !== "argument" || !n.logic) return [];
  const L = n.logic, out = [];
  if ((L.d || []).length) out.push(`Symbols: ${L.d.filter(([s, m]) => s.trim() && m.trim()).map(([s, m]) => `${s} = ${m}`).join("; ")}`);
  const f = (n.premises || []).map((_, j) => L.f[j] || "");
  if (f.some(Boolean) || L.c) out.push(`Formally: ${f.map((x, j) => `(${j + 1}) ${x || "?"}`).join(", ")} ∴ ${L.c || "?"}`);
  const s = (L.s || []).filter((j) => j < (n.premises || []).length);
  if (s.length) out.push(`Supplied by me, not stated in the text: premise ${s.map((j) => j + 1).join(", ")}`);
  if (lgFull(n)) { const r = lgCheck(f, L.c); if (!r.err && r.mode !== "modal" && r.mode !== "big") out.push(`The Logic Lab's check: ${r.ok ? (r.exact ? "valid" : `no counterexample with up to ${r.upTo} things`) : "not valid"}`); }
  return out;
}
// A one-word verdict for lists: its argument's status in the Lab.
const LG_STATUS_CACHE = new Map();
function lgStatus(n) {
  if (!n || n.kind !== "argument" || !n.logic) return { k: "none", t: "Not set out in symbols" };
  if (!lgFull(n)) return { k: "part", t: "Formulas unfinished" };
  const key = JSON.stringify([n.premises.map((_, j) => n.logic.f[j]), n.logic.c]);
  if (!LG_STATUS_CACHE.has(key)) {
    const r = lgCheck(n.premises.map((_, j) => n.logic.f[j]), n.logic.c);
    LG_STATUS_CACHE.set(key, r.err ? { k: "err", t: "A formula doesn't read" } : r.mode === "modal" ? { k: "modal", t: "Modal: not checked" } : r.mode === "big" ? { k: "big", t: "Too large to check" }
      : !r.ok ? { k: "bad", t: "Not valid" } : !r.exact ? { k: "maybe", t: `No counterexample up to ${r.upTo}` } : { k: "ok", t: "Valid" });
  }
  return LG_STATUS_CACHE.get(key);
}

/* ---------- the Logic Lab's screens ----------
   `logic` lists your Argument notes with their state; `lab` is one of them (S.labId: a note's id, or "ex:<k>" for an example,
   which is never saved). The Lab saves as you type, quietly, without drawing the screen again. */
const LG_EXAMPLES = [
  { n: "Physicalism and pain", from: "An invented example, from the proposal for the Logic Lab",
    passage: "If physicalism is true, every mental state is physical. Pain is a mental state. Therefore, pain is physical.",
    rows: [{ x: "If physicalism is true, every mental state is physical.", f: "H → ∀x(M(x) → F(x))" }, { x: "This pain is a mental state.", f: "M(p)" }, { x: "Physicalism is true.", f: "H", s: true }],
    c: { x: "This pain is physical.", f: "F(p)" }, d: [["H", "Physicalism is true"], ["M", "… is a mental state"], ["F", "… is physical"], ["p", "a particular pain"]] },
  { n: "Socrates is mortal", from: "The traditional textbook syllogism, in no text of Plato's or Aristotle's",
    passage: "All men are mortal. Socrates is a man. Therefore Socrates is mortal.",
    rows: [{ x: "All men are mortal.", f: "∀x(H(x) → M(x))" }, { x: "Socrates is a man.", f: "H(s)" }],
    c: { x: "Socrates is mortal.", f: "M(s)" }, d: [["H", "… is a human being"], ["M", "… is mortal"], ["s", "Socrates"]] },
  { n: "Some, therefore all?", from: "An invented example of an invalid quantifier step",
    passage: "Some philosophers are rationalists. Spinoza is a philosopher. So Spinoza is a rationalist.",
    rows: [{ x: "Some philosophers are rationalists.", f: "∃x(P(x) ∧ R(x))" }, { x: "Spinoza is a philosopher.", f: "P(s)" }],
    c: { x: "Spinoza is a rationalist.", f: "R(s)" }, d: [["P", "… is a philosopher"], ["R", "… is a rationalist"], ["s", "Spinoza"]] },
];
const LG_KEYS = ["¬", "∧", "∨", "→", "↔", "∀", "∃", "(", ")", ",", "x", "y", "=", "≠", "⊕", "⊥", "⊤", "□", "◇"];
let LAB = null; // the argument on the Lab's screen: { id, rows: [{ x, f, s }], c: { x, f }, d: [[symbol, meaning]], field }
function labLoad(id) {
  if (String(id).startsWith("ex:")) {
    const e = LG_EXAMPLES[+id.slice(3)]; if (!e) return null;
    return { id, ex: e, rows: e.rows.map((r) => ({ s: false, ...r })), c: { ...e.c }, d: e.d.map((x) => x.slice()) };
  }
  const n = S.notes.get(id); if (!n || n.kind !== "argument") return null;
  const L = n.logic || { f: [], c: "" };
  return { id, rows: (n.premises || []).map((x, j) => ({ x, f: L.f[j] || "", s: L.s ? L.s.includes(j) : /\(mine\)/i.test(x) })), c: { x: n.conclusion || "", f: L.c || "" }, d: (L.d || []).map((x) => x.slice()) };
}
function openLab(id) { go({ screen: "lab", labId: id }); }
function logicView() {
  const args = [...S.notes.entries()].filter(([, n]) => n.kind === "argument" && (n.premises || []).length && S.texts.has(n.textId))
    .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
  const row = ([id, n]) => { const t = S.texts.get(n.textId), st = lgStatus(n);
    return `<button class="refrow lgrow" data-lab="${esc(id)}"><span class="rr-n">${esc(t.title)}${n.page ? `, ${esc(loc(n.page))}` : ""}</span><span class="rr-t lgst lg-${st.k}">${esc(st.t)}</span><span class="rr-d">∴ ${esc(noteSnippet({ conclusion: n.conclusion }, 110))}</span></button>`; };
  return `<header class="gl-head"><div><h1>Logic Lab</h1><div class="sub">Arguments from your reading, set out in symbols and checked</div></div></header>
    <p class="hint">Each Argument note you save on a passage can be opened here: its premises beside formulas, a dictionary saying what each symbol stands for, and a check of whether the conclusion follows. To make one, select a passage in the reader, add a note and choose the kind Argument.</p>
    <section class="group"><div class="label">Your arguments<span class="cnt">${args.length}</span></div>
      <div class="reflist">${args.map(row).join("") || `<p class="empty">No Argument notes yet.</p>`}</div></section>
    <section class="group"><div class="label">Practise on an example</div><div class="reflist">
      ${LG_EXAMPLES.map((e, k) => `<button class="refrow" data-lab="ex:${k}"><span class="rr-n">${esc(e.n)}</span><span class="rr-t">Example</span><span class="rr-d">${esc(e.from)}</span></button>`).join("")}</div></section>
    <div class="noteacts"><button class="btn" data-truth="-1">Truth table</button><button class="btn ghost" data-recon="1">How to reconstruct an argument</button></div>`;
}
function labView() {
  if (!LAB || LAB.id !== S.labId) LAB = labLoad(S.labId);
  if (!LAB) return `<header class="gl-head"><div><h1>Logic Lab</h1></div></header><p class="empty">This argument isn't in your notes any more.</p>`;
  const n = LAB.ex ? null : S.notes.get(LAB.id), t = n && S.texts.get(n.textId);
  const passage = LAB.ex ? LAB.ex.passage : n.passage;
  const where = LAB.ex ? LAB.ex.from : [t ? t.title : "", n.page ? loc(n.page) : ""].filter(Boolean).join(", ");
  const inAttrs = `autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"`;
  const prem = LAB.rows.map((r, j) => `<div class="lgprem${r.s ? " mine" : ""}" data-row="${j}">
      <div class="lghead"><span class="lgn">P${j + 1}</span><label class="lgmine"><input type="checkbox" data-lgmine="${j}" ${r.s ? "checked" : ""}> I supplied this: it isn't stated in the text</label><button type="button" class="btn ghost lgdel" data-lgdel="${j}" aria-label="Remove premise ${j + 1}">Remove</button></div>
      <textarea class="lgx" data-lgx="${j}" rows="2" aria-label="Premise ${j + 1} in words">${esc(r.x)}</textarea>
      <input class="lgf" data-lgf="${j}" ${inAttrs} value="${esc(r.f)}" placeholder="Its formula, e.g. H → ∀x(M(x) → F(x))" aria-label="Premise ${j + 1} as a formula">
      <p class="lgread" data-lgread="${j}">${lgReadHTML(r.f)}</p></div>`).join("");
  const dict = LAB.d.map(([s, m], j) => `<div class="lgdict" data-drow="${j}"><input class="lgds" data-lgds="${j}" ${inAttrs} value="${esc(s)}" aria-label="Symbol" maxlength="20"><input class="lgdm" data-lgdm="${j}" value="${esc(m)}" aria-label="What ${esc(s || "it")} stands for" placeholder="What it stands for"><button type="button" class="btn ghost lgdel" data-lgddel="${j}" aria-label="Remove ${esc(s || "this symbol")}">×</button></div>`).join("");
  return `<header class="gl-head"><div><h1>Logic Lab</h1><div class="sub">${esc(where)}</div></div>
      <div class="gl-acts">${n && t && t.hasContent && Number.isInteger(n.at) ? `<button class="btn" data-goto-note="${n.at}" data-tid="${esc(n.textId)}">Show in text</button>` : ""}</div></header>
    ${LAB.ex ? `<p class="hint">An example to practise on. Change anything; nothing here is saved. Your own arguments are saved as you type.</p>` : ""}
    <section class="group"><div class="label">The passage</div>${passage ? `<p class="passage lgpass"><span>${esc(passage)}</span></p>` : `<p class="hint">This Argument note has no passage saved with it. Edit the note to add the words it comes from.</p>`}</section>
    <section class="group"><div class="label">Symbols</div><p class="hint">Say what each letter stands for: a capital for a sentence (H) or a predicate (M, as in M(x)), a lowercase letter for a name (p).</p>
      <div id="lgdicts">${dict}</div><div id="lgmissing">${lgMissingHTML()}</div><div class="noteacts"><button type="button" class="btn ghost" data-lgdadd="">Add a symbol</button></div></section>
    <section class="group"><div class="label">Premises</div><div id="lgprems">${prem}</div>
      <div class="noteacts"><button type="button" class="btn ghost" data-lgadd="1">Add a premise you supplied</button><button type="button" class="btn ghost" data-lgadd="0">Add a premise from the text</button></div></section>
    <section class="group"><div class="label">Conclusion</div><div class="lgprem lgconc">
      <textarea class="lgx" data-lgx="c" rows="2" aria-label="The conclusion in words">${esc(LAB.c.x)}</textarea>
      <input class="lgf" data-lgf="c" ${inAttrs} value="${esc(LAB.c.f)}" placeholder="Its formula, e.g. F(p)" aria-label="The conclusion as a formula">
      <p class="lgread" data-lgread="c">${lgReadHTML(LAB.c.f)}</p></div></section>
    <div class="lgkeys" id="lgkeys" hidden>${LG_KEYS.map((s) => `<button type="button" class="segb lgkey" data-lgkey="${s}" aria-label="Type ${s}">${s}</button>`).join("")}<button type="button" class="segb lgkey" data-lgkey="⌫" aria-label="Delete">⌫</button></div>
    <section class="group"><div class="label">Does it follow?</div><div id="lgout" aria-live="polite">${lgOutHTML()}</div></section>
    <p class="hint lgtype">You can also type -> &lt;-> &amp; | ~ for the connectives, the words forall and exists, or LaTeX such as \\forall and \\to.</p>`;
}
// One formula as the Lab reads it, or what stops it reading.
function lgReadHTML(f) {
  if (!String(f || "").trim()) return "";
  try { const s = lgShow(lgParse(f)); return s === String(f).trim() ? "" : `<span class="lgok">Reads as ${esc(s)}</span>`; } catch (e) { return `<span class="tt-err">${esc(e.message)}</span>`; }
}
// Symbols the formulas use that the dictionary doesn't explain, each a button that adds it.
function lgMissingHTML() {
  const nodes = []; for (const f of [...LAB.rows.map((r) => r.f), LAB.c.f]) { try { if (f.trim()) nodes.push(lgParse(f)); } catch {} }
  const sig = lgSig(nodes), have = new Set(LAB.d.map(([s]) => s.trim()));
  const miss = [...sig.letters, ...sig.preds.keys(), ...sig.names].filter((x) => !have.has(x));
  return miss.length ? `<p class="hint">Not in the dictionary yet: ${miss.map((x) => `<button type="button" class="chip" data-lgdadd="${esc(x)}">${esc(x)}</button>`).join(" ")}</p>` : "";
}
const lgMean = (s) => { const e = LAB && LAB.d.find(([x]) => x.trim() === s); return e && e[1].trim() ? e[1].trim() : ""; };
// A counterexample in words: the truth of each sentence letter, the things there are and what holds of each.
function lgCxHTML(cx) {
  const lines = [];
  for (const v of Object.keys(cx.L).sort()) lines.push(`<li><b>${esc(v)}</b>${lgMean(v) ? ` (${esc(lgMean(v))})` : ""} is ${cx.L[v] ? "true" : "false"}.</li>`);
  if (cx.D.length) {
    const preds = cx.preds || [], label = new Map();
    for (const [x, d] of Object.entries(cx.C).sort()) { if (!label.has(d)) label.set(d, []); label.get(d).push(x); }
    let k = 0; for (const d of cx.D) if (!label.has(d)) { k++; label.set(d, [`thing ${k}`]); }
    const who = (d) => label.get(d).map((x) => (/^thing /.test(x) ? x : `${x}${lgMean(x) ? ` (${lgMean(x)})` : ""}`)).join(" = ");
    lines.push(`<li>There ${cx.D.length === 1 ? "is one thing" : `are ${cx.D.length} things`}: ${cx.D.map((d) => esc(label.get(d).join(" and "))).join("; ")}.</li>`);
    for (const d of cx.D) {
      const one = preds.filter(([, a]) => a === 1).map(([p]) => `${p}${lgMean(p) ? ` (${lgMean(p).replace(/^(…|\.\.\.)\s*/, "")})` : ""}: ${cx.has(p, [d]) ? "yes" : "no"}`);
      if (one.length) lines.push(`<li>${esc(who(d))}: ${esc(one.join(", "))}.</li>`);
    }
    for (const [p, a] of preds.filter(([, a]) => a > 1)) {
      const tuples = []; const walk = (pre) => { if (pre.length === a) { if (cx.has(p, pre)) tuples.push(pre); return; } for (const d of cx.D) walk([...pre, d]); }; walk([]);
      lines.push(`<li><b>${esc(p)}</b>${lgMean(p) ? ` (${esc(lgMean(p))})` : ""} holds of ${tuples.length ? tuples.map((tp) => `(${tp.map((d) => label.get(d)[0]).join(", ")})`).map(esc).join(", ") : "nothing"}.</li>`);
    }
  }
  return `<ul class="lgcx">${lines.join("")}</ul>`;
}
const lgClip = (x) => String(x || "").trim().replace(/[.;:!?]+$/, "");
function lgOutHTML() {
  const empty = LAB.rows.map((r, j) => (r.f.trim() ? 0 : j + 1)).filter(Boolean);
  if (!LAB.rows.length) return `<p class="hint">Add a premise to begin.</p>`;
  if (empty.length || !LAB.c.f.trim()) return `<p class="hint">Give ${[...empty.map((j) => `premise ${j}`), ...(LAB.c.f.trim() ? [] : ["the conclusion"])].join(", ")} a formula, and the Lab checks whether the conclusion follows.</p>`;
  const r = lgCheck(LAB.rows.map((x) => x.f), LAB.c.f);
  if (r.err) return `<p class="tt-err" role="status">${esc(r.err)}</p>`;
  if (r.mode === "modal") return `<p class="qz-say"><b>Not checked.</b> □ and ◇ need modal logic, which the Lab doesn't check. The formulas are saved as you wrote them.</p>`;
  if (r.mode === "big") return `<p class="qz-say"><b>Not checked.</b> ${esc(r.why)}</p>`;
  const how = { table: "every row of its truth table", monadic: "every kind of domain that matters for one-place predicates, which settles it exactly", bounded: "" }[r.mode];
  const formal = `<div class="lgformal">${r.prem.map((p, j) => `<p><span class="lgn">P${j + 1}</span> ${esc(lgShow(p))}${LAB.rows[j].s ? ` <span class="chip lgminechip">yours</span>` : ""}</p>`).join("")}<p class="lgthen"><span class="lgn">∴</span> ${esc(lgShow(r.concl))}</p></div>`;
  const tt = r.mode === "table" && LAB.rows.every((x) => { try { ttParse(x.f); return true; } catch { return false; } }) && (() => { try { ttParse(LAB.c.f); return true; } catch { return false; } })()
    ? `<div class="noteacts"><button type="button" class="btn ghost" data-lgtt="1">See its truth table</button></div>` : "";
  if (!r.ok) return `${formal}<p class="qz-say" role="status"><b class="bad">Not valid.</b> Here is a counterexample: a way for every premise to be true and the conclusion false.</p>${lgCxHTML(r.cx)}${tt}`;
  if (!r.exact) return `${formal}<p class="qz-say" role="status"><b>No counterexample with up to ${r.upTo} ${r.upTo === 1 ? "thing" : "things"}.</b> ${r.sig.eq || [...r.sig.preds.values()].some((k) => k > 1) ? `With ${r.sig.eq ? "identity" : "relations"} in it, no search of small domains can prove validity` : "Checking every case would take longer than a phone should spend"}, so this is evidence and no proof. A proof, or a counterexample with more things, would settle it.</p>`;
  if (!r.live) return `${formal}<p class="qz-say" role="status"><b>Valid, but only because the premises can never all be true together.</b> They are inconsistent, so nothing can be a counterexample. An argument like this can never be sound.</p>${tt}`;
  const mine = LAB.rows.map((x, j) => (x.s ? j : -1)).filter((j) => j >= 0);
  let need = "";
  if (r.need) {
    // a premise you supplied gets the full account: what the rest establish without it, and a counterexample; the text's own premises one line
    const needed = r.need.map((c, j) => (c ? j : -1)).filter((j) => j >= 0), spare = r.need.map((c, j) => (c ? -1 : j + 1)).filter((j) => j > 0);
    const words = (j) => `P${j + 1}`, list = (xs) => (xs.length < 3 ? xs.join(" and ") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
    need = needed.filter((j) => LAB.rows[j].s).map((j) => {
      const cond = lgShow({ op: "→", a: r.prem[j], b: r.concl });
      return `<div class="lgneed mine"><p><b>P${j + 1} is needed, and it is one you supplied.</b> Without it the other premises establish only the conditional ${esc(cond)}${LAB.rows[j].x.trim() && LAB.c.x.trim() ? `: if “${esc(lgClip(LAB.rows[j].x))}”, then “${esc(lgClip(LAB.c.x))}”` : ""}. A counterexample without it:</p>${lgCxHTML(r.need[j])}</div>`;
    }).join("");
    const stated = needed.filter((j) => !LAB.rows[j].s).map(words);
    if (stated.length) need += `<p class="hint">${stated.length === 1 ? `${stated[0]} is needed too: without it` : `${list(stated)} are each needed: without any one of them`} the conclusion no longer follows.</p>`;
    if (spare.length) need += `<p class="hint">${spare.length === 1 ? `Premise ${spare[0]} isn't needed` : `Premises ${list(spare.map(String))} aren't each needed`}: the others give the conclusion without ${spare.length === 1 ? "it" : "each one"}.</p>`;
  }
  return `${formal}<p class="qz-say" role="status"><b>Valid.</b> No interpretation makes every premise true and the conclusion false (checked over ${how}).${mine.length ? "" : " If the text leaves a premise unstated, add it and mark it as yours."}</p>${need}${tt}`;
}
// Saving as you type: the note changes in memory and in storage without drawing the screen again, so the cursor stays put.
let LAB_SAVE = {};
function labChanged() {
  const out = $("#lgout"); if (out) out.innerHTML = lgOutHTML();
  const miss = $("#lgmissing"); if (miss) miss.innerHTML = lgMissingHTML();
  if (LAB.ex) return;
  const snap = LAB; clearTimeout(LAB_SAVE.t); LAB_SAVE = { snap, t: setTimeout(() => labFlush(), 400) };
}
// a save still waiting is written now (leaving the Lab, or the app going to the background)
function labFlush() {
  const w = LAB_SAVE; if (!w || !w.snap) return; LAB_SAVE = {}; clearTimeout(w.t);
  labSave(w.snap).catch(saveFailed);
}
document.addEventListener("visibilitychange", () => { if (document.hidden) labFlush(); });
async function labSave(LAB) {
  const id = LAB.id, n = S.notes.get(id); if (!n || LAB.ex) return;
  const keep = LAB.rows.filter((r) => r.x.trim() || r.f.trim());
  const logic = { f: keep.map((r) => r.f.trim()), c: LAB.c.f.trim(), d: LAB.d.filter(([s, m]) => s.trim() || m.trim()).map(([s, m]) => [s.trim(), m.trim()]) };
  const s = keep.map((r, j) => (r.s ? j : -1)).filter((j) => j >= 0); if (s.length) logic.s = s;
  if (!logic.d.length) delete logic.d;
  const data = { ...n, premises: keep.map((r) => r.x.trim()), conclusion: LAB.c.x.trim(), updatedAt: Date.now() };
  const any = logic.c || logic.f.some(Boolean) || logic.d || logic.s;
  if (any) { logic.at = n.logic && n.logic.at; if (!logic.at) delete logic.at; data.logic = logic; if (!logic.at && lgFull(data)) data.logic.at = Date.now(); }
  else delete data.logic;
  keepWas(n, data, Date.now());
  if (canon(data) === canon(n)) return;
  S.notes.set(id, data); notesChanged("notes");
  if (idb) try { await idbDo("notes", (st) => st.put(data, id)); } catch (e) { if (S.notes.get(id) === data) { S.notes.set(id, n); notesChanged("notes"); } throw e; }
  masteryNoteChanged(id);
}
// Type a key's symbol into the formula field you were in, where the cursor was.
function lgType(key) {
  const f = LAB.field && document.querySelector(`[data-lgf="${LAB.field}"]`); if (!f) return;
  const a = f.selectionStart ?? f.value.length, z = f.selectionEnd ?? a;
  if (key === "⌫") { const from = a === z ? Math.max(0, a - 1) : a; f.setRangeText("", from, z, "end"); }
  else {
    const gap = (c) => !c || /[\s(]/.test(c);
    const s = LG_PREC[key] ? `${gap(f.value[a - 1]) ? "" : " "}${key}${f.value[z] === " " ? "" : " "}` : key; // a connective between two sentences gets spaces
    f.setRangeText(s, a, z, "end");
  }
  f.dispatchEvent(new Event("input", { bubbles: true }));
}
function labRedraw() { const y = window.scrollY; render(); window.scrollTo(0, y); }
function labClick(b) {
  if (b.dataset.lab !== undefined) return openLab(b.dataset.lab), true;
  if (S.screen !== "lab" || !LAB) return false;
  if (b.dataset.lgkey) { lgType(b.dataset.lgkey); return true; }
  if (b.dataset.lgadd !== undefined) { LAB.rows.push({ x: "", f: "", s: b.dataset.lgadd === "1" }); labRedraw(); labChanged(); const box = document.querySelector(`[data-lgx="${LAB.rows.length - 1}"]`); if (box) box.focus(); return true; }
  if (b.dataset.lgdel !== undefined) { arm(b, () => { LAB.rows.splice(+b.dataset.lgdel, 1); labRedraw(); labChanged(); }); return true; }
  if (b.dataset.lgdadd !== undefined) { LAB.d.push([b.dataset.lgdadd, ""]); labRedraw(); labChanged(); const box = document.querySelector(`[data-lgdm="${LAB.d.length - 1}"]`) || document.querySelector(`[data-lgds="${LAB.d.length - 1}"]`); if (box) (b.dataset.lgdadd ? box : document.querySelector(`[data-lgds="${LAB.d.length - 1}"]`)).focus(); return true; }
  if (b.dataset.lgddel !== undefined) { LAB.d.splice(+b.dataset.lgddel, 1); labRedraw(); labChanged(); return true; }
  if (b.dataset.lgtt) { truthPanel({ prem: LAB.rows.map((r) => r.f).join("\n"), concl: LAB.c.f }); return true; }
  return false;
}
// typing in the Lab: words, formulas, the dictionary, and the "I supplied this" boxes
document.addEventListener("input", (e) => {
  if (S.screen !== "lab" || !LAB) return;
  const el = e.target, d = el.dataset;
  if (d.lgx !== undefined) { if (d.lgx === "c") LAB.c.x = el.value; else LAB.rows[+d.lgx].x = el.value; }
  else if (d.lgf !== undefined) { if (d.lgf === "c") LAB.c.f = el.value; else LAB.rows[+d.lgf].f = el.value; const rd = document.querySelector(`[data-lgread="${d.lgf}"]`); if (rd) rd.innerHTML = lgReadHTML(el.value); }
  else if (d.lgds !== undefined) LAB.d[+d.lgds][0] = el.value;
  else if (d.lgdm !== undefined) LAB.d[+d.lgdm][1] = el.value;
  else return;
  labChanged();
});
document.addEventListener("change", (e) => {
  if (S.screen !== "lab" || !LAB || e.target.dataset.lgmine === undefined) return;
  const j = +e.target.dataset.lgmine; LAB.rows[j].s = e.target.checked;
  e.target.closest(".lgprem").classList.toggle("mine", e.target.checked); labChanged();
});
// the symbol keys sit under the formula field you're in, and type into it without taking the phone's keyboard away
document.addEventListener("focusin", (e) => {
  if (S.screen !== "lab" || !LAB) return;
  const keys = $("#lgkeys"); if (!keys) return;
  if (e.target.dataset && e.target.dataset.lgf !== undefined) { LAB.field = e.target.dataset.lgf; e.target.after(keys); keys.hidden = false; }
  else if (!e.target.closest || !e.target.closest("#lgkeys")) keys.hidden = true;
});
document.addEventListener("pointerdown", (e) => { if (e.target.closest && e.target.closest(".lgkey")) e.preventDefault(); });
