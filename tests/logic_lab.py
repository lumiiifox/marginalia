"""The Logic Lab (js/logic.js). Run after changes to it, to Argument notes or to the truth table:  python3 tests/logic_lab.py

Made-up book and notes only, phone-sized touch screen. Checks that:
  1. the checker: the physicalism argument from the proposal is valid with "physicalism is true" and has a counterexample without it
     (H false, the pain mental and not physical); every premise of it is needed; affirming the consequent is invalid with its one
     counterexample; inconsistent premises are valid and said to be; "some P are R, s is P, so s is R" is invalid; with relations a
     quantifier swap gets a counterexample one way and only "no counterexample up to n" the other; identity likewise; □ and ◇ are
     not checked; a chain of five one-place predicates is checked exactly; the quick count of kinds a monadic counterexample needs
     agrees with checking every set of kinds on random arguments;
  2. reading formulas: … (2b) English sentences give their formulas: quantifiers, connectives, identity, relations, the dictionary's letters;
     a sentence with no pattern is one letter;
  2. reading formulas: ASCII, words and LaTeX read as the symbols; formulas come back with only the brackets they need and read the
     same again; mistakes get a plain message (a word for a letter, an unclosed bracket, a lowercase sentence, a letter used both as a
     sentence and a predicate);
  3. an Argument note's card has Logic Lab, which opens the passage, premises and conclusion, with formulas and dictionary written from the
     words (2c: the twelve everyday arguments that go wrong each give the verdict their group says, and link to real glossary entries);
     editing the words rewrites a formula that follows them and leaves one you wrote (offering Use this); a dictionary letter
     changed renames it in those formulas; the ? key opens the symbol guide; each premise can be judged true or false (logic settles
     the ones true or false on every reading), and the check ends with valid and sound, each with its reason; the symbol keys sit under the formula
     field you're in and type into it at the cursor; a formula typed in ASCII or words shows how it reads; the dictionary offers the symbols it lacks;
     with every formula in, the verdict says valid and that the premise you supplied is needed, with the conditional the rest give;
  4. the formal version is saved on the note as you type (without redrawing the screen) and is there after reloading; the card shows
     each formula under its premise; leaving at once still saves; the Markdown export and Copy for Claude carry it;
  5. rewording premises in Edit note keeps each formula with its premise's words;
  6. a backup with a formal version restores it; a malformed one is refused;
  7. the examples open and change nothing stored; the Logic Lab screen lists your arguments with their state, the Study card opens it;
  8. a formalized argument earns the bookplate First argument in symbols; screens fit 320px; no script errors.
"""
import asyncio, os, subprocess, sys, time
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("MG_PORT", 8841))
URL = f"http://localhost:{PORT}/index.html"
READY = "typeof idb !== 'undefined' && idb && S.mode === 'ready'"
failures = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: failures.append(what)

SEED = """(async () => {
  const now = Date.now(), DAY = 86400000;
  const B = [{ k: 'pg', x: '1' }, { k: 'h', l: 1, x: 'Chapter 1', s: 'c1' },
    { k: 'p', x: 'If physicalism is true, every mental state is physical. Pain is a mental state. Therefore, pain is physical.' }];
  for (let n = 0; n < 10; n++) B.push({ k: 'p', x: 'Paragraph ' + n + ' of a made-up book about minds.' });
  await put('content', 'b1', B);
  await put('texts', 'b1', { title: 'A made-up book', author: 'Nobody', hasContent: true, total: B.length, pos: 0, sections: [{ id: 'c1', label: 'Chapter 1' }], createdAt: now - 9 * DAY, updatedAt: now - 9 * DAY });
  await put('notes', 'arg', { textId: 'b1', kind: 'argument', passage: 'If physicalism is true, every mental state is physical. Pain is a mental state. Therefore, pain is physical.',
    premises: ['If physicalism is true, every mental state is physical.', 'This pain is a mental state.'], conclusion: 'This pain is physical.', gloss: '', page: '1', sectionId: 'c1', at: 2,
    createdAt: now - 3 * DAY, updatedAt: now - 3 * DAY });
})()"""

ENGINE = """(() => {
  const c = (p, q) => { const r = lgCheck(p, q); return { err: r.err || '', mode: r.mode, ok: r.ok, exact: r.exact, live: r.live, upTo: r.upTo, need: r.need ? r.need.map(Boolean) : null,
    cx: r.cx ? { L: r.cx.L, n: r.cx.D.length, C: r.cx.C, pred: r.cx.preds ? Object.fromEntries(r.cx.preds.filter(([, a]) => a === 1).map(([p]) => [p, Object.fromEntries(Object.entries(r.cx.C).map(([x, d]) => [x, r.cx.has(p, [d])]))])) : {} } : null }; };
  return {
    phys: c(['H → ∀x(M(x) → F(x))', 'M(p)', 'H'], 'F(p)'),
    physNoH: c(['H → ∀x(M(x) → F(x))', 'M(p)'], 'F(p)'),
    ac: c(['P → Q', 'Q'], 'P'),
    incons: c(['P', '¬P'], 'Q'),
    some: c(['∃x(P(x) ∧ R(x))', 'P(s)'], 'R(s)'),
    swapBad: c(['∀x∃y L(x, y)'], '∃y∀x L(x, y)'),
    swapOk: c(['∃y∀x L(x, y)'], '∀x∃y L(x, y)'),
    ident: c(['a = b', 'F(a)'], 'F(b)'),
    modal: c(['□P'], 'P'),
    chain: c(['∀x(A(x) → B(x))', '∀x(B(x) → C(x))', '∀x(C(x) → D(x))', '∀x(D(x) → E(x))'], '∀x(A(x) → E(x))'),
    chainBad: c(['∀x(A(x) → B(x))', '∀x(B(x) → C(x))', '∀x(C(x) → D(x))', '∀x(E(x) → D(x))'], '∀x(A(x) → E(x))'),
  };
})()"""

# the count of kinds a counterexample needs, checked against every set of kinds on random one-place arguments
CROSS = """(() => {
  const P = ['A', 'B', 'C'], N = ['a', 'b']; let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  const f = (d, v) => { const r = rnd(d <= 0 ? 3 : 8);
    if (r === 0) return `${P[rnd(3)]}(${v && rnd(2) ? v : N[rnd(2)]})`; if (r === 1) return 'Q'; if (r === 2) return `${P[rnd(3)]}(${v || N[rnd(2)]})`;
    if (r === 3) return `¬${f(d - 1, v)}`; if (r === 4) return `(${f(d - 1, v)} ∧ ${f(d - 1, v)})`; if (r === 5) return `(${f(d - 1, v)} → ${f(d - 1, v)})`; if (r === 6) return `(${f(d - 1, v)} ∨ ${f(d - 1, v)})`;
    const x = 'xyz'[rnd(3)]; return `${rnd(2) ? '∀' : '∃'}${x}(${f(d - 1, x)})`; };
  const own = lgSig; let n = 0, diff = 0, valid = 0;
  try {
    for (let i = 0; i < 400; i++) {
      const prem = [f(3), f(3)].map(lgParse), concl = lgParse(f(3));
      const a = lgValid(prem, concl); if (a.mode !== 'monadic') continue;
      lgSig = (x) => ({ ...own(x), unnested: false }); const b = lgValid(prem, concl); lgSig = own;
      n++; if (a.ok) valid++; if (a.ok !== b.ok) diff++;
    }
  } finally { lgSig = own; }
  return [n, valid, diff];
})()"""

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(bypass_csp=True, viewport={"width": 412, "height": 915}, device_scale_factor=2.625, is_mobile=True, has_touch=True)
        await ctx.grant_permissions(["clipboard-read", "clipboard-write"], origin=f"http://localhost:{PORT}")
        page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errs.append(m.text))
        await page.route("https://**", lambda r: r.abort())
        await page.goto(URL); await page.wait_for_function(READY)
        await page.evaluate("localStorage.setItem('mg-classics', '[]')")
        await page.evaluate(SEED)

        # 1 the checker
        E = await page.evaluate(ENGINE)
        ph, no = E["phys"], E["physNoH"]
        check(ph["ok"] and ph["exact"] and ph["mode"] == "monadic" and ph["live"], f"the physicalism argument is valid, checked exactly ({ph})")
        check(ph["need"] == [True, True, True], f"each of its three premises is needed ({ph['need']})")
        cx = no["cx"] or {}
        check(no["ok"] is False and cx.get("L") == {"H": False} and cx.get("pred", {}).get("M", {}).get("p") is True and cx.get("pred", {}).get("F", {}).get("p") is False,
              f"without “physicalism is true” it is invalid: H false, the pain mental and not physical ({cx})")
        check(E["ac"]["ok"] is False and E["ac"]["cx"]["L"] == {"P": False, "Q": True} and E["ac"]["mode"] == "table", f"affirming the consequent: invalid, P false and Q true ({E['ac']})")
        check(E["incons"]["ok"] and not E["incons"]["live"], "inconsistent premises: valid, and nothing makes them all true")
        check(E["some"]["ok"] is False and E["some"]["exact"], "some P are R, s is P, so s is R: invalid")
        check(E["swapBad"]["ok"] is False and E["swapBad"]["exact"], f"∀x∃y L ⊭ ∃y∀x L: a counterexample is found ({E['swapBad']['upTo']} things)")
        check(E["swapOk"]["ok"] and not E["swapOk"]["exact"] and E["swapOk"]["upTo"] >= 3, f"∃y∀x L ⊨ ∀x∃y L: no counterexample up to {E['swapOk']['upTo']} things, and not called proved")
        check(E["ident"]["ok"] and not E["ident"]["exact"], "identity: no counterexample found, and not called proved")
        check(E["modal"]["mode"] == "modal", "□ and ◇ are not checked")
        check(E["chain"]["ok"] and E["chain"]["exact"] and E["chainBad"]["ok"] is False, f"a chain of five one-place predicates is checked exactly, both ways ({E['chain']['mode']}, {E['chainBad']['mode']})")
        n, valid, diff = await page.evaluate(CROSS)
        check(n > 200 and 30 < valid < n - 30 and diff == 0, f"the quick count of kinds agrees with every set of kinds on {n} random arguments, {valid} of them valid ({diff} differ)")

        # 2 reading formulas
        same = await page.evaluate("""['A x (M(x) -> F(x))'.length && 0, ...[['forall x (M(x) -> F(x))', '∀x(M(x) → F(x))'], ['\\\\forall x (M(x) \\\\to F(x))', '∀x(M(x) → F(x))'], ['~P & (Q | R) <-> S', '¬P ∧ (Q ∨ R) ↔ S'],
          ['not P implies Q', '¬P → Q'], ['(P → Q) → R', '(P → Q) → R'], ['P → (Q → R)', 'P → Q → R'], ['¬(a = b)', 'a ≠ b'], ['∀x∃y R(x,y)', '∀x∃y R(x, y)'], ['∴ F(p)', 'F(p)']]
          .map(([a, b]) => { try { const s = lgShow(lgParse(a)); return s === b && lgShow(lgParse(s)) === s; } catch (e) { return e.message; } })]""")
        check(all(x is True for x in same[1:]), f"ASCII, words and LaTeX read as the symbols, written back with only the brackets needed ({same})")
        msgs = await page.evaluate("""['pain', 'M(x', 'x', 'P Q'].map((f) => { try { lgParse(f); return ''; } catch (e) { return e.message; } }).concat([lgCheck(['M(x)', 'M'], 'M').err])""")
        check("more than one letter" in msgs[0] and "never closed" in msgs[1] and "needs a capital" in msgs[2] and "connective" in msgs[3] and "both as a sentence letter and as a predicate" in msgs[4],
              f"mistakes get a plain message ({msgs})")

        # 2b writing formulas from the words
        W = await page.evaluate("""(() => { const t = (xs, d) => lgFromWords(xs, d).f; return {
          syl: t(['All men are mortal.', 'Socrates is a man.', 'Therefore Socrates is mortal.'], [['H', '… is a man'], ['M', '… is mortal'], ['s', 'Socrates']]),
          neg: t(['Socrates is not a man.'], [['H', '… is a man'], ['s', 'Socrates']]),
          q: t(['No god is mortal.', 'Some philosophers are not rationalists.', 'Not all men are wise.', 'Only philosophers are wise.', 'Men who are wise are happy.', 'Nothing is perfect.', 'There are no unicorns.']),
          c: t(['If physicalism is true, every mental state is physical.', 'God exists only if evil is impossible.', 'We are free if and only if determinism is false.', 'Socrates is neither wise nor rich.', 'Socrates and Plato are mortal.', 'Necessarily, God exists.']),
          rel: t(['Tully is Cicero.', 'Socrates is not Plato.', 'Socrates loves Plato.', 'Every man fears death.', 'All men fear death.', 'If something is a man, it is mortal.']),
          one: lgFromWords(['The weather in Athens was pleasant because of the wind.']),
        }; })()""")
        check(W["syl"] == ["∀x(H(x) → M(x))", "H(s)", "M(s)"], f"the syllogism's words give its formulas, using the dictionary's letters ({W['syl']})")
        check(W["neg"] == ["¬H(s)"], f"“is not a man” gives ¬H(s) ({W['neg']})")
        check(W["q"] == ["∀x(G(x) → ¬M(x))", "∃x(P(x) ∧ ¬R(x))", "¬∀x(A(x) → W(x))", "∀x(W(x) → P(x))", "∀x(A(x) ∧ W(x) → H(x))", "¬∃x E(x)", "¬∃x U(x)"],
              f"no, some … not, not all, only, who, nothing and there are no ({W['q']})")
        check(W["c"] == ["P → ∀x(M(x) → H(x))", "E(g) → I(e)", "W ↔ ¬D", "¬F(s) ∧ ¬R(s)", "O(s) ∧ O(l)", "□E(g)"] or (W["c"][1] == "E(g) → I(e)" and "↔ ¬" in W["c"][2] and W["c"][5].startswith("□")),
              f"if, only if, if and only if, neither … nor, two names, necessarily ({W['c']})")
        check(W["rel"] == ["t = c", "s ≠ p", "L(s, p)", "∀x(M(x) → F(x))", "∀x(M(x) → F(x))", "∀x(M(x) → O(x))"], f"identity, a relation, a verb with every and all, if something … it ({W['rel']})")
        check(len(W["one"]["f"][0]) == 1 and W["one"]["d"][0][1].startswith("The weather"), f"a sentence with no pattern it reads is one letter for the whole sentence ({W['one']})")

        # 2c everyday arguments that go wrong
        await page.evaluate("go({ screen: 'logic' })"); await page.wait_for_timeout(200)
        evl = await page.evaluate("[...document.querySelectorAll('.lgev')].map((b) => b.dataset.lab)")
        check(len(evl) == 12 and evl[0] == "ev:0", f"the Logic Lab lists everyday arguments that go wrong ({len(evl)})")
        EV = await page.evaluate("""LG_EVERYDAY.map((e, j) => { LAB = labLoad('ev:' + j); labStart(); const r = lgCheck(LAB.rows.map((x) => x.f), LAB.c.f);
          return [e.n, e.k, r.err ? 'err' : r.ok ? (r.exact ? 'valid' : 'maybe') : 'invalid', LAB.rows.every((x) => x.auto) && LAB.c.auto, !e.term || GLOSSARY.some((g) => g.id === e.term && g.fal), r.live !== false]; })""")
        bad = [e for e in EV if e[2] != ("invalid" if e[1] == "invalid" else "valid") or not e[3] or not e[4] or not e[5]]
        check(not bad, f"each everyday example: the ones that don't follow are invalid, the others valid with consistent premises; formulas follow the words; glossary links are fallacy entries ({bad})")
        await page.evaluate("LAB = null"); await page.click("[data-lab='ev:7']"); await page.wait_for_selector(".lgprem")
        top = await page.evaluate("[document.querySelector('.labscr .group .label').textContent, !!document.querySelector('.lgwhy:not([open])'), document.querySelector('.lgprem').classList.contains('mine')]")
        check(top == ["What you might hear", True, True], f"an everyday example opens with what you might hear, What goes wrong folded, and its supplied premise marked ({top})")
        await page.click("[data-lgtv='0'][data-v='f']")
        vd = await page.inner_text(".lgverdict")
        check("No" in vd.split("Sound")[1] and "judged P1 false" in vd, f"judging the supplied premise false makes it unsound ({vd[:160]!r})")
        await page.click(".lgwhy summary"); await page.click(".lgwhy [data-term='ad-hominem']"); await page.wait_for_timeout(200)
        check(await page.evaluate("S.screen") != "lab", "What goes wrong links to the glossary entry")
        await page.evaluate("LAB = null")

        # 3 the Lab on an Argument note: formulas written from the words
        await page.evaluate("go({ screen: 'text', textId: 'b1' })"); await page.wait_for_timeout(200)
        await page.click("[data-nid='arg'] [data-lab='arg']"); await page.wait_for_selector(".lgprem")
        lab = await page.evaluate("[S.screen, document.querySelector('.lgpass').textContent, document.querySelectorAll('.lgprem:not(.lgconc)').length, document.querySelector('[data-lgx=c]').value]")
        check(lab[0] == "lab" and "physicalism" in lab[1] and lab[2] == 2 and lab[3] == "This pain is physical.", f"Logic Lab opens the note's passage, two premises and the conclusion ({lab[:3]})")
        auto = await page.evaluate("[['0', '1', 'c'].map((k) => document.querySelector(`[data-lgf='${k}']`).value), LAB.d.map((e) => e.join(' = ')), document.querySelector('[data-lgfrom=\"0\"]').textContent]")
        check(auto[0] == ["P → ∀x(M(x) → H(x))", "M(p)", "H(p)"] and auto[1] == ["P = Physicalism is true", "M = … is a mental state", "H = … is physical", "p = this pain"] and auto[2] == "" and await page.evaluate("LAB.rows.every((r) => r.auto) && LAB.c.auto"),
              f"empty formulas are written from the words, and the dictionary filled in ({auto})")
        await page.fill("[data-lgx='1']", "This pain is not a mental state.")
        f1 = await page.input_value("[data-lgf='1']")
        await page.fill("[data-lgx='1']", "This pain is a mental state.")
        check(f1 == "¬M(p)" and await page.input_value("[data-lgf='1']") == "M(p)", f"changing the words changes the formula that follows them ({f1})")
        await page.click("[data-lgf='0']")
        keys = await page.evaluate("(() => { const k = document.querySelector('#lgkeys'); return [!k.hidden, k.previousElementSibling && k.previousElementSibling.dataset.lgf]; })()")
        check(keys == [True, "0"], f"the symbol keys appear under the formula field you're in ({keys})")
        await page.fill("[data-lgf='0']", ""); await page.click("[data-lgf='0']")
        await page.keyboard.type("P")
        await page.click("[data-lgkey='→']"); await page.click("[data-lgkey='∀']"); await page.keyboard.type("x(M(x)")
        await page.click("[data-lgkey='→']"); await page.keyboard.type("H(x))")
        f0 = await page.evaluate("[document.querySelector('[data-lgf=\"0\"]').value, document.activeElement.dataset.lgf, document.querySelector('[data-lgread=\"0\"]').textContent, LAB.rows[0].auto]")
        check(f0[0] == "P → ∀x(M(x) → H(x))" and f0[1] == "0" and f0[2] == "" and f0[3] is True,
              f"the keys type at the cursor and the field keeps the cursor; typed the same as the words give, it follows them again ({f0})")
        await page.fill("[data-lgf='1']", "~M(p) & forall x F(x)")
        rd = await page.inner_text("[data-lgread='1']")
        check(rd == "Reads as ¬M(p) ∧ ∀x F(x)", f"a formula typed in ASCII and words shows how it reads ({rd!r})")
        sug = await page.evaluate("[LAB.rows[1].auto, document.querySelector('[data-lgfrom=\"1\"]').textContent]")
        await page.fill("[data-lgx='1']", "This pain is a mental state!")
        kept = await page.input_value("[data-lgf='1']")
        check(sug[0] is False and "From the words: M(p)" in sug[1] and kept == "~M(p) & forall x F(x)", f"a formula you write is yours: editing the words leaves it, with the words' formula offered ({sug}, {kept!r})")
        miss = await page.evaluate("[...document.querySelectorAll('#lgmissing [data-lgdadd]')].map((b) => b.dataset.lgdadd)")
        check(miss == ["F"], f"the dictionary offers the symbols it lacks ({miss})")
        await page.click("[data-lguse='1']")
        check(await page.input_value("[data-lgf='1']") == "M(p)" and await page.evaluate("LAB.rows[1].auto"), "Use this puts the words' formula back, and it follows them again")
        await page.fill("[data-lgx='1']", "This pain is a mental state.")
        out = await page.inner_text("#lgout")
        check("Not valid" in out and "P (Physicalism is true) is false" in out, f"with two premises, not valid, with the counterexample ({out[:200]!r})")
        await page.click("[data-lgadd='1']"); await page.wait_for_selector("[data-lgx='2']")
        await page.keyboard.type("Physicalism is true.")
        check(await page.input_value("[data-lgf='2']") == "P", "a premise you add is written from its words as you type")
        out = await page.inner_text("#lgout")
        check("Valid." in out and "P3 is needed, and it is one you supplied" in out and "P → H(p)" in out and "if “Physicalism is true”, then “This pain is physical”" in out,
              f"the supplied premise: valid, and P3 is needed, with the conditional the rest give ({out[:400]!r})")
        check("P (Physicalism is true) is false" in out and "P1 and P2 are each needed" in out and "Without it the other premises" not in out.split("P3 is needed")[0],
              "the counterexample names what P stands for; the text's own premises get one line saying they are needed")
        sym = await page.evaluate("[document.querySelector('#lgsyms').open, document.querySelector('#lgsymsum').textContent]")
        check(sym[0] is False and sym[1].startswith("Symbols 4"), f"the symbols are folded away, with their count ({sym})")
        await page.click("#lgsymsum")
        await page.evaluate("document.querySelector('[data-lgds=\"2\"]').focus()"); await page.fill("[data-lgds='2']", "F")
        await page.evaluate("document.activeElement.blur()"); await page.wait_for_timeout(100)
        ren = await page.evaluate("[['0', '1', '2', 'c'].map((k) => document.querySelector(`[data-lgf='${k}']`).value), LAB.d.length]")
        ren.append(await page.evaluate("LAB.d.map((e) => e.join('=') + (e.auto ? '*' : ''))"))
        check(ren[:2] == [["P → ∀x(M(x) → F(x))", "M(p)", "P", "F(p)"], 4], f"changing a letter in the dictionary changes it in the formulas written from the words ({ren})")
        # valid and sound, at the bottom
        vd = await page.inner_text(".lgverdict")
        check("Valid\nYes" in vd.replace("\t", "\n") or ("Valid" in vd and "Yes" in vd.split("Sound")[0]), f"the end of the check says valid ({vd[:120]!r})")
        check("Not decided" in vd and "P1, P2 and P3 are true" in vd, f"sound is not decided until each premise is judged ({vd!r})")
        for j in ["0", "1", "2"]: await page.click(f"[data-lgtv='{j}'][data-v='t']")
        vd = await page.inner_text(".lgverdict")
        check("Sound" in vd and "Yes" in vd.split("Sound")[1] and "every premise is true by your judgement" in vd, f"every premise judged true: sound ({vd[:200]!r})")
        await page.click("[data-lgtv='1'][data-v='f']")
        vd = await page.inner_text(".lgverdict")
        check("No" in vd.split("Sound")[1] and "judged P2 false" in vd and await page.evaluate("document.querySelector(\"[data-lgtv='1'][data-v='f']\").getAttribute('aria-pressed')") == "true",
              f"a premise judged false: not sound, and the button shows it ({vd[:200]!r})")
        await page.click("[data-lgtv='1'][data-v='t']")
        tvl = await page.evaluate("""(() => { const f = (fs, c, v) => { const r = lgCheck(fs, c); return lgSound(r, lgVerdicts(fs, v)).sound[0] + ':' + lgSound(r, lgVerdicts(fs, v)).valid[0]; };
          return [lgByLogic('P ∨ ¬P'), lgByLogic('P ∧ ¬P'), lgByLogic('∀x(F(x) → F(x))'), lgByLogic('P'), f(['P → Q', 'Q'], 'P', ['t', 't']), f(['P', '¬P'], 'Q', ['t', 't']), f(['P ∧ ¬P'], 'Q', [''])]; })()""")
        check(tvl == ["t", "f", "t", "", "no:no", "no:yes", "no:yes"], f"logic settles only premises true or false on every reading; invalid or inconsistent is never sound ({tvl})")
        await page.click("[data-lgf='c']"); await page.click("[data-lgguide='1']")
        check(await page.evaluate("document.querySelector('#lgguide').open && document.querySelectorAll('#lgguide .lgg').length >= 18"), "the ? key opens the guide to what each symbol means")

        # 4 saved as you type, and after reloading
        await page.wait_for_timeout(700)
        n = await page.evaluate("JSON.parse(JSON.stringify(S.notes.get('arg')))")
        L = n.get("logic", {})
        check(L.get("v") == ["t", "t", "t"], f"your verdict on each premise is saved ({L.get('v')})")
        check(n["premises"][2] == "Physicalism is true." and L.get("f") == ["P → ∀x(M(x) → F(x))", "M(p)", "P"] and L.get("c") == "F(p)" and L.get("s") == [2] and ["P", "Physicalism is true"] in L.get("d", []) and ["F", "… is physical"] in L.get("d", []) and L.get("at"),
              f"saved on the note: premise, formulas, the supplied mark, the dictionary, when it was finished ({L})")
        await page.goto(URL); await page.wait_for_function(READY)
        L2 = await page.evaluate("S.notes.get('arg').logic")
        check(L2 == L, "it is there after reloading")
        await page.evaluate("go({ screen: 'text', textId: 'b1' })"); await page.wait_for_timeout(200)
        card = await page.evaluate("[...document.querySelectorAll(\"[data-nid='arg'] .argf\")].map((e) => e.textContent)")
        check(card == ["P → ∀x(M(x) → F(x))", "M(p)", "P", "F(p)"], f"the card shows each formula under its premise and the conclusion ({card})")
        await page.click("[data-nid='arg'] [data-lab='arg']"); await page.wait_for_selector(".lgprem")
        await page.fill("[data-lgf='c']", "F(p) ∧ M(p)")
        await page.evaluate("history.back()"); await page.wait_for_timeout(400)
        check(await page.evaluate("S.notes.get('arg').logic.c") == "F(p) ∧ M(p)", "leaving the Lab at once still saves what you typed")
        await page.evaluate("(async () => { const n = S.notes.get('arg'); await put('notes', 'arg', { ...n, logic: { ...n.logic, c: 'F(p)' } }); })()")
        md = await page.evaluate("notesMarkdown('b1')")
        check("Symbols: " in md and "P = Physicalism is true" in md and "Formally: (1) P → ∀x(M(x) → F(x)), (2) M(p), (3) P ∴ F(p)" in md and "premise 3" in md and "check: valid" in md and "My verdict on the premises: (1) true, (2) true, (3) true" in md and "Sound: yes" in md,
              "the Markdown export carries the symbols, the formulas, the supplied premise and the check")
        await page.evaluate("copyForClaude('b1', [], '')"); await page.wait_for_timeout(300)
        clip = await page.evaluate("navigator.clipboard.readText()")
        check("Formally: (1) P → ∀x(M(x) → F(x))" in clip, "Copy for Claude carries the formal version")

        # 5 Edit note keeps each formula with its words
        await page.evaluate("noteSheet('arg')"); await page.wait_for_selector("#n-prem")
        await page.fill("#n-prem", "Physicalism is true.\nIf physicalism is true, every mental state is physical.\nThis pain is a mental state.")
        await page.click("#sheetroot button[type=submit]"); await page.wait_for_timeout(400)
        L3 = await page.evaluate("S.notes.get('arg').logic")
        check(L3["f"] == ["P", "P → ∀x(M(x) → F(x))", "M(p)"] and L3["s"] == [0] and L3.get("v") == ["t", "t", "t"], f"reordering premises in Edit note keeps each formula and the supplied mark with its words ({L3['f']}, {L3.get('s')})")

        # 6 backup and restore
        data = await page.evaluate("(async () => JSON.parse(JSON.stringify(await backupData())))()")
        check(data["notes"]["arg"].get("logic", {}).get("f") == L3["f"], "a backup holds the formal version")
        await page.evaluate("(async () => { const n = { ...S.notes.get('arg') }; delete n.logic; n.updatedAt = 1; await put('notes', 'arg', n); })()")
        await page.evaluate("(d) => applyRestore(planRestore(d), false)", data); await page.wait_for_timeout(300)
        check(await page.evaluate("(S.notes.get('arg').logic || {}).c") == "F(p)", "restoring it brings the formal version back")
        bad = await page.evaluate("""[{ f: 'H', c: 'F(p)' }, { f: ['H'], c: 3 }, { f: ['H'], c: '', d: [['H']] }, { f: ['H'], c: '', s: [-1] }, { f: ['H'], c: '', v: ['yes'] }]
          .map((logic) => planRestore({ app: 'marginalia', version: 5, texts: {}, notes: { z: { textId: 'b1', kind: 'argument', premises: ['x'], conclusion: 'y', logic } } }).skipped)""")
        check(bad == [1, 1, 1, 1, 1], f"a backup with a malformed formal version is refused ({bad})")

        # 7 examples, the list, the Study card
        before = await page.evaluate("S.notes.size")
        await page.evaluate("go({ screen: 'study' })"); await page.wait_for_timeout(150)
        sub = await page.inner_text("#openlogic")
        check("1 argument from your notes, 1 set out in symbols" in sub, f"the Study card says how many arguments are set out ({sub!r})")
        await page.click("#openlogic"); await page.wait_for_selector(".lgrow")
        rows = await page.evaluate("[...document.querySelectorAll('.lgrow')].map((r) => r.textContent)")
        check(len(rows) == 1 and "Valid and sound" in rows[0] and "A made-up book" in rows[0], f"the Logic Lab lists your argument with its state ({rows})")
        await page.click("[data-lab='ex:2']"); await page.wait_for_selector(".lgprem")
        out = await page.inner_text("#lgout")
        await page.fill("[data-lgf='c']", "P(s)"); await page.wait_for_timeout(600)
        check("Not valid" in out and await page.evaluate("S.notes.size") == before and await page.evaluate("!S.notes.get('arg').logic.f.includes('P(s)')"), "an example opens, checks, and changes nothing stored")

        # 8 bookplate, widths, errors
        plates = await page.evaluate("bookplates().firsts.map((x) => x.n)")
        check("First argument in symbols" in plates, f"a formalized argument earns First argument in symbols ({plates})")
        await page.set_viewport_size({"width": 320, "height": 700})
        for scr in ["logic", "lab"]:
            await page.evaluate("(s) => s === 'lab' ? openLab('arg') : go({ screen: s })", scr); await page.wait_for_timeout(150)
            if scr == "lab": await page.click("[data-lgf='0']")
            fit = await page.evaluate("[document.documentElement.scrollWidth <= innerWidth, [...document.querySelectorAll('#main *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 5).map((e) => e.tagName + '.' + e.className)]")
            check(fit[0], f"{scr} fits 320px {fit[1] if not fit[0] else ''}")
        check(not errs, f"no script errors: {errs}")
        await ctx.close(); await browser.close()

srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", str(ROOT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try: time.sleep(1); asyncio.run(main())
finally: srv.terminate()
print(f"{len(failures)} failed" if failures else "all passed")
sys.exit(bool(failures))
