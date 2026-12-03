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
               s: [indexes of premises you supplied, not stated in the text], at: when it first had every formula,
               v: [your verdict on each premise: "t" true, "f" false, "" not judged] } */
const LG_MAX = { rows: 40, chars: 400, dict: 40 };
const validLogic = (v) => v === undefined || (isObj(v) && Array.isArray(v.f) && v.f.length <= LG_MAX.rows && v.f.every((x) => isS(x) && x.length <= LG_MAX.chars)
  && isS(v.c) && v.c.length <= LG_MAX.chars && optArr(v.d, (x) => Array.isArray(x) && x.length === 2 && x.every(isS) && x[0].length <= 20 && x[1].length <= LG_MAX.chars) && (v.d || []).length <= LG_MAX.dict
  && optArr(v.s, (x) => Number.isInteger(x) && x >= 0 && x < LG_MAX.rows) && optNum(v.at)
  && optArr(v.v, (x) => x === "t" || x === "f" || x === "") && (v.v || []).length <= LG_MAX.rows);
const lgFull = (n) => !!(n && n.kind === "argument" && n.logic && (n.premises || []).length && n.logic.c.trim() && (n.premises || []).every((_, j) => (n.logic.f[j] || "").trim()));
// When the premises are reworded in Edit note: a formula stays with its premise's words, else with its place when the count is unchanged.
function lgRealign(oldPrem, newPrem, logic) {
  if (!logic) return undefined;
  const used = new Set(), f = [], s = [], tv = [];
  newPrem.forEach((x, j) => {
    let i = oldPrem.findIndex((y, k) => y === x && !used.has(k));
    if (i < 0 && oldPrem.length === newPrem.length && !used.has(j)) i = j;
    if (i >= 0) used.add(i);
    f.push(i >= 0 ? logic.f[i] || "" : "");
    if (i >= 0 && (logic.s || []).includes(i)) s.push(j);
    tv.push(i >= 0 ? (logic.v || [])[i] || "" : "");
  });
  const out = { ...logic, f }; if (s.length) out.s = s; else delete out.s;
  if (tv.some(Boolean)) out.v = tv; else delete out.v;
  return out;
}
/* Valid and sound. Valid is the Lab's check. Sound means valid with every premise true, and whether a premise is true is a matter for
   you, not for logic: the Lab asks your verdict on each one (v). Logic settles it only for a premise that is true, or false, however
   its letters are read (lgByLogic: checked only where that is exact, letters and one-place predicates). */
function lgByLogic(f) {
  let n; try { if (!String(f || "").trim()) return ""; n = lgParse(f); } catch { return ""; }
  const g = lgSig([n]); if (g.clash || g.modal || g.eq || [...g.preds.values()].some((k) => k > 1)) return "";
  const t = lgValid([], n); if (t.ok && t.exact) return "t";
  const u = lgValid([n], { c: false }); if (u.ok && u.exact) return "f";
  return "";
}
// The verdicts as they count: by logic where logic settles it ("T", "F"), else yours ("t", "f", "").
const lgVerdicts = (fs, vs) => fs.map((f, j) => { const b = lgByLogic(f); return b ? b.toUpperCase() : (vs[j] === "t" || vs[j] === "f" ? vs[j] : ""); });
// r: the check (lgCheck) or null when it hasn't run; eff: lgVerdicts. { valid: [k, word], sound: [k, word, why] }
function lgSound(r, eff) {
  const P = (js) => (js.length < 3 ? js.map((j) => `P${j + 1}`).join(" and ") : `${js.slice(0, -1).map((j) => `P${j + 1}`).join(", ")} and P${js[js.length - 1] + 1}`);
  const at = (v) => eff.map((x, j) => (x === v ? j : -1)).filter((j) => j >= 0);
  const judgedF = at("f"), logicF = at("F"), open = at("");
  const checked = !!(r && !r.err && r.mode !== "modal" && r.mode !== "big");
  const valid = !checked ? ["none", "Not checked"] : !r.ok ? ["no", "No"] : !r.exact ? ["maybe", "Not proved"] : ["yes", "Yes"];
  const falseWhy = [logicF.length ? `${P(logicF)} ${logicF.length === 1 ? "is" : "are"} false by logic alone` : "", judgedF.length ? `you judged ${P(judgedF)} false` : ""].filter(Boolean).join(", and ");
  let sound;
  if (checked && r.ok && r.exact && !r.live) sound = ["no", "No", "The premises can never all be true together, so no argument with them is sound."];
  else if (falseWhy && checked && !r.ok) sound = ["no", "No", `It isn't valid, and ${falseWhy}.`];
  else if (falseWhy) sound = ["no", "No", `${lgwCap(falseWhy)}. A sound argument needs every premise true.`];
  else if (checked && !r.ok) sound = ["no", "No", "It isn't valid, and only a valid argument can be sound."];
  else if (!checked) sound = ["open", "Not decided", "Soundness waits on validity, which isn't checked yet."];
  else if (!r.exact) sound = ["open", "Not decided", "Validity isn't proved, so soundness isn't either."];
  else if (open.length) sound = ["open", "Not decided", `It is valid. Say whether ${P(open)} ${open.length === 1 ? "is" : "are"} true, above.`];
  else sound = ["yes", "Yes", "It is valid, and every premise is true by your judgement (or by logic). It is sound if that judgement is right."];
  return { valid, sound };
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
  const v = (n.premises || []).map((_, j) => (L.v || [])[j] || "");
  if (v.some(Boolean)) out.push(`My verdict on the premises: ${v.map((x, j) => `(${j + 1}) ${x === "t" ? "true" : x === "f" ? "false" : "not judged"}`).join(", ")}`);
  if (lgFull(n)) {
    const r = lgCheck(f, L.c);
    if (!r.err && r.mode !== "modal" && r.mode !== "big") out.push(`The Logic Lab's check: ${r.ok ? (r.exact ? "valid" : `no counterexample with up to ${r.upTo} things`) : "not valid"}`);
    const so = lgSound(r, lgVerdicts(f, v)).sound; out.push(`Sound: ${so[1].toLowerCase()}. ${so[2]}`);
  }
  return out;
}
// A one-word verdict for lists: its argument's status in the Lab.
const LG_STATUS_CACHE = new Map();
function lgStatus(n) {
  if (!n || n.kind !== "argument" || !n.logic) return { k: "none", t: "Not set out in symbols" };
  if (!lgFull(n)) return { k: "part", t: "Formulas unfinished" };
  const fs = n.premises.map((_, j) => n.logic.f[j]), vs = n.premises.map((_, j) => (n.logic.v || [])[j] || "");
  const key = JSON.stringify([fs, n.logic.c, vs]);
  if (!LG_STATUS_CACHE.has(key)) {
    const r = lgCheck(fs, n.logic.c), so = r.err ? null : lgSound(r, lgVerdicts(fs, vs)).sound;
    LG_STATUS_CACHE.set(key, r.err ? { k: "err", t: "A formula doesn't read" } : r.mode === "modal" ? { k: "modal", t: "Modal: not checked" } : r.mode === "big" ? { k: "big", t: "Too large to check" }
      : !r.ok ? { k: "bad", t: "Not valid" } : !r.exact ? { k: "maybe", t: `No counterexample up to ${r.upTo}` }
      : so[0] === "yes" ? { k: "ok", t: "Valid and sound" } : so[0] === "no" ? { k: "ok", t: "Valid, not sound" } : { k: "ok", t: "Valid" });
  }
  return LG_STATUS_CACHE.get(key);
}

/* ---------- from words to a formula ----------
   lgwS reads an English sentence by the patterns introductory textbooks teach for translation (e.g. Magnus and Button, forall x:
   Calgary): all / every / no / some / not all / only F are G, F who are H, everything / something / nothing, there is an F, a name
   with is (not) G, is an F, is t (identity), is taller than t, a verb, a verb with a named object; not, it is not the case that,
   and, but, or, either … or, neither … nor, if … then, only if, if and only if, unless; necessarily, possibly; and "if something
   is F, it is G". It reads patterns, never meaning: anything else becomes a sentence letter standing for the whole sentence (a
   concept marked fb). It returns a formula built of concepts ({ kind: S sentence, P one-place predicate, R relation, N name,
   meaning, key }); lgwAll gives each concept a symbol, from the dictionary where an entry says the same thing (lgwKey), else a new
   letter (lgwPick). */
const LGW_IRREG = { men: "man", women: "woman", people: "person", children: "child", mice: "mouse", feet: "foot", teeth: "tooth", geese: "goose", gentlemen: "gentleman" };
const LGW_FN = new Set(["if", "then", "is", "are", "was", "were", "am", "not", "and", "or", "nor", "all", "every", "each", "any", "some", "no", "none", "only", "either", "neither",
  "both", "therefore", "unless", "but", "that", "who", "which", "there", "because", "since", "does", "do", "doesn't", "don't", "isn't", "aren't", "iff"]);
const LGW_COP = new Set(["is", "are", "was", "were", "am", "isn't", "aren't", "wasn't", "weren't"]);
const LGW_PRON = /^(?:i|we|you|he|she|it|they|one|this|that)$/i;
const LGW_MODAL = /^(?:can|could|must|may|might|will|would|shall|should)$/i;
const lgwSing = (w) => { const l = w.toLowerCase(); if (LGW_IRREG[l]) return LGW_IRREG[l]; if (l.length < 4 || /(?:ss|us|is)$/.test(l)) return l;
  if (/[^aeiou]ies$/.test(l)) return l.slice(0, -3) + "y"; if (/(?:ches|shes|xes|sses|zes)$/.test(l)) return l.slice(0, -2); return l.endsWith("s") ? l.slice(0, -1) : l; };
const lgwPlural = (w) => lgwSing(w) !== w.toLowerCase();
const lgwLemma = (w) => { const l = w.toLowerCase(), irr = { has: "have", does: "do", goes: "go" }; if (irr[l]) return irr[l]; if (/(?:ss|us|is)$/.test(l)) return l;
  if (/[^aeiou]ies$/.test(l)) return l.slice(0, -3) + "y"; if (/(?:sses|shes|ches|xes|zes|oes)$/.test(l)) return l.slice(0, -2); return l.endsWith("s") ? l.slice(0, -1) : l; };
const lgw3sg = (w) => { const l = w.toLowerCase(); if (l === "have") return "has"; if (LGW_MODAL.test(l)) return l; if (/[^aeiou]y$/.test(l)) return l.slice(0, -1) + "ies";
  return /(?:s|x|z|ch|sh|o)$/.test(l) ? l + "es" : l + "s"; };
const lgwA = (w) => (/^(?:hour|honest|honou?r|heir)/i.test(w) || (/^[aeiou]/i.test(w) && !/^(?:uni|use|usu|eu|one|once|u[bcfhjkqrstvz][aeiou])/i.test(w)) ? "an" : "a");
const lgwCap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const lgwNeg = (a) => ({ op: "¬", a });
const lgwBin = (op, a, b) => ({ op, a, b });
// What a meaning says, reduced so that "… is a man", "… are men" and "man" match, and "… fears death" matches "fear death".
function lgwKey(kind, m) {
  let s = String(m || "").toLowerCase().replace(/\.\.\./g, "…").replace(/[.,;:!?"“”()]+/g, " ").replace(/\s+/g, " ").trim();
  if (kind === "N") return s.replace(/^(?:the|this|that|a|an)\s+/, "");
  if (kind === "S") return s;
  let w = s.replace(/…/g, " … ").replace(/\s+/g, " ").trim().replace(/^…\s*/, "").replace(/\s*…$/, "").split(" ").filter(Boolean);
  if (/^(?:is|are|am|be)$/.test(w[0] || "")) {
    const pl = w[0] === "are"; w = w.slice(1); if (/^(?:a|an)$/.test(w[0] || "")) w = w.slice(1);
    if (pl && w.length) w[w.length - 1] = lgwSing(w[w.length - 1]);
    return w.join(" ");
  }
  if (w.length) w[0] = lgwLemma(w[0]);
  return w.join(" ");
}
const lgwC = (kind, meaning, fb) => ({ kind, meaning, key: lgwKey(kind, meaning), fb: !!fb });
const lgwName = (t) => lgwC("N", t.replace(/^(The|This|That|These|Those|My|His|Her|Its|Their|Our|Your)\s/, (d) => d.toLowerCase()));
function lgwClean(s) {
  s = String(s || "").replace(/\(mine\)/gi, "").replace(/[‘’]/g, "'").replace(/[“”"]/g, "").replace(/\s+/g, " ").trim().replace(/[.!?;:]+$/, "").trim();
  let was;
  do { was = s; s = s.replace(/^(?:therefore|thus|hence|so|consequently|accordingly|and so|it follows that|we can conclude that|this means that)\b,?\s*/i, "").replace(/^∴\s*/, ""); } while (s && s !== was);
  return s.trim();
}
// A noun phrase as a restriction on x: "man" → H(x), "men who are wise" → H(x) ∧ W(x); "thing that is F" → F(x). Null if it isn't one.
function lgwNP(np, atStart = false) {
  np = np.trim().replace(/^(?:a|an|the)\s+/i, "");
  let rel = null; const m = np.match(/^(.+?)\s+(?:who|that|which)\s+(.+)$/i);
  if (m) { np = m[1]; rel = m[2]; }
  const w = np.split(" ").filter(Boolean);
  if (!w.length || w.length > 4 || w.some((x) => LGW_FN.has(x.toLowerCase()) || !/^[\p{L}'-]+$/u.test(x))) return null;
  const relF = rel ? lgwRel(rel) : null; if (rel && !relF) return null;
  let head = null;
  if (!/^(?:things?|ones?)$/i.test(np)) {
    const ws = w.map((x, j) => (j === 0 && atStart ? x.toLowerCase() : x)), last = ws[ws.length - 1], sg = lgwSing(last);
    const noun = [...ws.slice(0, -1), /^\p{Lu}/u.test(last) ? lgwCap(sg) : sg].join(" ");
    head = lgwC("P", `… is ${lgwA(noun)} ${noun}`);
  }
  if (!head && !relF) return null;
  return (t) => { const a = head ? { p: head, args: [t] } : null, b = relF ? relF(t) : null; return a && b ? lgwBin("∧", a, b) : a || b; };
}
// a relative clause: "are wise", "is not a god", "fear death"
function lgwRel(t) {
  const w = t.trim().split(" ");
  if (LGW_COP.has((w[0] || "").toLowerCase())) {
    const cop = w[0].toLowerCase(); let rest = w.slice(1), neg = /n't$/.test(cop);
    if (/^not$/i.test(rest[0] || "")) { neg = true; rest = rest.slice(1); }
    return lgwPred(rest.join(" "), /^(?:are|were|aren't|weren't)$/.test(cop) ? "are" : "is", neg);
  }
  const v = (w[0] || "").toLowerCase(); // "who has been", "who gets up": the verb's own form says whether it is singular
  return lgwVP(t, !(v === "has" || v === "does" || (/[^s]s$/.test(v) && lgwLemma(v) !== v)));
}
// what comes after "is": "mortal", "a man", "not wise and not rich", "neither wise nor rich", "Plato", "taller than Plato"
function lgwPred(t, cop, neg = false) {
  t = t.trim();
  if (/^not\s/i.test(t)) { neg = !neg; t = t.slice(4).trim(); }
  let m, op = null, parts;
  if ((m = t.match(/^neither\s+(.+?)\s+nor\s+(.+)$/i))) { op = "nor"; parts = [m[1], m[2]]; }
  else if ((m = t.match(/^either\s+(.+?)\s+or\s+(.+)$/i))) { op = "∨"; parts = [m[1], m[2]]; }
  else if ((m = t.match(/^both\s+(.+?)\s+and\s+(.+)$/i))) { op = "∧"; parts = [m[1], m[2]]; }
  else if ((m = t.match(/^(.+?),?\s+or\s+(.+)$/i))) { op = "∨"; parts = [m[1], m[2]]; }
  else if ((m = t.match(/^(.+?),?\s+(?:and|but)\s+(.+)$/i))) { op = "∧"; parts = [m[1], m[2]]; }
  if (op) {
    const A = lgwPred(parts[0], cop), B = lgwPred(parts[1], cop); if (!A || !B) return null;
    if (op === "nor") return (x) => lgwBin("∧", lgwNeg(A(x)), lgwNeg(B(x)));
    if (neg) return op === "∨" ? (x) => lgwNeg(lgwBin("∨", A(x), B(x))) : (x) => lgwBin("∧", lgwNeg(A(x)), B(x)); // "is not wise or rich" denies both; "is not wise and rich" the first
    return (x) => lgwBin(op, A(x), B(x));
  }
  const a = lgwPredAtom(t, cop); if (!a) return null;
  return neg ? (x) => lgwNeg(a(x)) : a;
}
function lgwPredAtom(t, cop) {
  let w = t.split(" ").filter(Boolean);
  if (!w.length || w.length > 6 || w.some((x) => /^(?:if|then|is|are|was|were|am|unless|because|since|that|who|which|not|iff)$/i.test(x) || !/^[\p{L}'’-]+$/u.test(x))) return null;
  // a capitalized word at the end is a name (not straight after a/an, and not a word like Athenian): identity or a relation
  let k = w.length; while (k > 0 && /^\p{Lu}/u.test(w[k - 1])) k--;
  const adjLike = k === w.length - 1 && k === 0 && (/(?:ian|ean|an|ese|ish|ic|ist|ite)$/.test(w[k]) || (cop === "are" && lgwPlural(w[k])));
  if (k < w.length && !(k > 0 && /^(?:a|an)$/i.test(w[k - 1])) && !adjLike) {
    const n = lgwName(w.slice(k).join(" ")), pre = w.slice(0, k);
    if (!pre.length || /^(?:the same (?:thing |person )?as|identical (?:to|with))$/i.test(pre.join(" "))) return (x) => ({ eq: [x, { n }] });
    let mid = pre.map((x) => x.toLowerCase());
    if (cop === "are") { const j = mid.findIndex(lgwPlural); if (j >= 0) { mid[j] = lgwSing(mid[j]); if (j === 0) mid.unshift(lgwA(mid[0])); } }
    const c = lgwC("R", `… is ${mid.join(" ")} …`);
    return (x) => ({ p: c, args: [x, { n }] });
  }
  let noun = false;
  if (/^(?:a|an)$/i.test(w[0])) { noun = true; w = w.slice(1); }
  if (!w.length) return null;
  if (cop === "are") { const l = w[w.length - 1], s = lgwSing(l); if (s !== l.toLowerCase()) { w = [...w.slice(0, -1), /^\p{Lu}/u.test(l) ? lgwCap(s) : s]; noun = true; } }
  const pt = w.join(" "), c = lgwC("P", noun ? `… is ${lgwA(pt)} ${pt}` : `… is ${pt}`);
  return (x) => ({ p: c, args: [x] });
}
// a verb phrase: "fears death", "does not fear death", "cannot think", "loves Plato"
function lgwVP(t, plural) {
  t = t.trim(); let m;
  if ((m = t.match(/^(.+?),?\s+(and|or|but)\s+(.+)$/i))) {
    const A = lgwVP(m[1], plural), B = lgwVP(m[3], plural); if (!A || !B) return null;
    const op = /^or$/i.test(m[2]) ? "∨" : "∧"; return (x) => lgwBin(op, A(x), B(x));
  }
  let neg = false, w = t.split(" ").filter(Boolean), base = plural;
  const l0 = (w[0] || "").toLowerCase();
  if (/^(?:does|do|did)$/.test(l0) && /^not$/i.test(w[1] || "")) { neg = true; w = w.slice(2); base = true; }
  else if (/^(?:doesn't|don't|didn't)$/.test(l0)) { neg = true; w = w.slice(1); base = true; }
  else if (/^(?:cannot|can't)$/.test(l0)) { neg = true; w = ["can", ...w.slice(1)]; }
  else if (l0 === "won't") { neg = true; w = ["will", ...w.slice(1)]; }
  else if (/^(?:shouldn't|couldn't|wouldn't|mustn't)$/.test(l0)) { neg = true; w = [l0.replace("n't", ""), ...w.slice(1)]; }
  else if (LGW_MODAL.test(l0) && /^not$/i.test(w[1] || "")) { neg = true; w = [l0, ...w.slice(2)]; }
  else if (l0 === "never") { neg = true; w = w.slice(1); }
  if (!w.length || w.length > 7 || LGW_COP.has(w[0].toLowerCase()) || w.some((x) => /^(?:if|then|unless|because|since|not|that|who|which|iff)$/i.test(x) || !/^[\p{L}'’-]+$/u.test(x))) return null;
  let k = w.length; while (k > 1 && /^\p{Lu}/u.test(w[k - 1])) k--;
  const verb = w[0].toLowerCase(), words = [base && !LGW_MODAL.test(verb) ? lgw3sg(verb) : verb, ...w.slice(1, k).map((x) => x.toLowerCase())];
  let f;
  if (k < w.length) { const c = lgwC("R", `… ${words.join(" ")} …`), n = lgwName(w.slice(k).join(" ")); f = (x) => ({ p: c, args: [x, { n }] }); }
  else { const c = lgwC("P", `… ${words.join(" ")}`); f = (x) => ({ p: c, args: [x] }); }
  return neg ? (x) => lgwNeg(f(x)) : f;
}
// A name the subject can be: one to four words with no logical words in them.
function lgwNameOk(t) {
  const w = t.trim().split(" ").filter(Boolean);
  if (!w.length || w.length > 4 || w.some((x) => LGW_FN.has(x.toLowerCase()) || !/^[\p{L}'’-]+$/u.test(x))) return null;
  if (w.length === 1 && LGW_PRON.test(w[0])) return null;
  return lgwName(w.join(" "));
}
// The subject with what is said of it (P: term → formula). In "if something is F, it is G" (ctx.donkey) the subject's x stays free.
function lgwSubj(subj, P, plural, ctx) {
  const s = subj.trim(); let m;
  const all = (r) => { const R = r("x"); return { q: "∀", x: "x", a: R ? lgwBin("→", R, P("x")) : P("x") }; };
  if (ctx.donkey) {
    if (/^(?:something|anything|someone|anyone|somebody|anybody|it|he|she|they|whatever|whoever)$/i.test(s)) return { open: P("x") };
    if ((m = s.match(/^(?:a|an|any)\s+(.+)$/i))) { const r = lgwNP(m[1]); if (!r) return null; return { open: lgwBin("∧", r("x"), P("x")) }; }
    return null;
  }
  if ((m = s.match(/^(every|any|some|no)(?:thing|one|body)\s+(?:who|that|which)\s+(.+)$/i))) {
    const r = lgwNP(`thing that ${m[2]}`); if (!r) return null; const q = m[1].toLowerCase();
    return q === "some" ? { q: "∃", x: "x", a: lgwBin("∧", r("x"), P("x")) } : q === "no" ? { q: "∀", x: "x", a: lgwBin("→", r("x"), lgwNeg(P("x"))) } : all(r);
  }
  if (/^(?:everything|everyone|everybody|all things|anything|anyone|anybody)$/i.test(s)) return { q: "∀", x: "x", a: P("x") };
  if (/^(?:something|someone|somebody)$/i.test(s)) return { q: "∃", x: "x", a: P("x") };
  if (/^(?:nothing|no one|no-one|nobody)$/i.test(s)) return lgwNeg({ q: "∃", x: "x", a: P("x") });
  if ((m = s.match(/^not (?:all|every|each)\s+(?:of the\s+|the\s+)?(.+)$/i))) { const r = lgwNP(m[1]); return r && lgwNeg(all(r)); }
  if ((m = s.match(/^(?:all|every|each|any)\s+(?:of the\s+|the\s+)?(.+)$/i))) { const r = lgwNP(m[1]); return r && all(r); }
  if ((m = s.match(/^(?:no|none of the)\s+(.+)$/i))) { const r = lgwNP(m[1]); return r && { q: "∀", x: "x", a: lgwBin("→", r("x"), lgwNeg(P("x"))) }; }
  if ((m = s.match(/^(?:some|at least one|a few|several)\s+(?:of the\s+)?(.+)$/i))) { const r = lgwNP(m[1]); return r && { q: "∃", x: "x", a: lgwBin("∧", r("x"), P("x")) }; }
  if ((m = s.match(/^only\s+(?:the\s+)?(.+)$/i))) { const r = lgwNP(m[1]); return r && { q: "∀", x: "x", a: lgwBin("→", P("x"), r("x")) }; }
  // names, joined by and / or / nor; or a bare plural, "men are mortal", read as all
  let t = s.replace(/^both\s+/i, ""), conj = "∧", items;
  if ((m = t.match(/^neither\s+(.+?)\s+nor\s+(.+)$/i))) { items = [m[1], m[2]]; conj = "nor"; }
  else if ((m = t.match(/^either\s+(.+?)\s+or\s+(.+)$/i))) { items = [m[1], m[2]]; conj = "∨"; }
  else if (/\s(?:and|or)\s/i.test(t)) { conj = /\sor\s/i.test(t) ? "∨" : "∧"; items = t.split(/,?\s+(?:and|or)\s+|,\s*/i); }
  else items = [t];
  if (items.length === 1 && plural && !/^(?:the|these|those|my|his|her|its|their|our|your)\s/i.test(t) && lgwPlural(t.replace(/\s+(?:who|that|which)\s.*$/i, "").split(" ").pop())) { const r = lgwNP(t, true); if (r) return all(r); }
  const names = items.map(lgwNameOk); if (names.some((x) => !x)) return null;
  const parts = names.map((n) => P({ n }));
  return conj === "nor" ? parts.map(lgwNeg).reduce((a, b) => lgwBin("∧", a, b)) : parts.reduce((a, b) => lgwBin(conj, a, b));
}
// One clause: a subject, then "is …" or a verb. Null when it isn't one.
function lgwClause(s, ctx) {
  let m;
  if (!ctx.donkey && (m = s.match(/^there (?:is|are|exists?)\s+(.+)$/i))) {
    let np = m[1], neg = false;
    if (/^(?:no|not any|not an?)\s/i.test(np)) { neg = true; np = np.replace(/^(?:no|not any|not an?)\s+/i, ""); }
    else np = np.replace(/^(?:an?|some|at least one)\s+/i, "");
    np = np.replace(/^(?:something|someone|somebody)\s+(that|who|which)\s/i, "thing $1 ");
    const r = lgwNP(np); if (!r) return null;
    const e = { q: "∃", x: "x", a: r("x") }; return neg ? lgwNeg(e) : e;
  }
  const w = s.split(" ").filter(Boolean);
  // the main "is": in "men who are wise are happy" it is the second one
  let ci = w.findIndex((x) => LGW_COP.has(x.toLowerCase()));
  const ri = w.findIndex((x) => /^(?:who|that|which)$/i.test(x));
  if (ci > 0 && ri >= 0 && ri < ci && ri === ci - 1) ci = w.findIndex((x, j) => j > ci && LGW_COP.has(x.toLowerCase()));
  if (ci > 0) {
    const cop = w[ci].toLowerCase(); let rest = w.slice(ci + 1), neg = /n't$/.test(cop);
    if (/^not$/i.test(rest[0] || "")) { neg = true; rest = rest.slice(1); }
    else if (/^no$/i.test(rest[0] || "") && rest.length > 1) { neg = true; rest = [lgwA(rest[1]), ...rest.slice(1)]; }
    const plural = /^(?:are|were|aren't|weren't)$/.test(cop), subj = w.slice(0, ci).join(" "), restS = rest.join(" ");
    if (!restS) return null;
    // "physicalism is true": a sentence letter for the claim
    if (!ctx.donkey && /^(?:true|false|the case)$/i.test(restS) && lgwNameOk(subj)) {
      const a = { v: lgwC("S", lgwCap(`${subj} is true`)) }; return /^false$/i.test(restS) !== neg ? lgwNeg(a) : a;
    }
    const P = lgwPred(restS, plural ? "are" : "is", neg); if (!P) return null;
    return lgwSubj(subj, P, plural, ctx);
  }
  if (ci === 0) return null;
  // no "is": a verb phrase after the subject
  const isV = (x) => /^(?:does|do|did|doesn't|don't|didn't|cannot|can't|won't|never|shouldn't|couldn't|wouldn't|mustn't)$/i.test(x) || LGW_MODAL.test(x)
    || (/[^s]s$/i.test(x) && lgwLemma(x) !== x.toLowerCase());
  let q = s.match(/^(not all|not every|all|every|each|any|no|some|at least one|only|everything|everyone|everybody|something|someone|somebody|nothing|nobody|no one|anything|anyone)\s+(.+)$/i), k, subj, plural = false;
  if (q) {
    const qw = q[1].toLowerCase(), tail = q[2].split(" ");
    if (/(?:thing|one|body)$/.test(qw)) { subj = q[1]; k = 0; }
    else {
      const singular = /^(?:every|each|any|at least one)$/.test(qw) || (qw === "no" && tail.length > 1 && isV(tail[1]) && !lgwPlural(tail[0]));
      if (singular) { k = tail.findIndex((x, j) => j > 0 && isV(x)); }
      else { const j = tail.findIndex(lgwPlural); k = j >= 0 ? j + 1 : -1; plural = true; }
      if (k <= 0 || k >= tail.length) return null;
      subj = `${q[1]} ${tail.slice(0, k).join(" ")}`;
    }
    const vp = lgwVP(tail.slice(k).join(" "), plural); if (!vp) return null;
    return lgwSubj(subj, vp, plural, ctx);
  }
  if (/^(?:the|this|that|these|those|my|his|her|its|their|our|your)$/i.test(w[0]) || (ctx.donkey && /^(?:an?|any)$/i.test(w[0]))) { k = w.findIndex((x, j) => j > 1 && isV(x)); plural = /^(?:these|those)$/i.test(w[0]); }
  else if (ctx.donkey && LGW_PRON.test(w[0])) { k = 1; plural = /^they$/i.test(w[0]); }
  else { k = 1; while (k < w.length && /^\p{Lu}/u.test(w[k])) k++; }
  if (k <= 0 || k >= w.length || /^(?:and|or|nor)$/i.test(w[k])) return null;
  const vp = lgwVP(w.slice(k).join(" "), plural); if (!vp) return null;
  return lgwSubj(w.slice(0, k).join(" "), vp, plural, ctx);
}
// "if something is a man, it is mortal": ∀x(H(x) → M(x))
function lgwDonkey(ant, cons) {
  if (!/^(?:something|anything|someone|anyone|somebody|anybody|an?|any|whatever|whoever)\s/i.test(ant) || !/^(?:it|he|she|they)\s/i.test(cons)) return null;
  const A = lgwClause(ant, { donkey: true }), B = lgwClause(cons, { donkey: true });
  return A && B && A.open && B.open ? { q: "∀", x: "x", a: lgwBin("→", A.open, B.open) } : null;
}
// A whole sentence: connectives first, then a clause, else one letter for all of it.
function lgwS(src, ctx = {}) {
  const s = lgwClean(src); if (!s) return null;
  const S = (t) => lgwS(t, ctx);
  let m;
  if ((m = s.match(/^(?:it is not the case that|it isn't the case that|it is false that|it is not true that|it isn't true that)\s+(.+)$/i))) return lgwNeg(S(m[1]));
  if ((m = s.match(/^it is (?:true|the case) that\s+(.+)$/i))) return S(m[1]);
  if ((m = s.match(/^(?:necessarily|it is necessary that|it is necessarily (?:true|the case) that|it must be (?:true|the case) that),?\s+(.+)$/i))) return { op: "□", a: S(m[1]) };
  if ((m = s.match(/^(?:possibly|it is possible that),?\s+(.+)$/i))) return { op: "◇", a: S(m[1]) };
  if ((m = s.match(/^if\s+(.+)$/i))) {
    const body = m[1]; let ant, cons;
    const t = body.match(/,?\s+then\s+/i);
    if (t) { ant = body.slice(0, t.index); cons = body.slice(t.index + t[0].length); }
    else { const k = body.indexOf(","); if (k > 0) { ant = body.slice(0, k); cons = body.slice(k + 1); } }
    if (ant && cons && ant.trim() && cons.trim()) return lgwDonkey(lgwClean(ant), lgwClean(cons)) || lgwBin("→", S(ant), S(cons));
  }
  if ((m = s.match(/^unless\s+(.+?),\s*(.+)$/i))) return lgwBin("∨", S(m[2]), S(m[1]));
  if ((m = s.match(/^(?:although|though)\s+(.+?),\s*(.+)$/i))) return lgwBin("∧", S(m[1]), S(m[2]));
  const c = lgwClause(s, ctx); if (c) return c;
  const split = (re) => { const x = s.match(re); return x && x.index > 0 ? [s.slice(0, x.index), s.slice(x.index + x[0].length)] : null; };
  let p;
  if ((p = split(/,?\s+(?:if and only if|iff|just in case|exactly when)\s+/i))) return lgwBin("↔", S(p[0]), S(p[1]));
  if ((p = split(/,?\s+only if\s+/i))) return lgwBin("→", S(p[0]), S(p[1]));
  if ((p = split(/,?\s+(?:if|provided that|given that|whenever)\s+/i))) return lgwBin("→", S(p[1]), S(p[0]));
  if ((p = split(/,?\s+unless\s+/i))) return lgwBin("∨", S(p[0]), S(p[1]));
  if (/^neither\s/i.test(s) && (p = split(/,?\s+nor\s+/i))) return lgwBin("∧", lgwNeg(S(p[0].replace(/^neither\s+/i, ""))), lgwNeg(S(p[1])));
  if ((p = split(/,?\s+or\s+/i))) return lgwBin("∨", S(p[0].replace(/^either\s+/i, "")), S(p[1]));
  if ((p = split(/,?\s+(?:and|but|yet|whereas)\s+|;\s+/i))) return lgwBin("∧", S(p[0].replace(/^both\s+/i, "")), S(p[1]));
  return { v: lgwC("S", lgwCap(s), true) };
}
// The kinds and keys a dictionary entry answers to: a lowercase symbol is a name; a capital with one … a predicate, with two a
// relation; a capital with no … a sentence (or, leniently, a predicate). e.k0: the keys it had before you reworded it this visit.
function lgwEntryKeys(e) {
  const sym = String(e[0] || "").trim(), m = String(e[1] || "");
  if (!m.trim() || !/^\p{L}[0-9′']*$/u.test(sym)) return [];
  const out = [...(e.k0 || [])];
  if (e.kind) return [...out, `${e.kind}:${lgwKey(e.kind, m)}`]; // one the Lab added this visit answers only to what it was made for
  if (/^\p{Ll}/u.test(sym)) { if (!/^[xyz]$/.test(sym)) out.push("N:" + lgwKey("N", m)); return out; }
  const dots = (m.match(/…|\.\.\./g) || []).length;
  if (!dots) out.push("S:" + lgwKey("S", m), "P:" + lgwKey("P", m)); else out.push(dots === 1 ? "P:" + lgwKey("P", m) : "R:" + lgwKey("R", m));
  return out;
}
// A fresh letter for a concept: the first letter of its words where free, then their other letters, then the alphabet.
function lgwPick(c, taken) {
  const low = c.kind === "N", words = c.meaning.replace(/…|\.\.\./g, " ").split(/[^\p{L}]+/u).filter((w) => w && !/^(?:is|are|a|an|the|this|that|these|those|of|to|in|and|or|not|be|true)$/i.test(w));
  const ok = (s) => /^\p{L}$/u.test(s) && !taken.has(s) && !(low && /^[xyz]$/.test(s));
  for (const ch of [...words.map((w) => w[0]), ...words.join("").split(""), ..."ABCDEFGHIJKLMNOPQRSTUVW"]) { const s = low ? ch.toLowerCase() : ch.toUpperCase(); if (ok(s)) return s; }
  const first = (words.join("")[0] || "a")[low ? "toLowerCase" : "toUpperCase"]();
  for (let i = 2; ; i++) if (!taken.has(first + i)) return first + i;
}
const lgwKc = (c) => `${c.kind}:${c.key}`;
// Every sentence of an argument at once, so a word means one symbol throughout. auto[j]: sentence j's formula follows its words, so
// the dictionary gets the symbols it uses; the others only get a suggestion. manual: the formulas you wrote (their letters stay
// yours). With keepD the dictionary is left as it is (you are typing in it); else entries the Lab added and nothing uses go.
function lgwAll(texts, auto, d, manual, keepD) {
  const trees = texts.map((t) => { try { return lgwS(t); } catch { return null; } });
  const seen = new Map(), autoKeys = new Set();
  const walk = (n, j) => {
    if (!n) return;
    const add = (c) => { const k = lgwKc(c); if (!seen.has(k)) seen.set(k, c); if (auto[j]) autoKeys.add(k); };
    if (n.v) add(n.v); else if (n.p) { add(n.p); n.args.forEach((t) => t.n && add(t.n)); } else if (n.eq) n.eq.forEach((t) => t.n && add(t.n));
    else if (n.q) walk(n.a, j); else { walk(n.a, j); if (n.b) walk(n.b, j); }
  };
  trees.forEach(walk);
  const mine = new Set();
  manual.forEach((f) => { try { if (String(f || "").trim()) { const g = lgSig([lgParse(f)]); [...g.letters, ...g.preds.keys(), ...g.names].forEach((x) => mine.add(x)); } } catch {} });
  const D = keepD ? d : d.filter((e) => !e.auto || lgwEntryKeys(e).some((k) => autoKeys.has(k)) || mine.has(String(e[0]).trim()));
  const ix = new Map();
  for (const e of [...D.filter((e) => !e.auto), ...D.filter((e) => e.auto)]) for (const k of lgwEntryKeys(e)) if (!ix.has(k)) ix.set(k, e);
  const taken = new Set([...D.map((e) => String(e[0]).trim()), ...mine, "x", "y", "z"]), sym = new Map(), added = [];
  for (const [k, c] of seen) {
    const e = ix.get(k); if (e) { sym.set(k, String(e[0]).trim()); continue; }
    const s = lgwPick(c, taken); taken.add(s); sym.set(k, s);
    if (!keepD && autoKeys.has(k)) { const ne = [s, c.meaning]; ne.auto = true; ne.kind = c.kind; added.push(ne); }
  }
  const T = (t) => (typeof t === "string" ? t : sym.get(lgwKc(t.n)));
  const conv = (n) => (n.v ? { v: sym.get(lgwKc(n.v)) } : n.p ? { p: sym.get(lgwKc(n.p)), args: n.args.map(T) } : n.eq ? { eq: n.eq.map(T) }
    : n.q ? { q: n.q, x: n.x, a: conv(n.a) } : n.b ? { op: n.op, a: conv(n.a), b: conv(n.b) } : { op: n.op, a: conv(n.a) });
  const f = trees.map((n) => { if (!n) return ""; try { const s = lgShow(conv(n)); lgParse(s); return s; } catch { return ""; } });
  const fb = trees.map((n) => { const out = new Set(), w = (m) => { if (!m) return; if (m.v && m.v.fb) out.add(sym.get(lgwKc(m.v))); if (m.op) { w(m.a); w(m.b); } if (m.q) w(m.a); }; w(n); return [...out]; });
  return { f, fb, d: keepD ? d : [...D, ...added] };
}
// For the tests and the console: sentences to formulas with a fresh dictionary.
function lgFromWords(texts, d = []) { const r = lgwAll(texts, texts.map(() => true), d.map((e) => e.slice()), [], false); return { f: r.f, d: r.d.map((e) => e.slice()) }; }
const lgSame = (a, b) => { try { return lgShow(lgParse(a)) === lgShow(lgParse(b)); } catch { return false; } };

/* ---------- the Logic Lab's screens ----------
   `logic` lists your Argument notes with their state; `lab` is one of them (S.labId: a note's id, or "ex:<k>" for an example,
   which is never saved). The Lab saves as you type, quietly, without drawing the screen again. */
const LG_EXAMPLES = [
  { n: "Physicalism and pain", from: "An invented example, from the proposal for the Logic Lab",
    passage: "If physicalism is true, every mental state is physical. Pain is a mental state. Therefore, pain is physical.",
    rows: [{ x: "If physicalism is true, every mental state is physical.", f: "H → ∀x(M(x) → F(x))" }, { x: "This pain is a mental state.", f: "M(p)" }, { x: "Physicalism is true.", f: "H", s: true }],
    c: { x: "This pain is physical.", f: "F(p)" }, d: [["H", "Physicalism is true"], ["M", "… is a mental state"], ["F", "… is physical"], ["p", "this pain"]] },
  { n: "Socrates is mortal", from: "The traditional textbook syllogism, in no text of Plato's or Aristotle's",
    passage: "All men are mortal. Socrates is a man. Therefore Socrates is mortal.",
    rows: [{ x: "All men are mortal.", f: "∀x(H(x) → M(x))" }, { x: "Socrates is a man.", f: "H(s)" }],
    c: { x: "Socrates is mortal.", f: "M(s)" }, d: [["H", "… is a man"], ["M", "… is mortal"], ["s", "Socrates"]] },
  { n: "Some, therefore all?", from: "An invented example of an invalid quantifier step",
    passage: "Some philosophers are rationalists. Spinoza is a philosopher. So Spinoza is a rationalist.",
    rows: [{ x: "Some philosophers are rationalists.", f: "∃x(P(x) ∧ R(x))" }, { x: "Spinoza is a philosopher.", f: "P(s)" }],
    c: { x: "Spinoza is a rationalist.", f: "R(s)" }, d: [["P", "… is a philosopher"], ["R", "… is a rationalist"], ["s", "Spinoza"]] },
];
// Everyday arguments that go wrong, each reconstructed as a practice example (opened as "ev:k"). k "invalid": a formal fallacy, so
// the Lab finds a counterexample. k "unsound": an informal fallacy reconstructed in the usual textbook way, with the premise it
// needs spelled out (often one you supply, s): the form is valid and the fault is a false premise, which the reader judges.
// term: its glossary entry, where there is one. said: how it sounds in conversation (invented). why: what goes wrong.
const LG_EVERYDAY = [
  { k: "invalid", term: "affirming-consequent", n: "Affirming the consequent", said: "If he liked me, he'd text back. He did text back, so he must like me.",
    rows: [{ x: "If Sam likes me, Sam texts back.", f: "L(s) → T(s)" }, { x: "Sam texts back.", f: "T(s)" }],
    c: { x: "Sam likes me.", f: "L(s)" }, d: [["L","… likes me"],["s","Sam"],["T","… texts back"]],
    why: "A text back fits his liking you, and it fits plenty else too: politeness, boredom, a question he wants answered. The counterexample is the case where the “if” part is false and the “then” part true." },
  { k: "invalid", term: "denying-antecedent", n: "Denying the antecedent", said: "If it was on the news, it's real. It wasn't on the news, so it isn't real.",
    rows: [{ x: "If the story is on the news, the story is real.", f: "O(s) → R(s)" }, { x: "The story is not on the news.", f: "¬O(s)" }],
    c: { x: "The story is not real.", f: "¬R(s)" }, d: [["O","… is on the news"],["s","the story"],["R","… is real"]],
    why: "A story can be real without reaching the news. Denying the “if” part of a conditional says nothing about the “then” part." },
  { k: "invalid", term: "", n: "Undistributed middle", said: "Liars avoid eye contact. Shy people avoid eye contact too, so shy people are basically liars.",
    rows: [{ x: "All liars avoid eye contact.", f: "∀x(L(x) → A(x))" }, { x: "All shy people avoid eye contact.", f: "∀x(S(x) → A(x))" }],
    c: { x: "All shy people are liars.", f: "∀x(S(x) → L(x))" }, d: [["L","… is a liar"],["A","… avoids eye contact"],["S","… is a shy person"]],
    why: "Two groups can share a habit without overlapping at all. Each premise puts one group inside the eye-contact avoiders; neither puts shy people inside the liars." },
  { k: "invalid", term: "", n: "Turning “all” around", said: "Every successful person I know gets up early, so if you get up early you'll be successful.",
    rows: [{ x: "All successful people are early risers.", f: "∀x(S(x) → E(x))" }],
    c: { x: "All early risers are successful people.", f: "∀x(E(x) → S(x))" }, d: [["S","… is a successful person"],["E","… is an early riser"]],
    why: "“All A are B” doesn't turn around: every successful person could rise early while most early risers are not successful." },
  { k: "invalid", term: "hasty-generalization", n: "Hasty generalization", said: "Two delivery drivers have been rude to me, so delivery drivers are rude.",
    rows: [{ x: "Some delivery drivers are rude.", f: "∃x(D(x) ∧ R(x))" }],
    c: { x: "All delivery drivers are rude.", f: "∀x(D(x) → R(x))" }, d: [["D","… is a delivery driver"],["R","… is rude"]],
    why: "A few cases show that some drivers are rude and say nothing about the rest. The counterexample has a rude driver and a polite one." },
  { k: "invalid", term: "", n: "Affirming a disjunct", said: "It's either the battery or the starter. The battery's dead, so the starter's fine.",
    rows: [{ x: "Either the battery is dead or the starter is broken.", f: "D(b) ∨ B(s)" }, { x: "The battery is dead.", f: "D(b)" }],
    c: { x: "The starter is not broken.", f: "¬B(s)" }, d: [["D","… is dead"],["b","the battery"],["B","… is broken"],["s","the starter"]],
    why: "Logic's “or” allows both, and both can be faulty. Only “one or the other, but not both” (⊕) would make this follow." },
  { k: "unsound", term: "false-dilemma", n: "False dilemma", said: "You're either with us or against us. You're not with us, so you're against us.",
    rows: [{ x: "Either Maya is with us or Maya is against us.", f: "W(m) ∨ A(m)" }, { x: "Maya is not with us.", f: "¬W(m)" }],
    c: { x: "Maya is against us.", f: "A(m)" }, d: [["W","… is with us"],["m","Maya"],["A","… is against us"]],
    why: "The form is valid (disjunctive syllogism), so everything rests on P1, and P1 leaves out every position between the two: undecided, partly agreeing, not involved." },
  { k: "unsound", term: "ad-hominem", n: "Ad hominem", said: "Why would I take money advice from Jess? She's been broke before.",
    rows: [{ x: "Anyone who has been broke is a bad source of money advice.", f: "∀x(H(x) → B(x))", s: true }, { x: "Jess has been broke.", f: "H(j)" }],
    c: { x: "Jess is a bad source of money advice.", f: "B(j)" }, d: [["H","… has been broke"],["B","… is a bad source of money advice"],["j","Jess"]],
    why: "Spell out what the attack assumes (P1, supplied) and the argument is valid. The assumption is false: past money trouble doesn't make someone's advice wrong. Judge the advice on its merits." },
  { k: "unsound", term: "slippery-slope", n: "Slippery slope", said: "If you let yourself skip one class, you'll end up skipping all of them, and then you'll fail.",
    rows: [{ x: "If Leo skips one class, Leo skips every class.", f: "S(l) → E(l)" }, { x: "If Leo skips every class, Leo fails the course.", f: "E(l) → F(l)" }],
    c: { x: "If Leo skips one class, Leo fails the course.", f: "S(l) → F(l)" }, d: [["S","… skips one class"],["l","Leo"],["E","… skips every class"],["F","… fails the course"]],
    why: "Valid: if each step held, the chain would carry through. P1 is the weak link, since one missed class rarely leads to missing them all. A slope argument is only as strong as the evidence for each step." },
  { k: "unsound", term: "appeal-authority", n: "Appeal to authority", said: "Kai's a famous footballer and he says this coin will go up, so it will.",
    rows: [{ x: "If Kai says this coin will go up, this coin will go up.", f: "S(k) → W(c)", s: true }, { x: "Kai says this coin will go up.", f: "S(k)" }],
    c: { x: "This coin will go up.", f: "W(c)" }, d: [["S","… says this coin will go up"],["k","Kai"],["W","… will go up"],["c","this coin"]],
    why: "Valid once its assumption (P1, supplied) is spelled out, and that assumption is false: fame in football is no expertise in where a coin's price is going. An expert speaking within their own field is a different case." },
  { k: "unsound", term: "ad-populum", n: "Appeal to popularity", said: "Everybody's on this app, so it must be safe.",
    rows: [{ x: "If everyone uses this app, this app is safe.", f: "∀x U(x) → S(a)", s: true }, { x: "Everyone uses this app.", f: "∀x U(x)" }],
    c: { x: "This app is safe.", f: "S(a)" }, d: [["U","… uses this app"],["S","… is safe"],["a","this app"]],
    why: "Valid as reconstructed, but P1 is false: many people using something is no evidence that it is safe. (P2 is an exaggeration too.)" },
  { k: "unsound", term: "post-hoc", n: "False cause (post hoc)", said: "I wore my lucky socks and we won, so the socks did it.",
    rows: [{ x: "If we won after I wore these socks, these socks made us win.", f: "W → S", s: true }, { x: "We won after I wore these socks.", f: "W" }],
    c: { x: "These socks made us win.", f: "S" }, d: [["W","We won after I wore these socks"],["S","These socks made us win"]],
    why: "Valid as reconstructed; P1 is where it fails. One thing following another doesn't show that the first caused the second." },
];
const LG_KEYS = ["¬", "∧", "∨", "→", "↔", "∀", "∃", "(", ")", ",", "x", "y", "=", "≠", "⊕", "⊥", "⊤", "□", "◇"];
// What each symbol means, for the guide (Logic Lab and the Lab's ? key): symbol, its reading, English that it renders, how it works.
const LG_GUIDE = [
  ["¬", "not", "Socrates is not wise: ¬W(s). It is not the case that P: ¬P.", "True when what follows it is false."],
  ["∧", "and", "P and Q; P but Q; although P, Q: P ∧ Q.", "True when both sides are true."],
  ["∨", "or", "P or Q; either P or Q; P unless Q: P ∨ Q.", "True when at least one side is true, both included."],
  ["⊕", "exclusive or", "P or Q, but not both: P ⊕ Q.", "True when exactly one side is true."],
  ["→", "if … then", "If P, then Q; Q if P; P only if Q: P → Q.", "False only when the left side is true and the right side false. Watch the direction: “P only if Q” is P → Q, while “P if Q” is Q → P."],
  ["↔", "if and only if", "P if and only if Q; P just in case Q: P ↔ Q.", "True when both sides are true or both are false."],
  ["∀x", "for every x", "All men are mortal: ∀x(H(x) → M(x)). No man is a god: ∀x(H(x) → ¬G(x)).", "Goes with →. ∀x(H(x) ∧ M(x)) would say that everything is a mortal man."],
  ["∃x", "there is at least one x", "Some philosophers are rationalists: ∃x(P(x) ∧ R(x)).", "Goes with ∧. ∃x(P(x) → R(x)) is true as soon as one thing isn't a philosopher."],
  ["P", "a capital alone: a sentence", "H: Physicalism is true.", "Stands for a whole statement, true or false."],
  ["F(x)", "a capital with brackets: a predicate", "M(s): Socrates is mortal. L(s, p): Socrates loves Plato.", "Says something of what is in the brackets: one place for a property, two or more for a relation."],
  ["s", "a lowercase letter: a name", "s for Socrates, p for this pain.", "Picks out one particular thing."],
  ["x, y", "variables", "∀x …, ∃y …", "Stand for anything at all; they only mean something under ∀ or ∃."],
  ["=", "is the same thing as", "Tully is Cicero: t = c.", "Identity: two names for one thing."],
  ["≠", "is not the same thing as", "Socrates is not Plato: s ≠ p.", "Short for ¬(s = p)."],
  ["⊥", "contradiction", "", "A sentence false in every case (the falsum)."],
  ["⊤", "always true", "", "A sentence true in every case (the verum)."],
  ["□", "necessarily", "Necessarily, P: □P.", "Modal logic: true if P could not have been false. The Lab reads □ and ◇ but doesn't check them."],
  ["◇", "possibly", "Possibly, P: ◇P.", "True if P could have been true."],
  ["( )", "brackets", "¬(P ∧ Q) denies that both hold; ¬P ∧ Q says P is false and Q true.", "Without brackets, ¬ binds tightest, then ∧, then ∨ and ⊕, then →, then ↔; P → Q → R groups as P → (Q → R)."],
  ["∴", "therefore", "", "Marks the conclusion."],
];
function lgGuideHTML(open) {
  return `<details class="lgguide" id="lgguide"${open ? " open" : ""}><summary>What the symbols mean</summary>
    <dl class="lgglist">${LG_GUIDE.map(([s, r, e, h]) => `<div class="lgg"><dt>${esc(s)}</dt><dd><b>${esc(r)}</b>${e ? `<span class="lgge">${esc(e)}</span>` : ""}<span>${esc(h)}</span></dd></div>`).join("")}</dl>
    <p class="lggnote"><b>Valid and sound.</b> An argument is valid when its conclusion can't be false while every premise is true; the Lab checks that. It is sound when it is valid and every premise is actually true; whether a premise is true is your judgement, so the Lab asks you.</p>
    <p class="lggnote"><b>Typing.</b> Besides the keys you can type -&gt; &lt;-&gt; &amp; | ~ for the connectives, the words forall and exists, or LaTeX such as \\forall and \\to.</p>
    <p class="lggnote"><b>Writing formulas from the words.</b> The Lab reads the sentence patterns logic textbooks teach: all, every, no, some, not all and only; who and that; everything, something, nothing, there is; a name with is, is a, is not, is the same as or a verb; not, and, but, or, either … or, neither … nor, if … then, only if, if and only if, unless; necessarily and possibly. It reads patterns, never meaning, so a sentence it can't break down becomes one letter for the whole sentence. The same word means the same symbol in every premise. Check each formula against what the author meant, and write your own in its place when the words mislead.</p></details>`;
}
let LAB = null; // the argument on the Lab's screen: { id, rows: [{ x, f, s, auto, sug, fb }], c: { x, f, auto, sug, fb }, d: [[symbol, meaning]], field }
function labLoad(id) {
  if (/^(?:ex|ev):/.test(String(id))) {
    const e = (id.startsWith("ev:") ? LG_EVERYDAY : LG_EXAMPLES)[+id.slice(3)]; if (!e) return null;
    return { id, ex: e, rows: e.rows.map((r) => ({ s: false, ...r })), c: { ...e.c }, d: e.d.map((x) => x.slice()) };
  }
  const n = S.notes.get(id); if (!n || n.kind !== "argument") return null;
  const L = n.logic || { f: [], c: "" };
  return { id, rows: (n.premises || []).map((x, j) => ({ x, f: L.f[j] || "", s: L.s ? L.s.includes(j) : /\(mine\)/i.test(x), tv: (L.v || [])[j] || "" })), c: { x: n.conclusion || "", f: L.c || "" }, d: (L.d || []).map((x) => x.slice()) };
}
// Which formulas follow their words: an empty one, or one the same as what the words give. The others are yours, with a suggestion.
function labStart() {
  const items = [...LAB.rows, LAB.c], was = items.map((i) => i.f);
  items.forEach((i) => { i.auto = !String(i.f || "").trim(); });
  labRead(true);
  items.forEach((i) => { if (!i.auto && i.sug && lgSame(i.f, i.sug)) i.auto = true; });
  labRead(false);
  return items.some((i, j) => i.f !== was[j]);
}
// Read every sentence again; a formula that follows its words changes with them. keepD: leave the dictionary as it is.
function labRead(keepD) {
  const items = [...LAB.rows, LAB.c];
  const r = lgwAll(items.map((i) => i.x), items.map((i) => !!i.auto), LAB.d, items.filter((i) => !i.auto).map((i) => i.f), keepD);
  items.forEach((i, j) => { i.sug = r.f[j]; i.fb = r.fb[j]; if (i.auto) i.f = r.f[j]; });
  if (!keepD) LAB.d = r.d;
}
const labKey = (j) => (j === LAB.rows.length ? "c" : String(j));
const labItem = (k) => (k === "c" ? LAB.c : LAB.rows[+k]);
// Is the premise true? Your verdict, unless logic alone settles it.
function lgTvHTML(r, j) {
  const by = lgByLogic(r.f);
  if (by) return `<span class="lgtvq">${by === "t" ? "True by logic alone: no reading of its letters makes it false." : "False by logic alone: no reading of its letters makes it true."}</span>`;
  return `<span class="lgtvq">Is it true?</span><span class="lgtvseg" role="group" aria-label="Is premise ${j + 1} true?">${[["t", "✓ True", "yes"], ["f", "✗ False", "no"], ["", "? Unsure", "open"]]
    .map(([v, l, k]) => `<button type="button" class="lgtvb lgtv-${k}${(r.tv || "") === v ? " on" : ""}" data-lgtv="${j}" data-v="${v}" aria-pressed="${(r.tv || "") === v}">${l}</button>`).join("")}</span>`;
}
// Under each formula: that it follows the words, or what the words give when you've written your own.
function lgFromHTML(it, key) {
  if (!String(it.x || "").trim()) return "";
  const fb = it.fb || [], one = fb.length ? ` ${fb.length === 1 ? `${esc(fb[0])} stands for a whole sentence` : `${esc(fb.join(", "))} stand for whole sentences`} the Lab can't break down.` : "";
  if (it.auto) return one ? `<span class="lgauto">${one.trim()}</span>` : "";
  if (!it.sug || lgSame(it.f, it.sug)) return "";
  return `<span class="lgsug">From the words: <b class="lgsugf">${esc(it.sug)}</b></span> <button type="button" class="btn ghost lguse" data-lguse="${key}">Use this</button>`;
}
function lgDictHTML() {
  return LAB.d.map(([s, m], j) => `<div class="lgdict" data-drow="${j}"><input class="lgds" data-lgds="${j}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(s)}" aria-label="Symbol" maxlength="20"><input class="lgdm" data-lgdm="${j}" value="${esc(m)}" aria-label="What ${esc(s || "it")} stands for" placeholder="What it stands for"><button type="button" class="btn ghost lgdel" data-lgddel="${j}" aria-label="Remove ${esc(s || "this symbol")}">×</button></div>`).join("");
}
// Bring the screen up to date without drawing it again: formulas that follow the words, the lines under them, the dictionary
// (only when you aren't typing in it, so nothing moves under your finger).
function labSync() {
  const items = [...LAB.rows, LAB.c], act = document.activeElement;
  items.forEach((it, j) => {
    const k = labKey(j), f = document.querySelector(`[data-lgf="${k}"]`);
    if (f && it.auto && f !== act && f.value !== it.f) f.value = it.f;
    const rd = document.querySelector(`[data-lgread="${k}"]`); if (rd) rd.innerHTML = lgReadHTML(it.f);
    const fr = document.querySelector(`[data-lgfrom="${k}"]`); if (fr) fr.innerHTML = lgFromHTML(it, k);
    const tv = k !== "c" && document.querySelector(`[data-lgtvrow="${k}"]`); if (tv) { const h = lgTvHTML(it, j); if (tv.innerHTML !== h) tv.innerHTML = h; }
  });
  const box = $("#lgdicts"), sig = JSON.stringify(LAB.d);
  if (box && sig !== LAB.dShown && !(act && act.closest && act.closest("#lgdicts"))) { box.innerHTML = lgDictHTML(); LAB.dShown = sig; }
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
    <section class="group"><div class="label">Everyday arguments that go wrong</div>
      <p class="hint lgevhint">The kind of thing people say every day, set out step by step. Open one and see where it fails.</p>
      ${[["invalid", "Doesn't follow", "The conclusion doesn't follow from the premises, whatever they're about. The Lab shows a counterexample."],
         ["unsound", "Valid, but built on a false premise", "These informal fallacies become valid once the premise they rely on is spelled out; that premise is where they go wrong. Judge it and see whether the argument is sound."]]
        .map(([k, title, hint]) => `<div class="lgevgroup"><div class="crow"><span class="clabel">${title}</span></div><p class="hint">${hint}</p><div class="reflist">${LG_EVERYDAY.map((e, j) => (e.k === k
          ? `<button class="refrow lgev" data-lab="ev:${j}"><span class="rr-n">“${esc(e.said)}”</span><span class="rr-t lgst lg-${k === "invalid" ? "bad" : "maybe"}">${esc(e.n)}</span></button>` : "")).join("")}</div></div>`).join("")}</section>
    <section class="group">${lgGuideHTML(false)}</section>
    <div class="noteacts"><button class="btn" data-truth="-1">Truth table</button><button class="btn ghost" data-recon="1">How to reconstruct an argument</button></div>`;
}
function labView() {
  if (!LAB || LAB.id !== S.labId) {
    LAB = labLoad(S.labId);
    // formulas written from the words on opening are saved, like anything typed
    if (LAB && labStart() && !LAB.ex) { const snap = LAB; clearTimeout(LAB_SAVE.t); LAB_SAVE = { snap, t: setTimeout(() => labFlush(), 400) }; }
  }
  if (!LAB) return `<header class="gl-head"><div><h1>Logic Lab</h1></div></header><p class="empty">This argument isn't in your notes any more.</p>`;
  const n = LAB.ex ? null : S.notes.get(LAB.id), t = n && S.texts.get(n.textId);
  const ev = LAB.ex && LAB.ex.said ? LAB.ex : null;
  const passage = ev ? ev.said : LAB.ex ? LAB.ex.passage : n.passage;
  const where = ev ? `An everyday ${ev.k === "invalid" ? "argument that doesn't follow" : "argument with a false premise"}: ${ev.n}` : LAB.ex ? LAB.ex.from : [t ? t.title : "", n.page ? loc(n.page) : ""].filter(Boolean).join(", ");
  const inAttrs = `autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"`;
  const prem = LAB.rows.map((r, j) => `<div class="lgprem${r.s ? " mine" : ""}" data-row="${j}">
      <div class="lghead"><span class="lgn">P${j + 1}</span><button type="button" class="lgmine" data-lgmine="${j}" aria-pressed="${!!r.s}" aria-label="Premise ${j + 1}: ${r.s ? "supplied by me" : "from the text"}. Tap to change.">${r.s ? "Supplied by me" : "From the text"}</button><button type="button" class="lgdel" data-lgdel="${j}" aria-label="Remove premise ${j + 1}">×</button></div>
      <textarea class="lgx" data-lgx="${j}" rows="1" aria-label="Premise ${j + 1} in words" placeholder="The premise in words">${esc(r.x)}</textarea>
      <input class="lgf" data-lgf="${j}" ${inAttrs} value="${esc(r.f)}" placeholder="Formula" aria-label="Premise ${j + 1} as a formula">
      <p class="lgread" data-lgread="${j}">${lgReadHTML(r.f)}</p><p class="lgfrom" data-lgfrom="${j}">${lgFromHTML(r, String(j))}</p>
      <div class="lgtv" data-lgtvrow="${j}">${lgTvHTML(r, j)}</div></div>`).join("");
  const dict = lgDictHTML(); LAB.dShown = JSON.stringify(LAB.d);
  return `<div class="labscr"><header class="gl-head"><div><h1>Logic Lab</h1><div class="sub">${esc(where)}</div></div>
      <div class="gl-acts">${n && t && t.hasContent && Number.isInteger(n.at) ? `<button class="btn" data-goto-note="${n.at}" data-tid="${esc(n.textId)}">Show in text</button>` : ""}</div></header>
    ${LAB.ex ? `<p class="hint">A practice example: change anything, nothing here is saved.</p>` : ""}
    <section class="group"><div class="label">${ev ? "What you might hear" : "The passage"}</div>${passage ? `<p class="passage lgpass"><span>${esc(passage)}</span></p>` : `<p class="hint">This Argument note has no passage saved with it. Edit the note to add the words it comes from.</p>`}
      ${ev ? `<p class="hint">${ev.k === "invalid" ? "Set out below in plain steps. See what the Lab finds, then open What goes wrong." : "Set out below with the premise it relies on. Judge each premise true or false and watch the Sound verdict, then open What goes wrong."}</p>
      <details class="lgmore lgwhy"><summary>What goes wrong</summary><p>${esc(ev.why)}</p>${ev.term ? `<div class="noteacts"><button type="button" class="btn ghost" data-term="${esc(ev.term)}">${esc(ev.n)} in the glossary</button></div>` : ""}</details>` : ""}</section>
    <section class="group"><div class="label">The argument</div><p class="hint">Write each step in words and the Lab writes its formula. Type in a formula to write your own.</p>
      <div id="lgprems">${prem}</div>
      <div class="lgadds"><button type="button" class="lgadd" data-lgadd="0">+ Premise from the text</button><button type="button" class="lgadd" data-lgadd="1">+ Premise I supplied</button></div>
      <div class="lgprem lgconc"><div class="lghead"><span class="lgn">∴</span><span class="lgclabel">Conclusion</span></div>
      <textarea class="lgx" data-lgx="c" rows="1" aria-label="The conclusion in words" placeholder="The conclusion in words">${esc(LAB.c.x)}</textarea>
      <input class="lgf" data-lgf="c" ${inAttrs} value="${esc(LAB.c.f)}" placeholder="Formula" aria-label="The conclusion as a formula">
      <p class="lgread" data-lgread="c">${lgReadHTML(LAB.c.f)}</p><p class="lgfrom" data-lgfrom="c">${lgFromHTML(LAB.c, "c")}</p></div></section>
    <div class="lgkeys" id="lgkeys" hidden>${LG_KEYS.map((s) => `<button type="button" class="segb lgkey" data-lgkey="${s}" aria-label="Type ${s}">${s}</button>`).join("")}<button type="button" class="segb lgkey" data-lgkey="⌫" aria-label="Delete">⌫</button><button type="button" class="segb lgkey" data-lgguide="1" aria-label="What the symbols mean">?</button></div>
    <section class="group"><div class="label">Does it follow?</div><div id="lgout" aria-live="polite">${lgOutHTML()}</div></section>
    <section class="group"><details class="lgsyms" id="lgsyms"${LAB.symOpen ? " open" : ""}><summary id="lgsymsum">${lgSymSummary()}</summary>
      <p class="hint">What each letter stands for: a capital for a sentence (H) or a predicate (M, as in M(x)), a lowercase letter for a name (s). Change a letter here and the formulas written from the words follow it.</p>
      <div id="lgdicts">${dict}</div><div id="lgmissing">${lgMissingHTML()}</div><div class="lgadds"><button type="button" class="lgadd" data-lgdadd="">+ Add a symbol</button></div></details></section>
    <section class="group">${lgGuideHTML(false)}</section></div>`;
}
// The symbols' fold: how many, and how many the formulas use without saying what they stand for.
function lgSymSummary() {
  const nodes = []; for (const f of [...LAB.rows.map((r) => r.f), LAB.c.f]) { try { if (f.trim()) nodes.push(lgParse(f)); } catch {} }
  const sig = lgSig(nodes), have = new Set(LAB.d.map(([x]) => x.trim()));
  const miss = [...sig.letters, ...sig.preds.keys(), ...sig.names].filter((x) => !have.has(x)).length, k = LAB.d.filter(([x]) => x.trim()).length;
  return `Symbols <span class="lgcount">${k}</span>${miss ? ` <span class="lgmiss">${miss} without a meaning</span>` : ""}`;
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
function lgOutHTML() { LAB.r = null; const body = lgOutBody(); return lgVerdictHTML() + body; }
// The last word: valid or not, sound or not, each in one line with its reason.
function lgVerdictHTML() {
  if (!LAB.rows.length) return "";
  const { valid, sound } = lgSound(LAB.r, lgVerdicts(LAB.rows.map((r) => r.f), LAB.rows.map((r) => r.tv || "")));
  const mark = { yes: "✓", no: "✗", maybe: "?", open: "?", none: "–" };
  return `<div class="lgverdict" role="status"><p><span class="lgvl">Valid</span><b class="lgv lgv-${valid[0]}">${mark[valid[0]]} ${valid[1]}</b></p>
    <p><span class="lgvl">Sound</span><b class="lgv lgv-${sound[0]}">${mark[sound[0]]} ${sound[1]}</b></p><p class="lgvwhy">${esc(sound[2])}</p></div>`;
}
function lgOutBody() {
  const empty = LAB.rows.map((r, j) => (r.f.trim() ? 0 : j + 1)).filter(Boolean);
  if (!LAB.rows.length) return `<p class="hint">Add a premise to begin.</p>`;
  if (empty.length || !LAB.c.f.trim()) return `<p class="hint">Give ${[...empty.map((j) => `premise ${j}`), ...(LAB.c.f.trim() ? [] : ["the conclusion"])].join(", ")} a formula, and the Lab checks whether the conclusion follows.</p>`;
  const r = LAB.r = lgCheck(LAB.rows.map((x) => x.f), LAB.c.f);
  if (r.err) return `<p class="tt-err" role="status">${esc(r.err)}</p>`;
  if (r.mode === "modal") return `<p class="qz-say"><b>Not checked.</b> □ and ◇ need modal logic, which the Lab doesn't check. The formulas are saved as you wrote them.</p>`;
  if (r.mode === "big") return `<p class="qz-say"><b>Not checked.</b> ${esc(r.why)}</p>`;
  const how = { table: "every row of its truth table", monadic: "every kind of domain that matters for one-place predicates, which settles it exactly", bounded: "" }[r.mode];
  const formal = `<div class="lgformal">${r.prem.map((p, j) => `<p><span class="lgn">P${j + 1}</span> ${esc(lgShow(p))}${LAB.rows[j].s ? ` <span class="chip lgminechip">yours</span>` : ""}</p>`).join("")}<p class="lgthen"><span class="lgn">∴</span> ${esc(lgShow(r.concl))}</p></div>`;
  const tt = r.mode === "table" && LAB.rows.every((x) => { try { ttParse(x.f); return true; } catch { return false; } }) && (() => { try { ttParse(LAB.c.f); return true; } catch { return false; } })()
    ? `<div class="noteacts"><button type="button" class="btn ghost" data-lgtt="1">See its truth table</button></div>` : "";
  const fold = `<details class="lgmore"><summary>The argument in symbols</summary>${formal}${tt}</details>`;
  if (!r.ok) return `<p class="qz-say" role="status"><b class="bad">Not valid.</b> Here is a counterexample: a way for every premise to be true and the conclusion false.</p>${lgCxHTML(r.cx)}${fold}`;
  if (!r.exact) return `<p class="qz-say" role="status"><b>No counterexample with up to ${r.upTo} ${r.upTo === 1 ? "thing" : "things"}.</b> ${r.sig.eq || [...r.sig.preds.values()].some((k) => k > 1) ? `With ${r.sig.eq ? "identity" : "relations"} in it, no search of small domains can prove validity` : "Checking every case would take longer than a phone should spend"}, so this is evidence and no proof. A proof, or a counterexample with more things, would settle it.</p>${fold}`;
  if (!r.live) return `<p class="qz-say" role="status"><b>Valid, but only because the premises can never all be true together.</b> They are inconsistent, so nothing can be a counterexample. An argument like this can never be sound.</p>${fold}`;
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
  return `<p class="qz-say" role="status"><b>Valid.</b> No interpretation makes every premise true and the conclusion false (checked over ${how}).${mine.length ? "" : " If the text leaves a premise unstated, add it and mark it as yours."}</p>${need}${fold}`;
}
// Saving as you type: the note changes in memory and in storage without drawing the screen again, so the cursor stays put.
let LAB_SAVE = {};
function labChanged() {
  const out = $("#lgout"); if (out) out.innerHTML = lgOutHTML();
  const miss = $("#lgmissing"); if (miss) miss.innerHTML = lgMissingHTML();
  const sum = $("#lgsymsum"); if (sum) sum.innerHTML = lgSymSummary();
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
  if (keep.some((r) => r.tv)) logic.v = keep.map((r) => r.tv || "");
  if (!logic.d.length) delete logic.d;
  const data = { ...n, premises: keep.map((r) => r.x.trim()), conclusion: LAB.c.x.trim(), updatedAt: Date.now() };
  const any = logic.c || logic.f.some(Boolean) || logic.d || logic.s || logic.v;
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
  if (b.dataset.lgmine !== undefined) {
    const j = +b.dataset.lgmine, it = LAB.rows[j]; if (!it) return true;
    it.s = !it.s; b.setAttribute("aria-pressed", String(it.s)); b.textContent = it.s ? "Supplied by me" : "From the text";
    b.setAttribute("aria-label", `Premise ${j + 1}: ${it.s ? "supplied by me" : "from the text"}. Tap to change.`);
    const card = b.closest(".lgprem"); if (card) card.classList.toggle("mine", it.s);
    labChanged(); return true;
  }
  if (b.dataset.lgtv !== undefined) {
    const it = LAB.rows[+b.dataset.lgtv]; if (!it) return true;
    it.tv = b.dataset.v || "";
    b.parentElement.querySelectorAll("[data-lgtv]").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
    labChanged(); return true;
  }
  if (b.dataset.lgguide) { const g = $("#lgguide"); if (g) { g.open = true; g.scrollIntoView({ block: "start" }); } return true; }
  if (b.dataset.lguse !== undefined) {
    const it = labItem(b.dataset.lguse); if (!it || !it.sug) return true;
    it.f = it.sug; it.auto = true; labRead(false);
    const f = document.querySelector(`[data-lgf="${b.dataset.lguse}"]`); if (f) f.value = it.f;
    labSync(); labChanged(); return true;
  }
  if (b.dataset.lgadd !== undefined) { LAB.rows.push({ x: "", f: "", s: b.dataset.lgadd === "1", auto: true }); labRedraw(); labChanged(); const box = document.querySelector(`[data-lgx="${LAB.rows.length - 1}"]`); if (box) box.focus(); return true; }
  if (b.dataset.lgdel !== undefined) { arm(b, () => { LAB.rows.splice(+b.dataset.lgdel, 1); labRead(false); labRedraw(); labChanged(); }); return true; }
  if (b.dataset.lgdadd !== undefined) { LAB.d.push([b.dataset.lgdadd, ""]); labRedraw(); labChanged(); const box = document.querySelector(`[data-lgdm="${LAB.d.length - 1}"]`) || document.querySelector(`[data-lgds="${LAB.d.length - 1}"]`); if (box) (b.dataset.lgdadd ? box : document.querySelector(`[data-lgds="${LAB.d.length - 1}"]`)).focus(); return true; }
  if (b.dataset.lgddel !== undefined) { LAB.d.splice(+b.dataset.lgddel, 1); labRead(false); labRedraw(); labChanged(); return true; }
  if (b.dataset.lgtt) { truthPanel({ prem: LAB.rows.map((r) => r.f).join("\n"), concl: LAB.c.f }); return true; }
  return false;
}
// typing in the Lab: words, formulas, the dictionary, and the "I supplied this" boxes
document.addEventListener("input", (e) => {
  if (S.screen !== "lab" || !LAB) return;
  const el = e.target, d = el.dataset;
  if (d.lgx !== undefined) {
    // the words changed: a formula that follows them (or an empty one) is written again
    const it = labItem(d.lgx); it.x = el.value; if (!it.f.trim()) it.auto = true;
    labRead(false); labSync();
  } else if (d.lgf !== undefined) {
    // typing a formula makes it yours, unless it comes out the same as the words give
    const it = labItem(d.lgf); it.f = el.value; it.auto = !!el.value.trim() && !!it.sug && lgSame(el.value, it.sug);
    labRead(true); labSync();
  } else if (d.lgds !== undefined || d.lgdm !== undefined) {
    // an entry you change is yours; reworded, it still answers to what it said before, this visit
    const e = LAB.d[+(d.lgds ?? d.lgdm)]; if (!e) return;
    if (d.lgdm !== undefined && !e.k0) e.k0 = lgwEntryKeys(e);
    e[d.lgds !== undefined ? 0 : 1] = el.value; delete e.auto; if (d.lgdm !== undefined) delete e.kind;
    labRead(true); labSync();
  } else return;
  labChanged();
});
// leaving a formula or the dictionary: tidy the dictionary (symbols the Lab added and nothing uses go) once you're out of it
function labSettle() {
  setTimeout(() => {
    if (S.screen !== "lab" || !LAB) return;
    const a = document.activeElement; if (a && a.closest && a.closest("#lgdicts")) return;
    labRead(false); labSync(); labChanged();
  }, 0);
}
document.addEventListener("focusout", (e) => {
  if (S.screen !== "lab" || !LAB || !e.target.dataset) return;
  const d = e.target.dataset; if (d.lgf !== undefined || d.lgds !== undefined || d.lgdm !== undefined) labSettle();
});
// the symbols' fold stays as you left it while the screen is drawn again
document.addEventListener("toggle", (e) => { if (S.screen === "lab" && LAB && e.target.id === "lgsyms") LAB.symOpen = e.target.open; }, true);
// the symbol keys sit under the formula field you're in, and type into it without taking the phone's keyboard away
document.addEventListener("focusin", (e) => {
  if (S.screen !== "lab" || !LAB) return;
  const keys = $("#lgkeys"); if (!keys) return;
  if (e.target.dataset && e.target.dataset.lgf !== undefined) { LAB.field = e.target.dataset.lgf; e.target.after(keys); keys.hidden = false; }
  else if (!e.target.closest || !e.target.closest("#lgkeys")) keys.hidden = true;
});
document.addEventListener("pointerdown", (e) => { if (e.target.closest && e.target.closest(".lgkey")) e.preventDefault(); });
