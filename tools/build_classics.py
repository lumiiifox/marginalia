"""Builds the classics that come with Marginalia (data/books/<id>.json and <id>.jpg), mostly from Standard Ebooks editions.

    python3 tools/build_classics.py            # every book in BOOKS
    python3 tools/build_classics.py ID ...     # only these

Standard Ebooks editions are public domain in the US, and their editors' work is dedicated to the public domain (CC0). Only
works that are also public domain in Canada go here: the author and any translator died in 1971 or earlier. The source
repositories (github.com/standardebooks/...) and the League Spartan font for covers (SIL Open Font License) are cloned into
tests/.cache, which git ignores. Needs git and Playwright with Chromium. The Gutenberg HTML converters use lxml.

For each book: takes the XHTML of the work itself (no title page, imprint, colophon or uncopyright), keeps only the endnotes
those files refer to and numbers them from 1, makes note references superscript numbers, dialogue tables "Speaker: words"
paragraphs, a chapter's number and title one heading, and verse line breaks " / ". Then runs the app's own domToBlocks,
finalize, makeSections and guessLang in a browser, as importing an EPUB does. The cover is the edition's own, drawn at the size
the app keeps covers; a book taken from a larger volume gets the volume's art with its own title, set as Standard Ebooks sets it.
A work Standard Ebooks hasn't produced comes from a Project Gutenberg EPUB of a public-domain translation (`epub_source`: kept in
tests/.cache/gutenberg, fetched from gutenberg.org when missing; its page numbers become page breaks and its footnotes endnotes),
or from a plain-text or HTML transcription of one (`text`: a git
repository and file, with a converter here that drops the transcription's license header and footer, finds the headings,
turns its starred footnotes into numbered ones and straight quotes and spaced hyphens into curly quotes and dashes), and
gets a cover drawn here. After building, add a new book's id to CLASSICS in js/boot.js.
"""
import asyncio, base64, json, re, subprocess, sys, time
from pathlib import Path
from playwright.async_api import async_playwright

APP = Path(__file__).resolve().parent.parent
CACHE = APP / "tests" / ".cache"
SE = CACHE / "se"
TEXTS = CACHE / "texts"
FONT = CACHE / "league-spartan" / "fonts" / "webfonts"
OUT = APP / "data" / "books"
PORT = 8821

# repo: github.com/standardebooks/<repo>. files: the XHTML files to take, in order (default: the whole spine but the
# front and back matter). cover: a title for a cover drawn here, when the edition's own cover names the larger volume.
# drop: CSS selectors for parts of those files left out (the Republic leaves out Jowett's book-length Introduction and Analysis,
# and with it the heading that only told the dialogue from the introduction).
BOOKS = [
    dict(id="classic-seneca-dialogues", repo="seneca_dialogues_aubrey-stewart", files=None,
         text=dict(title="Dialogues", author="Seneca", edition="trans. Aubrey Stewart", year="2016", publisher="Standard Ebooks")),
    dict(id="classic-aurelius-meditations", repo="marcus-aurelius_meditations_george-long", files=None,
         text=dict(title="Meditations", author="Marcus Aurelius", edition="trans. George Long", year="2014", publisher="Standard Ebooks")),
    dict(id="classic-machiavelli-prince", repo="niccolo-machiavelli_the-prince_w-k-marriott", files=None,
         text=dict(title="The Prince", author="Niccolò Machiavelli", edition="trans. W. K. Marriott", orig="1532", year="2014", publisher="Standard Ebooks")),
    dict(id="classic-james-pragmatism", repo="william-james_pragmatism", files=None,
         text=dict(title="Pragmatism", author="William James", orig="1907", year="2023", publisher="Standard Ebooks")),
    dict(id="classic-wilde-dorian-gray", repo="oscar-wilde_the-picture-of-dorian-gray", files=None,
         text=dict(title="The Picture of Dorian Gray", author="Oscar Wilde", edition="expanded 1891 novel", orig="1890", year="2014", publisher="Standard Ebooks")),
    # Burke (died 1797): the Inquiry (1757) in vol. I of The Works of the Right Honourable Edmund Burke (London: John C. Nimmo, 1887),
    # Gutenberg 15043; cover drawn here. Schopenhauer (died 1860): Studies in Pessimism, selected and translated by T. Bailey Saunders
    # (1860–1928), London 1891, Gutenberg 10732; cover drawn here. Lovecraft (died 1937): "The Call of Cthulhu", Weird Tales, February
    # 1928, the Standard Ebooks text (from that printing); cover adapted from Standard Ebooks' Short Fiction cover, Arnold Böcklin,
    # The Sacred Grove (1882). All public domain in the US (published before 1931) and in Canada (died before 1972).
    dict(id="classic-burke-sublime", text_source=dict(repo="https://github.com/GITenberg/The-Works-of-the-Right-Honourable-Edmund-Burke-Vol.-01--of-12-_15043",
         file="15043-h/15043-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="burke_sublime"),
         cover=dict(title="On the Sublime and Beautiful", size=31, art_repo="clark-ashton-smith_short-fiction", credit="Henry Fuseli, The Nightmare (1781)"), text=dict(title="A Philosophical Inquiry into the Origin of Our Ideas of the Sublime and Beautiful", author="Edmund Burke", edition="Works, vol. I (London: John C. Nimmo, 1887)", publisher="Project Gutenberg", orig="1757")),
    dict(id="classic-schopenhauer-pessimism", text_source=dict(repo="https://github.com/GITenberg/The-Essays-of-Arthur-Schopenhauer--Studies-in-Pessimism_10732",
         file="10732-8.txt", encoding="latin-1", source_name="Project Gutenberg", convert="schopenhauer_pessimism"),
         cover=dict(title="Studies in Pessimism", size=35, art_repo="edgar-allan-poe_poetry", credit="Odilon Redon, Melancholy (1876)"), text=dict(title="Studies in Pessimism", author="Arthur Schopenhauer", edition="trans. T. Bailey Saunders", publisher="Project Gutenberg", orig="1851")),
    dict(id="classic-lovecraft-cthulhu", repo="h-p-lovecraft_short-fiction", files=["the-call-of-cthulhu"], cover=dict(title="The Call of Cthulhu", size=35),
         text=dict(title="The Call of Cthulhu", author="H. P. Lovecraft", edition="text of the Weird Tales printing, February 1928", orig="1928", year="2022", publisher="Standard Ebooks")),
    dict(id="classic-mckay-harlem", text_source=dict(repo="https://github.com/GITenberg/Harlem-Shadows-The-Poems-of-Claude-McKay_64989",
         file="64989-h/64989-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="harlem_shadows"),
         cover=dict(title="Harlem Shadows", size=35, art_repo="lord-dunsany_the-gods-of-pegana", credit="Joseph Stella, Battle of Lights, Coney Island (1913)"), text=dict(title="Harlem Shadows", author="Claude McKay", edition="1922 collection", publisher="Project Gutenberg", orig="1922")),
    dict(id="classic-eliot-sacred", text_source=dict(repo="https://github.com/GITenberg/The-Sacred-Wood-Essays-on-Poetry-and-Criticism_57795",
         file="57795-h/57795-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="sacred_wood"),
         cover=dict(title="The Sacred Wood", size=35, art_repo="matthew-arnold_culture-and-anarchy", credit="Pierre Puvis de Chavannes, The Sacred Grove, Beloved of the Arts and the Muses (1884–1889)"), text=dict(title="The Sacred Wood", author="T. S. Eliot", edition="Essays on Poetry and Criticism", publisher="Project Gutenberg", orig="1920")),
    dict(id="classic-nietzsche-dawn", text_source=dict(repo="https://github.com/GITenberg/The-Dawn-of-Day_39955",
         file="39955-h/39955-h.html", encoding="utf-8", source_name="Project Gutenberg", convert="dawn_of_day"),
         cover=dict(title="The Dawn of Day", size=35, art_repo="friedrich-nietzsche_thus-spake-zarathustra_thomas-common", credit="Albert Bierstadt, Sunrise on the Matterhorn (after 1875)"), text=dict(title="The Dawn of Day", author="Friedrich Nietzsche", edition="trans. J. M. Kennedy", publisher="Project Gutenberg", orig="1881")),
    dict(id="classic-sophocles-antigone", repo="sophocles_antigone_francis-storr", files=None, heading_file="antigone",
         text=dict(title="Antigone", author="Sophocles", edition="trans. Francis Storr", year="2025", publisher="Standard Ebooks")),
    dict(id="classic-lucretius-nature", text_source=dict(repo="https://github.com/GITenberg/On-the-Nature-of-Things_785", file="785-h/785-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="lucretius-nature"),
         cover=dict(title="Of the Nature of Things", size=32, art_repo="arthur-machen_short-fiction", credit="Arnold Böcklin, Idyll (Pan Amidst Columns) (1875)"),
         text=dict(title="Of the Nature of Things", author="Titus Lucretius Carus", edition="trans. William Ellery Leonard", publisher="Project Gutenberg")),
    dict(id="classic-douglass-narrative", repo="frederick-douglass_narrative-of-the-life-of-frederick-douglass", files=None,
         text=dict(title="Narrative of the Life of Frederick Douglass", author="Frederick Douglass", orig="1845", year="2020", publisher="Standard Ebooks")),
    dict(id="classic-stevenson-jekyll", repo="robert-louis-stevenson_the-strange-case-of-dr-jekyll-and-mr-hyde", files=None,
         text=dict(title="The Strange Case of Dr. Jekyll and Mr. Hyde", author="Robert Louis Stevenson", orig="1886", year="2015", publisher="Standard Ebooks")),
    dict(id="classic-gilman-wallpaper", text_source=dict(repo="https://github.com/GITenberg/The-Yellow-Wallpaper_1952", file="1952-h/1952-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="gilman-wallpaper"),
         cover=dict(title="The Yellow Wallpaper", size=32, art_repo="charlotte-perkins-gilman_women-and-economics", credit="Edgar Degas, Sulking (1870)"), parts=True,
         text=dict(title="The Yellow Wallpaper", author="Charlotte Perkins Gilman", orig="1892", publisher="Project Gutenberg")),
    dict(id="classic-stoker-dracula", repo="bram-stoker_dracula", files=None, unwrap="section > blockquote",
         text=dict(title="Dracula", author="Bram Stoker", orig="1897", year="2014", publisher="Standard Ebooks")),
    dict(id="classic-burnet-early", text_source=dict(repo="https://github.com/GITenberg/Early-Greek-philosophy_67097", file="67097-h/67097-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="burnet-early"),
         cover=dict(title="Early Greek Philosophy", size=32, art_repo="epictetus_short-works_george-long", credit="Lawrence Alma-Tadema, A Reading from Homer (1885)"),
         text=dict(title="Early Greek Philosophy", author="John Burnet", edition="second edition (1908)", orig="1892", publisher="Project Gutenberg")),
    dict(id="classic-augustine-confessions", text_source=dict(repo="https://github.com/GITenberg/The-Confessions-of-St.-Augustine_3296",
         file="3296-h/3296-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="augustine_confessions"),
         cover=dict(title="Confessions", size=40, art_repo="augustine-of-hippo_the-city-of-god_marcus-dods_george-wilson_j-j-smith", credit="Jan van Eyck, The Last Judgment (1436–1438)"),
         text=dict(title="Confessions", author="Augustine of Hippo", edition="trans. E. B. Pusey", publisher="Project Gutenberg")),
    dict(id="classic-bergson-time", text_source=dict(repo="https://github.com/GITenberg/Time-and-Free-Will-An-Essay-on-the-Immediate-Data-of-Consciousness_56852",
         file="56852-h/56852-h.htm", encoding="utf-8", source_name="Project Gutenberg", convert="bergson_time"),
         cover=dict(title="Time and Free Will", size=40, art_repo="edgar-allan-poe_short-fiction", credit="Robert Delaunay, Saint-Séverin (1909)"),
         text=dict(title="Time and Free Will", author="Henri Bergson", edition="trans. F. L. Pogson, 1913 edition", publisher="Project Gutenberg", orig="1889")),
    dict(id="classic-melville-short-fiction", repo="herman-melville_short-fiction", files=None,
         text=dict(title="Short Fiction", author="Herman Melville", publisher="Standard Ebooks", year="2020")),
    dict(id="classic-butler-erewhon", repo="samuel-butler_erewhon", files=None,
         text=dict(title="Erewhon", author="Samuel Butler", publisher="Standard Ebooks", year="2020", orig="1872")),
    dict(id="classic-boethius-consolation", repo="boethius_the-consolation-of-philosophy_h-r-james", files=None,
         text=dict(title="The Consolation of Philosophy", author="Boethius", edition="trans. H. R. James (1897)", publisher="Standard Ebooks", year="2023", orig="")),
    dict(id="classic-berkeley-dialogues", text_source=dict(repo="https://github.com/GITenberg/Three-Dialogues-Between-Hylas-and-Philonous-in-Opposition-to-Sceptics-and-Atheists_4724", file="4724.txt", convert="berkeley_dialogues"),
         cover=dict(title="Three Dialogues Between Hylas and Philonous", size=30, art_repo="seneca_dialogues_aubrey-stewart", credit="Ferdinand Georg Waldmüller, The Roman Ruins in Schönbrunn (1832)"),
         text=dict(title="Three Dialogues Between Hylas and Philonous", author="George Berkeley", publisher="Project Gutenberg", edition="ebook 4724", orig="1713")),
    dict(id="classic-shelley-frankenstein", repo="mary-shelley_frankenstein", files=None,
         text=dict(title="Frankenstein", author="Mary Shelley", edition="revised 1831 text", publisher="Standard Ebooks", year="2015", orig="1818")),
    dict(id="classic-dostoevsky-underground", repo="fyodor-dostoevsky_notes-from-underground_constance-garnett", files=None, parts=True,
         text=dict(title="Notes from Underground", author="Fyodor Dostoevsky", edition="trans. Constance Garnett", publisher="Standard Ebooks", year="2019", orig="1864")),
    dict(id="classic-plato-socrates", repo="plato_dialogues_benjamin-jowett", files=["euthyphro", "apology", "crito", "phaedo"], cover=dict(title="Euthyphro, Apology, Crito, Phaedo", size=31),
         text=dict(title="Euthyphro, Apology, Crito, Phaedo", author="Plato", edition="trans. Benjamin Jowett", publisher="Standard Ebooks", year="2022", orig="")),
    dict(id="classic-aristotle-ethics", repo="aristotle_nicomachean-ethics_f-h-peters", files=None, skip={"foreword"},
         text=dict(title="Nicomachean Ethics", author="Aristotle", edition="trans. F. H. Peters", publisher="Standard Ebooks", year="2018", orig="")),
    dict(id="classic-hobbes-leviathan", repo="thomas-hobbes_leviathan", files=None, parts=True,
         text=dict(title="Leviathan", author="Thomas Hobbes", edition="", publisher="Standard Ebooks", year="2024", orig="1651")),
    dict(id="classic-descartes-meditations", repo="rene-descartes_philosophical-works_john-veitch", files=["discourse-on-the-method", "meditations-on-the-first-philosophy"], flatten=True, partOf="Discourse", cover=dict(title="Discourse on the Method and Meditations on First Philosophy", size=25),
         text=dict(title="Discourse on the Method and Meditations on First Philosophy", author="René Descartes", edition="trans. John Veitch", publisher="Standard Ebooks", year="2025", orig="1637–41")),
    dict(id="classic-spinoza-ethics", text_source=dict(repo="https://github.com/GITenberg/Ethics_3800", file="3800.txt", convert="spinoza_ethics"),
         cover=dict(title="Ethics", size=40, art_repo="william-james_pragmatism", credit="Johannes Vermeer, Woman Holding a Balance (1664)"),
         text=dict(title="Ethics", author="Benedict de Spinoza", edition="trans. R. H. M. Elwes", orig="1677")),
    # Spinoza (died 1677): the Theologico-Political Treatise in R. H. M. Elwes's translation (1883; Elwes 1853–1892), Project Gutenberg
    # 989–992, one file per part. Public domain in the US (published before 1931) and in Canada (author and translator died before 1972).
    dict(id="classic-spinoza-ttp", text_source=dict(repo="https://github.com/GITenberg/Theologico-Political-Treatise-Part-1_989", file="989-h/989-h.htm",
         more=[dict(repo=f"https://github.com/GITenberg/Theologico-Political-Treatise-Part-{k}_{n}", file=f"{n}-h/{n}-h.htm") for k, n in ((2, 990), (3, 991), (4, 992))],
         source_name="Project Gutenberg", convert="spinoza_ttp"),
         cover=dict(title="Theologico-Political Treatise", size=30, art_repo="john-locke_two-treatises-of-government", credit="Gerrit van Vucht, Vanitas Still Life (c. 1697)"),
         text=dict(title="A Theologico-Political Treatise", author="Benedict de Spinoza", edition="trans. R. H. M. Elwes", publisher="Project Gutenberg", orig="1670")),
    dict(id="classic-hume-treatise", repo="david-hume_a-treatise-of-human-nature", files=None,
         text=dict(title="A Treatise of Human Nature", author="David Hume", edition="", publisher="Standard Ebooks", year="2026", orig="1739–40")),
    dict(id="classic-hume-enquiry", repo="david-hume_an-enquiry-concerning-human-understanding", files=None,
         text=dict(title="An Enquiry Concerning Human Understanding", author="David Hume", edition="", publisher="Standard Ebooks", year="2024", orig="1748")),
    dict(id="classic-kant-groundwork", text_source=dict(repo="https://github.com/GITenberg/Fundamental-Principles-of-the-Metaphysic-of-Morals_5682", file="5682.txt", convert="kant_groundwork"),
         cover=dict(title="Fundamental Principles of the Metaphysic of Morals", size=25, art_repo="matthew-arnold_poetry", credit="Edvard Munch, Starry Night (1893)"),
         text=dict(title="Fundamental Principles of the Metaphysic of Morals", author="Immanuel Kant", edition="trans. Thomas Kingsmill Abbott", orig="1785")),
    dict(id="classic-kant-critique", text_source=dict(repo="https://github.com/GITenberg/The-Critique-of-Pure-Reason_4280", file="4280-0.txt", encoding="utf-8", convert="kant_critique"),
         cover=dict(title="Critique of Pure Reason", size=40, art_repo="william-wordsworth_samuel-taylor-coleridge_lyrical-ballads", credit="Caspar David Friedrich, Wanderer above the Sea of Fog (1818)"),
         text=dict(title="Critique of Pure Reason", author="Immanuel Kant", edition="trans. J. M. D. Meiklejohn", orig="1781–87")),
    # Ross's translation (W. D. Ross died 1971) as the Internet Classics Archive transcribes it (classics.mit.edu, metaphysics.mb.txt), taken
    # from a git repository's first commit, which keeps that file's words, spelling and punctuation and only splits it by book. A later commit
    # of the same repository marks the verse quotations; it is read only to tell verse lines from prose (its own wording is edited, so unused).
    dict(id="classic-aristotle-metaphysics", text_source=dict(repo="https://github.com/jeonghyeon-net/metaphysics", commit="dd0af2399591ffd0be8e851a105d9d2b31775db6",
         files=[f"books/book-{i:02d}.md" for i in range(1, 15)], verse_commit="8dc2dc1", verse_dir="en/", encoding="utf-8", convert="aristotle_metaphysics"),
         cover=dict(title="Metaphysics", size=44, art_repo="william-james_a-pluralistic-universe", credit="Giovanni Battista Tiepolo, Allegory of the Planets and Continents (1752)"),
         text=dict(title="Metaphysics", author="Aristotle", edition="trans. W. D. Ross", orig="")),
    # Hardie and Gaye's translation (Physica, The Works of Aristotle vol. II, Oxford: Clarendon Press, 1930; R. P. Hardie died 1942,
    # R. K. Gaye 1909), as the Internet Classics Archive transcribes it (classics.mit.edu, physics.mb.txt), from the archive's own git
    # repository at the commit that added it; the file is unchanged at the repository's head.
    dict(id="classic-aristotle-physics", text_source=dict(repo="https://github.com/TheMITTech/classics", commit="494702c",
         files=["Aristotle/physics.mb.txt"], encoding="utf-8", convert="aristotle_physics"),
         cover=dict(title="Physics", size=44, art_repo="edgar-allan-poe_the-narrative-of-arthur-gordon-pym-of-nantucket", credit="Willem van de Velde the Younger, A Gust of Wind (De Windstoot, c. 1680)"),
         text=dict(title="Physics", author="Aristotle", edition="trans. R. P. Hardie and R. K. Gaye", orig="")),
    # Dakyns's translation (The Works of Xenophon, vol. III, part 1, Macmillan, 1897; H. G. Dakyns died 1911), as Project Gutenberg
    # transcribes it (ebook 1177), from its GITenberg repository.
    dict(id="classic-xenophon-memorabilia", text_source=dict(repo="https://github.com/GITenberg/The-Memorabilia_1177", file="1177.txt", convert="xenophon_memorabilia"),
         cover=dict(title="Memorabilia", size=44, art_repo="epictetus_discourses_george-long", credit="William Blake Richmond, An Audience in Athens During Agamemnon by Aeschylus (1884)"),
         text=dict(title="Memorabilia", author="Xenophon", edition="trans. H. G. Dakyns", orig="")),
    dict(id="classic-rousseau-social-contract", repo="jean-jacques-rousseau_the-social-contract_g-d-h-cole", files=None,
         text=dict(title="The Social Contract", author="Jean-Jacques Rousseau", edition="trans. G. D. H. Cole", publisher="Standard Ebooks", year="2024", orig="1762")),
    dict(id="classic-wollstonecraft-vindication", repo="mary-wollstonecraft_a-vindication-of-the-rights-of-woman", files=None,
         text=dict(title="A Vindication of the Rights of Woman", author="Mary Wollstonecraft", edition="", publisher="Standard Ebooks", year="2024", orig="1792")),
    dict(id="classic-marx-engels-manifesto", repo="karl-marx_friedrich-engels_the-communist-manifesto_samuel-moore", files=None,
         text=dict(title="The Communist Manifesto", author="Karl Marx and Friedrich Engels", edition="trans. Samuel Moore", publisher="Standard Ebooks", year="2017", orig="1848")),
    dict(id="classic-cooper-voice", repo="anna-julia-cooper_a-voice-from-the-south", files=None, parts=True,
         text=dict(title="A Voice from the South", author="Anna Julia Cooper", edition="", publisher="Standard Ebooks", year="2024", orig="1892")),
    dict(id="classic-du-bois-souls", repo="w-e-b-du-bois_the-souls-of-black-folk", files=None,
         text=dict(title="The Souls of Black Folk", author="W. E. B. Du Bois", edition="", publisher="Standard Ebooks", year="2021", orig="1903")),
    dict(id="classic-plato-republic", repo="plato_dialogues_benjamin-jowett", files=["republic"], drop=["[id='republic-introduction']", "[id='republic-text'] > h3"], cover=dict(title="The Republic", size=44),
         text=dict(title="The Republic", author="Plato", edition="trans. Benjamin Jowett", publisher="Standard Ebooks", year="2022", orig="")),
    dict(id="classic-mill-liberty", repo="john-stuart-mill_on-liberty", files=None,
         text=dict(title="On Liberty", author="John Stuart Mill", edition="with an introduction by W. L. Courtney", publisher="Standard Ebooks", year="2017", orig="1859")),
    dict(id="classic-russell-problems", repo="bertrand-russell_the-problems-of-philosophy", files=None,
         text=dict(title="The Problems of Philosophy", author="Bertrand Russell", edition="", publisher="Standard Ebooks", year="2019", orig="1912")),
    dict(id="classic-nietzsche-genealogy", repo="friedrich-nietzsche_the-genealogy-of-morals_horace-b-samuel", files=None,
         text=dict(title="The Genealogy of Morals", author="Friedrich Nietzsche", edition="trans. Horace B. Samuel", publisher="Standard Ebooks", year="2023", orig="1887")),
    dict(id="classic-freud-pleasure", epub_source=dict(file="pg76031-images-3.epub", url="https://www.gutenberg.org/cache/epub/76031/pg76031-images-3.epub", convert="gutenberg_epub"),
         cover=dict(title="Beyond the Pleasure Principle", size=36, art_repo="dante-alighieri_the-divine-comedy_henry-wadsworth-longfellow", credit="Hieronymus Bosch, The Garden of Earthly Delights, right panel (c. 1510)"),
         text=dict(title="Beyond the Pleasure Principle", author="Sigmund Freud", edition="trans. C. J. M. Hubback, with an editorial preface by Ernest Jones", orig="1920")),
    dict(id="classic-freud-dreams", epub_source=dict(file="pg66048-images-3.epub", url="https://www.gutenberg.org/cache/epub/66048/pg66048-images-3.epub", convert="gutenberg_epub"),
         cover=dict(title="The Interpretation of Dreams", size=36, art_repo="charlotte-perkins-gilman_herland", credit="Odilon Redon, Pandora (c. 1914)"),
         text=dict(title="The Interpretation of Dreams", author="Sigmund Freud", edition="trans. A. A. Brill", orig="1900")),
    dict(id="classic-nietzsche-beyond", repo="friedrich-nietzsche_beyond-good-and-evil_helen-zimmern", files=None,
         text=dict(title="Beyond Good and Evil", author="Friedrich Nietzsche", edition="trans. Helen Zimmern", publisher="Standard Ebooks", year="2014", orig="1886")),
]
SKIP = {"titlepage", "imprint", "halftitlepage", "colophon", "uncopyright", "endnotes", "loi"}

BUILD = r"""async ({ id, files, endnotes, flatten, parts, drop, unwrap }) => {
  const XH = "http://www.w3.org/1999/xhtml", P = new DOMParser();
  const parse = (s) => P.parseFromString(s.replace(/\u2060/g, ""), "application/xhtml+xml");
  const et = (el) => (el && el.getAttribute && el.getAttribute("epub:type")) || "";
  const docs = files.map(parse), EN = endnotes ? parse(endnotes) : null;
  for (const d of docs) for (const sel of drop || []) d.querySelectorAll(sel).forEach((el) => el.remove()); // parts left out (an editor's long introduction)
  if (unwrap) for (const d of docs) for (const el of d.querySelectorAll(unwrap)) el.replaceWith(...el.childNodes);
  const notes = new Map(); if (EN) for (const li of EN.getElementsByTagName("li")) if (li.getAttribute("id")) notes.set(li.getAttribute("id"), li);
  const num = new Map();
  const isTitlePart = (el) => el.localName === "p" && /(^|\s)(title|subtitle|se:bridgehead)(\s|$)/.test(et(el));
  // a heading and the title lines grouped with it become one heading: "I. Of Our Spiritual Strivings", "First Essay: ..."
  const merge = (d, h, parts) => {
    for (const p of parts) {
      const extra = p.textContent.replace(/\s+/g, " ").trim(), base = h.textContent.replace(/\s+/g, " ").trim();
      if (!extra) { p.remove(); continue; }
      if (base.length + extra.length > 220) continue; // too long for one heading: the line stays below it
      const tail = h.lastChild; if (tail && tail.nodeType === 3) tail.nodeValue = tail.nodeValue.replace(/\s+$/, "");
      h.appendChild(d.createTextNode(/[.)]$/.test(base) ? " " : /ordinal/.test(et(h)) ? ". " : ": "));
      while (p.firstChild) h.appendChild(p.firstChild);
      p.remove();
    }
    const last = h.lastChild; if (last && last.nodeType === 3) last.nodeValue = last.nodeValue.replace(/\.\s*$/, "");
  };
  for (const d of docs) {
    for (const a of [...d.getElementsByTagName("a")]) {
      if (!/noteref/.test(et(a))) continue;
      const nid = (a.getAttribute("href") || "").split("#")[1];
      if (!nid || !notes.has(nid)) { a.remove(); continue; }
      if (!num.has(nid)) num.set(nid, num.size + 1);
      const sup = d.createElementNS(XH, "sup"); sup.textContent = String(num.get(nid)); a.replaceWith(sup);
    }
    for (const table of [...d.getElementsByTagName("table")]) {
      const rows = [...table.getElementsByTagName("tr")];
      if (!rows.some((tr) => [...tr.children].some((td) => /persona/.test(et(td))))) continue;
      const out = [];
      for (const tr of rows) {
        const tds = [...tr.children], who = tds.find((td) => /persona/.test(et(td))), say = tds.find((td) => td !== who);
        const name = who ? who.textContent.replace(/\s+/g, " ").trim() : "";
        const lead = (p) => { if (!name) return; const i = d.createElementNS(XH, "i"); i.textContent = name + ":"; p.insertBefore(d.createTextNode(" "), p.firstChild); p.insertBefore(i, p.firstChild); };
        const paras = say ? [...say.children].filter((c) => c.localName === "p" || c.localName === "blockquote") : [];
        if (paras.length) paras.forEach((p, k) => { if (k === 0 && p.localName === "p") lead(p); out.push(p); });
        else if (say) { const p = d.createElementNS(XH, "p"); while (say.firstChild) p.appendChild(say.firstChild); lead(p); out.push(p); }
      }
      table.replaceWith(...out);
    }
    for (const g of [...d.getElementsByTagName("hgroup")]) {
      const h = [...g.children].find((c) => /^h[1-6]$/.test(c.localName));
      if (h) merge(d, h, [...g.children].filter(isTitlePart));
      g.replaceWith(...g.childNodes);
    }
    for (const g of [...d.getElementsByTagName("header")]) {
      const h = [...g.children].find((c) => /^h[1-6]$/.test(c.localName));
      if (h) merge(d, h, [...g.children].filter(isTitlePart));
      g.replaceWith(...g.childNodes);
    }
    for (const el of [...d.getElementsByTagName("*")]) {
      if (!/z3998:(verse|poem|song|hymn|lyrics)/.test(et(el))) continue;
      for (const br of [...el.getElementsByTagName("br")]) br.replaceWith(d.createTextNode(" / "));
    }
    for (const f of [...d.getElementsByTagName("figure")]) {
      const cap = f.getElementsByTagName("figcaption")[0];
      if (cap && cap.textContent.trim()) { const p = d.createElementNS(XH, "p"); while (cap.firstChild) p.appendChild(cap.firstChild); f.replaceWith(p); } else f.remove();
    }
  }
  // a book in parts whose chapters are the units (Hobbes, Cooper): each part's title above, its chapters as the chapters
  if (parts) docs.forEach((d, k) => {
    for (const h of [...d.getElementsByTagName("*")].filter((el) => /^h[2-5]$/.test(el.localName))) {
      const lv = +h.localName[1], to = parts[k] ? (lv === 2 ? 1 : lv) : lv >= 3 ? lv - 1 : lv;
      if (to === lv) continue;
      const n = d.createElementNS(XH, "h" + to); while (h.firstChild) n.appendChild(h.firstChild); h.replaceWith(n);
    }
  });
  // works collected in one book (Descartes): each work's title above its parts, and the parts as the chapters
  if (flatten) for (const d of docs) {
    const hs = [...d.getElementsByTagName("*")].filter((el) => /^h[1-6]$/.test(el.localName));
    const top = hs.find((h) => h.localName === "h2"), name = top ? top.textContent.replace(/\s+/g, " ").trim() : "";
    for (const h of hs) {
      const lv = h.localName === "h2" ? 1 : 2, txt = h.textContent.replace(/\s+/g, " ").trim();
      if (h !== top && name.startsWith(txt)) { h.remove(); continue; } // the work's title repeated over its text
      if (+h.localName[1] === lv) continue;
      const n = d.createElementNS(XH, "h" + lv); while (h.firstChild) n.appendChild(h.firstChild); h.replaceWith(n);
    }
  }
  // the notes this book refers to, in order, numbered from 1
  const all = [...docs];
  if (EN && num.size) {
    const ol = EN.getElementsByTagName("ol")[0], keep = [...num.entries()].sort((a, b) => a[1] - b[1]);
    for (const li of [...ol.children]) li.remove();
    for (const [nid, k] of keep) {
      const li = notes.get(nid);
      for (const a of [...li.getElementsByTagName("a")]) if (/backlink/.test(et(a))) a.remove();
      li.setAttribute("epub:type", "endnote"); // a few notes lack it; every note is read as one
      for (const q of [...li.getElementsByTagName("blockquote")]) q.replaceWith(...q.childNodes); // a note that quotes: still a note
      const p = li.getElementsByTagName("p")[0] || li;
      p.insertBefore(EN.createTextNode(`${k}. `), p.firstChild);
      ol.appendChild(li);
    }
    const h = EN.getElementsByTagName("h2")[0]; if (h) h.textContent = "Notes";
    all.push(EN);
  }
  const blocks = [];
  for (const d of all) { const b = d.getElementsByTagName("body")[0]; if (b) domToBlocks(b, blocks); }
  const fin = finalize(blocks);
  // in parts, the chapters (now the second level) are the chapters, though there are fewer than three parts above them
  if (parts) fin.forEach((b, k) => { if (b.k === "h" && (b.l || 2) === 2) b.s = "c" + k; });
  const secs = makeSections(fin);
  // stable section ids, so a rebuilt book keeps them
  const ids = new Map(secs.map((s, k) => [s.id, `${id}-s${k + 1}`]));
  fin.forEach((b) => { if (b.s && ids.has(b.s)) b.s = ids.get(b.s); });
  // a chapter's name in the list: no note numbers, and cut at a word if it is long
  const label = (x) => { x = x.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, "").replace(/\s+/g, " ").trim(); if (x.length <= 90) return x; const c = x.lastIndexOf(" ", 86); return x.slice(0, c > 40 ? c : 86).replace(/[,;:.]$/, "") + "…"; };
  const sections = secs.map((s) => { const b = fin.find((x) => x.s === ids.get(s.id)); return { id: ids.get(s.id), label: label(b ? plain(b.x) : s.label), done: false }; });
  return { blocks: fin, sections, lang: guessLang(fin), notes: num.size };
}"""

def typo(x):
    """Curly quotes and dashes for a plain ASCII transcription ("word- word" was its dash)."""
    x = re.sub(r"(?<=\S)- (?=\S)", "—", x)
    x = re.sub(r'(^|[\s(\[—])"', r"\1“", x).replace('"', "”")
    x = re.sub(r"(?<=\w)'(?=\w)", "’", x)
    x = re.sub(r"(^|[\s(\[—“])'", r"\1‘", x).replace("'", "’")
    return x

def esc(x):
    return x.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

SMALL = {"a", "an", "and", "as", "at", "by", "for", "from", "in", "of", "on", "or", "the", "to", "which", "is", "be", "can", "all"}
def title_case(x):
    words = x.lower().split()
    return " ".join(w if k and w in SMALL else w[:1].upper() + w[1:] for k, w in enumerate(words))

def kant_groundwork(raw):
    """Abbott's translation of the Groundwork, from a plain-text transcription: one XHTML document."""
    t = raw.replace("\r\n", "\n")
    t = t[t.index("\n", t.index("*** START")) + 1:t.index("*** END")]
    blocks = [b for b in re.split(r"\n\s*\n", t) if b.strip()]
    norm = lambda b: " ".join(b.split())
    start = next(k for k, b in enumerate(blocks) if norm(b) == "PREFACE")
    sections = {"FIRST SECTION": "First Section", "SECOND SECTION": "Second Section", "THIRD SECTION": "Third Section"}
    subheads = ["The Autonomy of the Will as the Supreme Principle of Morality", "Heteronomy of the Will as the Source of all spurious Principles of Morality",
                "Classification of all Principles of Morality which can be founded on the Conception of Heteronomy",
                "The Concept of Freedom is the Key that explains the Autonomy of the Will", "Freedom must be presupposed as a Property of the Will of all Rational Beings",
                "Of the Interest attaching to the Ideas of Morality", "How is a Categorical Imperative Possible?", "Of the Extreme Limits of all Practical Philosophy", "Concluding Remark"]
    out, refs, notes, k, items = [], 0, 0, start, []
    def flush_items():
        if items: out.append("<ol>" + "".join(f"<li><p>{esc(typo(x))}</p></li>" for x in items) + "</ol>"); items.clear()
    while k < len(blocks):
        b, n = blocks[k], norm(blocks[k]); k += 1
        if re.fullmatch(r"SEC_\d", n) or n == "THE END": continue
        m = re.fullmatch(r"(\d) (FIRST|SECOND|THIRD) SECTION\. (.*)", n)
        if m: items.append(f"{sections[m.group(2) + ' SECTION']}. {m.group(3)}"); continue
        flush_items()
        if n == "PREFACE": out.append("<h2>Preface</h2>"); continue
        if n in sections:
            sub = []
            while k < len(blocks) and blocks[k].startswith(" ") and norm(blocks[k]).isupper(): sub.append(norm(blocks[k])); k += 1
            out.append(f"<h2>{sections[n]}: {esc(title_case(' '.join(sub)))}</h2>"); continue
        head = next((h for h in subheads for j in range(3) if " ".join(norm(x) for x in blocks[k - 1:k - 1 + j + 1]).rstrip(".") == h), None)
        if head:
            for j in range(3):  # the heading's other lines
                if " ".join(norm(x) for x in blocks[k - 1:k + j]).rstrip(".") == head: k += j; break
            out.append(f"<h3>{esc(head)}</h3>"); continue
        if n.startswith("* "):
            notes += 1
            out.append(f'<aside epub:type="footnote"><p>{notes}. {esc(typo(n[2:]))}</p></aside>'); continue
        def ref(_):
            nonlocal refs
            refs += 1
            return f"<sup>{refs}</sup>"
        out.append("<p>" + re.sub(r" \*(?=[\s.,;:)]|$)", ref, esc(typo(n))) + "</p>")
    flush_items()
    assert refs == notes, (refs, notes)
    return f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Groundwork</title></head><body>{"".join(out)}</body></html>'

HYPHEN_PREFIX = {"self", "non", "high", "first", "last", "over", "fellow", "house", "hunting", "well", "ill", "half", "long", "ever", "all", "free"}
HYPHEN_PAIRS = {("full", "flavored"), ("two", "footed"), ("not", "being"), ("above", "named"), ("weak", "minded"), ("grown", "up"), ("fault", "finding")}
ETHICS_PARTS = {"I": "Concerning God", "II": "On the Nature and Origin of the Mind", "III": "On the Origin and Nature of the Emotions",
                "IV": "Of Human Bondage, or the Strength of the Emotions", "V": "Of the Power of the Understanding, or of Human Freedom"}
ETHICS_HEADS = {"DEFINITIONS": "Definitions", "AXIOMS": "Axioms", "AXIOM": "Axiom", "PROPOSITIONS": "Propositions", "POSTULATES": "Postulates",
                "PREFACE": "Preface", "APPENDIX": "Appendix", "DEFINITIONS OF THE EMOTIONS": "Definitions of the Emotions",
                "GENERAL DEFINITION OF THE EMOTIONS": "General Definition of the Emotions"}
def spinoza_ethics(raw):
    """Elwes's translation of the Ethics (1883), from a plain-text transcription: one XHTML document. Each part is a chapter, its
    definitions, axioms, propositions, postulates, preface and appendix headings within it; every definition, axiom, proposition,
    proof, corollary and note stays its own paragraph, opening with its label (PROP. V., Corollary II., Note.), which is how the
    reference articles find it. The transcription's "--" is a dash, or the hyphen of a compound (self--evident); its bracketed
    endnotes become footnotes after the paragraph that cites them."""
    t = raw.replace("\r\n", "\n")
    t = t[t.index("\n", t.index("*** START")) + 1:t.index("*** END")]
    t = t[:t.rindex("End of the Project Gutenberg")] if "End of the Project Gutenberg" in t else t
    blocks = [" ".join(b.split()) for b in re.split(r"\n\s*\n", t) if b.strip()]
    start = next(k for k, b in enumerate(blocks) if b.startswith("PART I."))
    blocks = blocks[:next(k for k, b in enumerate(blocks) if b == "End of the Ethics by Benedict de Spinoza")]  # the endnotes repeat after it
    def dash(m):
        a, b = m.group(1), m.group(2)
        return f"{a}-{b}" if a.lower() in HYPHEN_PREFIX or (a.lower(), b) in HYPHEN_PAIRS else f"{a}—{b}"
    def fix(x):
        x = re.sub(r"(\w+)--(\w+)", dash, x)
        x = x.replace("----", "—").replace("--", "—")
        return typo(x)
    out, k, refs, notes = [], start, [], []
    while k < len(blocks):
        b = blocks[k]; k += 1
        m = re.fullmatch(r"PART ([IV]+)[.:] ?(CONCERNING GOD\.)?", b, re.I)
        if m:
            roman = m.group(1).upper()
            if not m.group(2) and k < len(blocks) and blocks[k].upper().rstrip(".") == ETHICS_PARTS[roman].upper().rstrip("."): k += 1
            out.append(f"<h2>Part {roman}: {esc(ETHICS_PARTS[roman])}</h2>"); continue
        h = ETHICS_HEADS.get(b.rstrip(".:"))
        if h: out.append(f"<h3>{h}</h3>"); continue
        m = re.match(r"\[(\d+)\] (.*)", b)
        if m:  # an endnote, printed after the paragraph citing it
            x = m.group(2)
            while k < len(blocks) and re.match(r'"?(Speremus|Ferreus) ', blocks[k]):  # note 9's two lines of Ovid
                x += " / " + blocks[k]; k += 1
            notes.append(int(m.group(1)))
            out.append(f'<aside epub:type="footnote"><p>{m.group(1)}. {esc(fix(x))}</p></aside>'); continue
        refs += [int(n) for n in re.findall(r"\[(\d+)\]", b)]
        out.append("<p>" + re.sub(r"\[(\d+)\]", lambda m: f"<sup>{m.group(1)}</sup>", esc(fix(b))) + "</p>")
    assert refs == notes == list(range(1, 18)), (refs, notes)
    return f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Ethics</title></head><body>{"".join(out)}</body></html>'

# Kant's Critique of Pure Reason: Meiklejohn's headings as the app shows them, by level. Each entry: a test on the heading's text
# (its lines joined), the level, and the title shown. A heading the table doesn't name keeps its own words at the level of the
# headings around it (see kant_critique).
CPR_PARTS = [  # the chapters (level 2)
    (r"PREFACE TO THE FIRST EDITION", "Preface to the First Edition (1781)"), (r"PREFACE TO THE SECOND EDITION", "Preface to the Second Edition (1787)"),
    (r"Introduction$", "Introduction"), (r"FIRST PART\. TRANSCENDENTAL AESTHETIC", "Transcendental Aesthetic"),
    (r"INTRODUCTION\. Idea of a Transcendental Logic", "Transcendental Logic: Introduction"),
    (r"FIRST DIVISION\. TRANSCENDENTAL LOGIC\. TRANSCENDENTAL ANALYTIC", "Transcendental Analytic"),
    (r"BOOK I\. Analytic of Conceptions", "Transcendental Analytic, Book I: Analytic of Conceptions"),
    (r"BOOK II\. Analytic of Principles", "Transcendental Analytic, Book II: Analytic of Principles"),
    (r"TRANSCENDENTAL DIALECTIC\.$", "Transcendental Dialectic: Introduction"),
    (r"TRANSCENDENTAL DIALECTIC—BOOK I—", "Transcendental Dialectic, Book I: Of the Conceptions of Pure Reason"),
    (r"TRANSCENDENTAL DIALECTIC—BOOK II—", "Transcendental Dialectic, Book II: Of the Dialectical Procedure of Pure Reason"),
    (r"II\. Transcendental Doctrine of Method", "Transcendental Doctrine of Method")]
CPR_DROP = [r"I\. TRANSCENDENTAL DOCTRINE OF ELEMENTS", r"Second Part—TRANSCENDENTAL LOGIC", r"SECOND DIVISION—TRANSCENDENTAL LOGIC",
            r"TRANSCENDENTAL DOCTRINE OF THE FACULTY OF JUDGEMENT"]  # division titles the chapter headings above already carry
CPR_CAPS = {  # the edition's subheadings in capitals: level and title
    "1. AXIOMS OF INTUITION.": (5, "1. Axioms of Intuition"), "2. ANTICIPATIONS OF PERCEPTION.": (5, "2. Anticipations of Perception"),
    "3. ANALOGIES OF EXPERIENCE.": (5, "3. Analogies of Experience"), "A. FIRST ANALOGY.": (6, "A. First Analogy"), "B. SECOND ANALOGY.": (6, "B. Second Analogy"),
    "C. THIRD ANALOGY.": (6, "C. Third Analogy"), "4. THE POSTULATES OF EMPIRICAL THOUGHT.": (5, "4. The Postulates of Empirical Thought"),
    "REFUTATION OF IDEALISM.": (5, "Refutation of Idealism"), "GENERAL REMARK ON THE SYSTEM OF PRINCIPLES.": (5, "General Remark on the System of Principles"),
    "REMARK ON THE AMPHIBOLY OF THE CONCEPTIONS OF REFLECTION.": (4, "Remark on the Amphiboly of the Conceptions of Reflection"),
    "A. OF REASON IN GENERAL.": (4, "A. Of Reason in General"), "B. OF THE LOGICAL USE OF REASON.": (4, "B. Of the Logical Use of Reason"),
    "C. OF THE PURE USE OF REASON.": (4, "C. Of the Pure Use of Reason"),
    "FIRST CONFLICT OF THE TRANSCENDENTAL IDEAS. THESIS.": (5, "First Conflict of the Transcendental Ideas", "Thesis"),
    "SECOND CONFLICT OF TRANSCENDENTAL IDEAS. THESIS.": (5, "Second Conflict of Transcendental Ideas", "Thesis"),
    "THIRD CONFLICT OF THE TRANSCENDENTAL IDEAS. THESIS.": (5, "Third Conflict of the Transcendental Ideas", "Thesis"),
    "FOURTH CONFLICT OF THE TRANSCENDENTAL IDEAS. THESIS.": (5, "Fourth Conflict of the Transcendental Ideas", "Thesis"),
    "OBSERVATIONS ON THE FIRST ANTINOMY. ON THE THESIS.": (5, "Observations on the First Antinomy", "On the Thesis"),
    "OBSERVATIONS ON THE SECOND ANTINOMY. THESIS.": (5, "Observations on the Second Antinomy", "On the Thesis"),
    "OBSERVATIONS ON THE THIRD ANTINOMY. ON THE THESIS.": (5, "Observations on the Third Antinomy", "On the Thesis"),
    "OBSERVATIONS ON THE FOURTH ANTINOMY. ON THE THESIS.": (5, "Observations on the Fourth Antinomy", "On the Thesis"),
    "ANTITHESIS.": (6, "Antithesis"), "ON THE ANTITHESIS.": (6, "On the Antithesis")}
CPR_PARA_HEADS = {  # headings the transcription sets as paragraphs: level and title
    "Refutation of the Argument of Mendelssohn for the Substantiality or Permanence of the Soul.": (4, None),
    "GENERAL REMARK": (4, "General Remark on the Transition from Rational Psychology to Cosmology"), "On the Transition from Rational Psychology to Cosmology.": (0, None),
    "Concluding Remark on the Solution of the Transcendental Mathematical Ideas—and Introductory to the Solution of the Dynamical Ideas.": (5, None),
    "Possibility of Freedom in Harmony with the Universal Law of Natural Necessity.": (6, None),
    "Exposition of the Cosmological Idea of Freedom in Harmony with the Universal Law of Natural Necessity.": (6, None),
    "Concluding Remarks on the Antinomy of Pure Reason.": (4, None), "Of the Ultimate End of the Natural Dialectic of Human Reason.": (4, None),
    "Scepticism not a Permanent State for Human Reason.": (5, None)}  # level 0: folded into the heading before
CPR_KEEP_CAPS = {"SUBSTANCE", "SIMPLE", "UNITY", "COMPOSITION", "DIVISION", "ORIGINATION", "DEPENDENCE", "EXISTENCE", "NOTHING"}
# The transcription's tables, its columns run together; here each is a numbered list, its items in Meiklejohn's words, from the
# earlier Gutenberg transcription that kept the columns (4280.txt).
CPR_TABLES = [
    ["Quantity of judgements: Universal, Particular, Singular", "Quality: Affirmative, Negative, Infinite", "Relation: Categorical, Hypothetical, Disjunctive",
     "Modality: Problematical, Assertorical, Apodeictical"],
    ["Table of the Categories", "Of Quantity: Unity, Plurality, Totality", "Of Quality: Reality, Negation, Limitation",
     "Of Relation: Of Inherence and Subsistence (substantia et accidens); Of Causality and Dependence (cause and effect); Of Community (reciprocity between the agent and patient)",
     "Of Modality: Possibility—Impossibility; Existence—Non-existence; Necessity—Contingence"],
    ["Axioms of Intuition", "Anticipations of Perception", "Analogies of Experience", "Postulates of Empirical Thought in general"],
    ["Nothing as", "As Empty Conception without object, ens rationis", "Empty object of a conception, nihil privativum", "Empty intuition without object, ens imaginarium",
     "Empty object without conception, nihil negativum"],
    ["The Soul is SUBSTANCE", "As regards its quality it is SIMPLE", "As regards the different times in which it exists, it is numerically identical, that is UNITY, not Plurality",
     "It is in relation to possible objects in space*"],
    ["I think,", "as Subject,", "as simple Subject,", "as identical Subject, in every state of my thought."],
    ["The absolute Completeness of the COMPOSITION of the given totality of all phenomena.", "The absolute Completeness of the DIVISION of given totality in a phenomenon.",
     "The absolute Completeness of the ORIGINATION of a phenomenon.", "The absolute Completeness of the DEPENDENCE of the EXISTENCE of what is changeable in a phenomenon."]]
CPR_TITLED = {0: 0, 1: 1, 3: 1}  # tables whose first line is a title, not an item (the judgements' first item names its class)
def kant_critique(raw):
    """Meiklejohn's translation of the Critique of Pure Reason (1855), from Project Gutenberg's UTF-8 transcription (4280-0.txt): one
    XHTML document. Chapters are the Prefaces, the Introduction, the Aesthetic, the Logic's Introduction, the two books of the Analytic,
    the Dialectic's Introduction and its two books, and the Doctrine of Method; Meiklejohn's sections and numbered paragraphs (his own
    § numbers, which differ from Kant's) sit inside them. Footnotes ([*Footnote: …], and the bracketed notes inside a paragraph) follow
    the paragraph that cites them; a note with no mark in the text (one of Meiklejohn's) is marked at the end of the paragraph before."""
    t = raw.replace("\r\n", "\n")
    t = t[t.index("\n PREFACE TO THE FIRST EDITION 1781\n"):t.index("End of the Project Gutenberg")]
    blocks = [b.strip("\n") for b in re.split(r"\n\s*\n", t) if b.strip()]
    norm = lambda b: " ".join(b.split())
    def inline(x):
        x = esc(norm(x).replace('"', "”"))
        x = re.sub(r"_([^_]+)_", r"<i>\1</i>", x)
        return x
    out, notes, refs, tables, k = [], 0, 0, list(CPR_TABLES), 0
    level, prev_p, chapter = 3, None, ""
    def fn_ref(_):
        nonlocal refs
        refs += 1
        return f"\x00{refs}\x00"
    def para(x):
        nonlocal prev_p
        inl = []
        def take(m):
            nonlocal refs
            refs += 1; inl.append((refs, m.group(1)))
            return f"\x00{refs}\x00"
        x = re.sub(r" ?\[Footnote: ([^\]]+)\]", take, x)
        x = re.sub(r"(?<=[\w.,;:’”)])\*+(?:\[2\])?", fn_ref, x)
        # the references go in as markers and become <sup> after escaping, so they reach the app as superscripts, not as text
        out.append("<p>" + re.sub(r"\x00(\d+)\x00", r"<sup>\1</sup>", inline(x)) + "</p>"); prev_p = len(out) - 1
        for n, body in inl:
            nonlocal_notes(n, body)
    def nonlocal_notes(n, body):
        nonlocal notes
        notes += 1; assert n == notes, (n, notes)
        out.append(f'<aside epub:type="footnote"><p>{n}. {inline(body)}</p></aside>')
    while k < len(blocks):
        b = blocks[k]; k += 1
        n = norm(b)
        if b.startswith(" ") and not b.startswith("  "):  # a heading
            part = next((title for pat, title in CPR_PARTS if re.match(pat, n)), None)
            if part: out.append(f"<h2>{esc(part)}</h2>"); level = 3; chapter = part; continue
            if any(re.match(pat, n) for pat in CPR_DROP): continue
            n = re.sub(r"\s*§ \d+\.?$", "", n).replace("theSolution", "the Solution").replace("Schematism at of", "Schematism of").rstrip(".")
            n = re.sub(r"^§ I\.", "§ 1.", n)
            if re.match(r"(Chapter|APPENDIX|INTRODUCTION\. Of the Transcendental Faculty)", n): lv = 3
            elif re.match(r"(Section|SECTION|Transition to)", n): lv = 3 if chapter.startswith("Transcendental Dialectic, Book I:") else 4
            elif re.match(r"(I|II|III|IV|V|VI|VII)\. ", n): lv = 3 if not out or "Introduction" in out[-1] or level == 3 else 5
            else: lv = 5
            if re.match(r"§ \d+", n): lv = 4 if re.match(r"§ (1|9|10)\.", n) else 5
            if n == "Introductory": lv = 4
            n = re.sub(r"^INTRODUCTION\. ", "Introduction: ", n)
            n = n.replace("APPENDIX. ", "Appendix: ") if n.startswith("APPENDIX. ") else ("Appendix: Of the Amphiboly of the Conceptions of Reflection" if n == "APPENDIX" else n)
            if n.startswith("SECTION "): n = "Section " + n[8:]
            if chapter == "Transcendental Aesthetic": lv -= 1  # no chapters inside it
            out.append(f"<h{lv}>{esc(n)}</h{lv}>"); level = lv; continue
        if re.fullmatch(r"§ \d+", n): out.append(f"<h5>{n}</h5>"); continue
        if n in CPR_PARA_HEADS:
            lv, h = CPR_PARA_HEADS[n]
            if lv: out.append(f"<h{lv}>{esc(h or n.rstrip('.'))}</h{lv}>")
            continue
        if n in CPR_CAPS:
            lv, h, *sub = CPR_CAPS[n]
            out.append(f"<h{lv}>{esc(h)}</h{lv}>" + "".join(f"<h{lv + 1}>{esc(x)}</h{lv + 1}>" for x in sub)); continue
        if b.startswith("          "):  # a table: its blocks run together, given as a list
            while k < len(blocks) and blocks[k].startswith("          "): k += 1
            rows, ti = tables.pop(0), len(CPR_TABLES) - len(tables) - 1
            head = rows[0] if ti in (1, 3) else None
            items = rows[1:] if head else rows
            if head: out.append(f"<p>{inline(head)}</p>")
            li = []
            for x in items:
                x = re.sub(r"(?<=[\w.,;:’”)])\*", fn_ref, x)
                li.append(f"<li><p>{inline(x)}</p></li>")
            out.append("<ol>" + "".join(li) + "</ol>"); prev_p = len(out) - 1; continue
        m = re.match(r"\[?\*{0,2}(?:\[2\])?Footnote: (.*?)\]?$", n)
        if m:  # a footnote, after the paragraph citing it
            if notes == refs:  # nothing in the text marks it: marked at the end of the paragraph before
                refs += 1; out[prev_p] = re.sub(r"</p>$", f"<sup>{refs}</sup></p>", out[prev_p])
            nonlocal_notes(notes + 1, m.group(1)); continue
        if b.count("\n") >= 2 and max(len(l) for l in b.split("\n")) < 45 and not b.startswith(" "):  # verse
            out.append("<p>" + " / ".join(inline(l) for l in b.split("\n") if l.strip()) + "</p>"); continue
        para(b)
    assert not tables and refs == notes, (len(tables), refs, notes)
    return f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Critique of Pure Reason</title></head><body>{"".join(out)}</body></html>'

GUTENBERG = CACHE / "gutenberg"
MET_BOOKS = ["Alpha", "Little Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta", "Theta", "Iota", "Kappa", "Lambda", "Mu", "Nu"]
def aristotle_metaphysics(raw, verse):
    """Ross's translation of the Metaphysics, from the Internet Classics Archive's transcription split by book ("# Metaphysics — Book V",
    "## Part 2", each paragraph a line opening with a stray double quote, a lone quote between paragraphs): one XHTML document, a chapter
    per book ("Book V (Delta)") and a heading per chapter ("Chapter 2"; the transcription's "Part"). Verse quotations (lines found in
    `verse`) become one quotation with " / " between lines. The transcription's "--" is a dash; its single hyphens, which stand for
    both hyphens and dashes, are left as they are. Each book's capitalised first word is set in lower case after its capital."""
    norm = lambda x: re.sub(r"[^a-z]", "", x.lower())
    vset = {norm(v) for v in verse if norm(v)}
    out, book, first, run = [], 0, False, []
    def flush():
        if run: out.append("<blockquote><p>" + " / ".join(esc(typo(x)) for x in run) + "</p></blockquote>"); run.clear()
    for line in raw.replace("\r\n", "\n").split("\n"):
        t = line.strip()
        if t.startswith("# "):
            flush(); book += 1; first = True
            out.append(f"<h2>Book {toRoman_py(book)} ({MET_BOOKS[book - 1]})</h2>"); continue
        m = re.fullmatch(r"## Part (\d+)", t)
        if m: flush(); out.append(f"<h3>Chapter {m.group(1)}</h3>"); continue
        t = re.sub(r'\s+"$', "", re.sub(r'^"\s*', "", t)).strip()  # the stray quote opening each line, and the one some lines end with
        if not t: continue
        if norm(t) in vset and len(t) < 120: run.append(t.rstrip()); continue
        flush()
        t = t.replace("--", "—").replace(":-", ":")
        if first:
            t = re.sub(r"^(['\"]?)([A-Z])([A-Z]+)\b", lambda m: m.group(1) + m.group(2) + m.group(3).lower(), t); first = False
        out.append(f"<p>{esc(typo(t))}</p>")
    flush()
    assert book == 14, book
    return f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Metaphysics</title></head><body>{"".join(out)}</body></html>'

def aristotle_physics(raw, verse=None):
    """Hardie and Gaye's translation of the Physics, from the Internet Classics Archive's plain text ("BOOK II", "Part 3", paragraphs
    between blank lines, lines wrapped): one XHTML document, a chapter per book ("Book II") and a heading per chapter ("Chapter 3"; the
    archive's "Part"). The archive's header and copyright statement are dropped; its "--" is a dash."""
    t = raw.replace("\r\n", "\n")
    t = t[t.index("\nBOOK I\n") + 1:t.index("\nTHE END\n")]
    out, books, chapters = [], 0, 0
    for b in re.split(r"\n\s*\n", t):
        n = " ".join(b.split())
        if not n or re.fullmatch(r"-{20,}", n): continue
        m = re.fullmatch(r"BOOK ([IVX]+)", n)
        if m: books += 1; out.append(f"<h2>Book {m.group(1)}</h2>"); continue
        m = re.fullmatch(r"Part (\d+)", n)
        if m: chapters += 1; out.append(f"<h3>Chapter {m.group(1)}</h3>"); continue
        out.append(f"<p>{esc(typo(n.replace('--', '—')))}</p>")
    assert books == 8 and chapters == 71, (books, chapters)
    return f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Physics</title></head><body>{"".join(out)}</body></html>'

def xenophon_memorabilia(raw):
    """Dakyns's translation of the Memorabilia (1897), from a plain-text transcription: one XHTML document, a chapter per book
    ("Book IV") and a heading per chapter ("Chapter VI"; the transcription's bare Roman numeral). Dakyns prints no section numbers;
    the reference articles find a section by its words (XEN_MEM in js/reference.js). His notes, numbered from (1) in each chapter and
    printed after the paragraph that cites them, become footnotes numbered through the book; an indented block after a note goes on
    with that note, and anywhere else is a quotation, its lines joined by " / ". The transcription's {braces} mark transliterated
    Greek, set here in italics; its "--" is a dash."""
    t = raw.replace("\r\n", "\n")
    t = t[t.index("BOOK I\n"):t.index("End of the Project Gutenberg")]
    raw_blocks = [b for b in re.split(r"\n\s*\n", t) if b.strip()]
    def fix(x):
        x = " ".join(x.split()).replace("--", "—")
        return re.sub(r"\{([^{}]*)\}", lambda m: "\x01" + m.group(1) + "\x02", typo(x))
    def html(x): return esc(x).replace("\x01", "<i>").replace("\x02", "</i>")
    out, local, total, notes, books, in_note = [], {}, 0, 0, 0, False
    def refs(x):
        def ref(m):
            nonlocal total
            n = int(m.group(1))
            if n in local: return m.group(0)  # cited already: a number in the text itself
            total += 1; local[n] = total
            return f"<sup>{total}</sup>"
        return re.sub(r" ?\((\d+)\)", ref, x)
    for b in raw_blocks:
        n = " ".join(b.split())
        m = re.fullmatch(r"BOOK ([IV]+)", n)
        if m: books += 1; out.append(f"<h2>Book {m.group(1)}</h2>"); in_note = False; continue
        if re.fullmatch(r"[IVXL]+", n): out.append(f"<h3>Chapter {n}</h3>"); local.clear(); in_note = False; continue
        m = re.match(r" \((\d+)\)\s+(.*)", b, re.S)
        if m:
            k = local.pop(int(m.group(1)), None)  # a number is free again once its note is out (II.vi numbers two notes 14)
            assert k, ("note without a reference", b[:80])
            notes += 1; in_note = True
            out.append(f'<aside epub:type="footnote"><p>{k}. {html(fix(m.group(2)))}</p></aside>'); continue
        if b.startswith("    ") and in_note:
            out[-1] = out[-1].replace("</p></aside>", " " + html(fix(n)) + "</p></aside>"); continue
        if b.startswith("    "):
            lines = [fix(l) for l in b.split("\n") if l.strip()]
            out.append("<blockquote><p>" + refs(" / ".join(html(l) for l in lines)) + "</p></blockquote>"); continue
        in_note = False
        out.append(f"<p>{refs(html(fix(n)))}</p>")
    assert books == 4 and notes == total, (books, notes, total)
    return f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Memorabilia</title></head><body>{"".join(out)}</body></html>'

def toRoman_py(n):
    out = ""
    for v, r in [(10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]:
        while n >= v: out += r; n -= v
    return out

def heading_text(t):
    """A Gutenberg heading as the app shows it: "I   THE SCIENTIFIC LITERATURE ..." -> "I. The Scientific Literature ...",
    "( a )  Recent ..." -> "(a) Recent ...", "“ A Beautiful Dream ”" -> "“A Beautiful Dream”"."""
    t = " ".join(t.replace(" ", " ").split())
    t = re.sub(r"\(\s*([a-z])\s*\)", r"(\1)", t)
    t = re.sub(r"([“‘])\s+", r"\1", t); t = re.sub(r"\s+([”’])", r"\1", t)
    m = re.fullmatch(r"([IVXL]+)\.?\s+(.+)", t)
    if m and m.group(2).isupper(): return f"{m.group(1)}. {title_case(m.group(2))}"
    letters = [c for c in t if c.isalpha()]
    if letters and sum(c.isupper() for c in letters) / len(letters) > 0.8 and not re.fullmatch(r"[IVXL]+", t): return title_case(t)
    return t.rstrip(".")
def gutenberg_epub(folder):
    """A Project Gutenberg EPUB: the work's own files in spine order (not Gutenberg's header and licence, the title page, the
    contents or the general index), each as XHTML the build reads like a Standard Ebooks file. Its page-number markers become page
    breaks with the printed page, its lettered footnotes numbered endnotes, its headings set as the app shows headings."""
    from bs4 import BeautifulSoup
    oebps = next(folder.rglob("content.opf")).parent
    opf = (oebps / "content.opf").read_text(encoding="utf-8")
    man = {m.group(1): m.group(2) for m in re.finditer(r'<item\b[^>]*\bid="([^"]+)"[^>]*\bhref="([^"]+)"', opf)}
    man.update({m.group(2): m.group(1) for m in re.finditer(r'<item\b[^>]*\bhref="([^"]+)"[^>]*\bid="([^"]+)"', opf)})
    spine = [man[i] for i in re.findall(r'<itemref idref="([^"]+)"', opf) if i in man]
    notes, docs, seen_h2 = {}, [], False
    for href in spine:
        soup = BeautifulSoup((oebps / href).read_text(encoding="utf-8"), "xml")
        for fn in soup.select("div.footnote"):  # the notes, wherever Gutenberg put them
            a = fn.find("a"); nid = fn.get("id")
            if a is not None:
                nxt = a.next_sibling; a.decompose()
                if isinstance(nxt, str): nxt.replace_with(re.sub(r"^\s*\.\s*", "", nxt))
            notes[nid] = fn; fn.extract()
        heads = [" ".join(h.get_text(" ").split()) for h in soup.find_all(["h1", "h2"])]
        words = len(soup.body.get_text(" ").split()) if soup.body else 0
        if not soup.body or any(re.match(r"(The Project Gutenberg eBook|THE FULL PROJECT GUTENBERG|CONTENTS$|INDEX$)", h) for h in heads): continue
        if not soup.find("h2"):
            if not seen_h2 or words < 40: continue   # the title page, an empty divider
        seen_h2 = True
        for sp in soup.select("span.x-ebookmaker-pageno"):
            sp.attrs = {"epub:type": "pagebreak", "title": sp.get("title", "")}; sp.clear()
        for a in soup.find_all("a"):
            h = a.get("href", "")
            if "#f" in h and a.find("sup"):
                a.attrs = {"epub:type": "noteref", "href": "endnotes.xhtml#" + h.split("#")[1]}; a.string = h.split("#")[1][1:]
            elif not h and a.get("id") and not a.contents: a.decompose()
            else: a.unwrap()
        for r in soup.find_all("a", attrs={"epub:type": "noteref"}):  # two marks side by side would read as one number
            prev = r.previous_sibling
            if getattr(prev, "name", None) == "a" and prev.get("epub:type") == "noteref": r.insert_before("\u2009")
        for el in soup.find_all(["h1", "h2", "h3", "h4"]):
            refs = [r.extract() for r in el.find_all("a", attrs={"epub:type": "noteref"})]
            txt = heading_text(el.get_text(" "))
            el.clear(); el.append(txt)
            for r in refs: el.append(r)
        for sp in soup.find_all("span"):
            if sp.get("epub:type") != "pagebreak": sp.unwrap()
        docs.append(str(soup))
    ol = "".join(f'<li id="{nid}">{"".join(str(c) for c in fn.find_all("p", recursive=False)) or "<p>" + fn.get_text(" ") + "</p>"}</li>' for nid, fn in notes.items())
    endnotes = f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Notes</title></head><body><section epub:type="endnotes"><h2>Notes</h2><ol>{ol}</ol></section></body></html>'
    return docs, endnotes

def xhtml_body(elements):
    from lxml import etree
    body = "".join(etree.tostring(el, encoding="unicode", with_tail=False) for el in elements)
    return '<html xmlns="http://www.w3.org/1999/xhtml"><head/><body>' + body + '</body></html>'


def gilman_wallpaper(raw):
    from lxml import html
    doc = html.fromstring(raw.encode(), parser=html.HTMLParser(encoding="utf-8"))
    elements = [html.fromstring("<h2>The Yellow Wallpaper</h2>")]
    for el in doc.xpath("//body/hr")[0].itersiblings():
        if el.tag == "pre": break
        if el.tag == "p" and el.text_content().strip(): elements.append(el)
    return xhtml_body(elements)


def lucretius_nature(raw):
    from lxml import html
    doc = html.fromstring(raw.encode(), parser=html.HTMLParser(encoding="utf-8"))
    first = next(h for h in doc.xpath("//h2") if h.text_content().strip() == "BOOK I")
    elements = []
    for el in [first, *first.itersiblings()]:
        words = el.text_content().strip()
        if not words: continue
        if el.tag == "pre":
            if "End of the Project Gutenberg" in words: break
            for stanza in re.split(r"\n\s*\n", words):
                verse = html.Element("p")
                verse.text = " / ".join(line.strip() for line in stanza.splitlines())
                elements.append(verse)
        elif el.tag in ("h2", "p"):
            book = re.fullmatch(r"BOOK ([IVX]+)", words)
            heading = html.Element("h2" if book else "h3")
            heading.text = "Book " + book[1] if book else heading_text(words)
            elements.append(heading)
    assert sum(h.tag == "h2" for h in elements) == 6
    return xhtml_body(elements)


def dawn_of_day(raw):
    from lxml import html
    doc = html.fromstring(raw.encode(), parser=html.HTMLParser(encoding="utf-8"))
    for page in doc.find_class("tei-pb"):
        page.set("role", "doc-pagebreak")
        page.set("title", page.get("id", "").removeprefix("page"))
    for a in doc.xpath("//a[starts-with(@href, '#note_')]"):
        number = a.get("href").split("_")[-1]
        a.clear(keep_tail=True)
        a.tag = "sup"
        a.text = number
    for span in doc.xpath("//span[contains(@style,'italic')]"):
        span.tag = "i"
    chapters = []
    for heading in doc.xpath("//h1"):
        title = heading.text_content().strip()
        if title in ("Introduction.", "Author's Preface.", "Footnotes") or re.fullmatch(r"Book [IV]+\.", title):
            chapter = heading.getparent()
            for sub in chapter.xpath(".//h2"): sub.tag = "h3"
            heading.tag = "h2"
            chapters.append(chapter)
    for dt in doc.find_class("tei-notelabel"):
        dd = dt.getnext()
        if dd is not None and dd.tag == "dd":
            dd.tag = "div"
            dd.set("class", "footnote")
            dd.text = dt.text_content().strip() + " " + (dd.text or "")
            dt.drop_tree()
    assert len(chapters) == 8
    return xhtml_body(chapters)


def harlem_shadows(raw):
    from lxml import html
    doc = html.fromstring(raw.encode(), parser=html.HTMLParser(encoding="utf-8"))
    for page in doc.find_class("pagenum"): page.drop_tree()
    for stanza in doc.find_class("stanza"):
        lines = [" ".join(line.text_content().split()) for line in stanza.xpath("./span")]
        if lines:
            stanza.clear(keep_tail=True)
            stanza.tag = "p"
            stanza.text = " / ".join(lines)
    first = next(h for h in doc.xpath("//h2") if h.text_content().strip() == "INTRODUCTION")
    sections = []
    for el in [first, *first.itersiblings()]:
        if "*** END OF THE PROJECT GUTENBERG" in el.text_content(): break
        sections.append(el)
    return xhtml_body(sections)


def sacred_wood(raw):
    from lxml import html
    doc = html.fromstring(raw.encode(), parser=html.HTMLParser(encoding="utf-8"))
    for page in doc.find_class("pageno"):
        page.set("role", "doc-pagebreak")
        page.set("title", page.text_content().strip())
    for sup in doc.xpath("//a[starts-with(@href,'#f')]/sup"):
        sup.text = sup.text.strip("[]")
    first = doc.get_element_by_id("intro").getparent()
    last = doc.find_class("footnote")[-1]
    sections = []
    for el in [first, *first.itersiblings()]:
        sections.append(el)
        if el is last: break
    assert sections[-1] is last
    return xhtml_body(sections)


def burnet_early(raw):
    from lxml import html
    doc = html.fromstring(raw.encode(), parser=html.HTMLParser(encoding="utf-8"))
    first = doc.xpath("//h2")[0].getparent()
    for pg in doc.find_class("pageno"):
        pg.set("role", "doc-pagebreak")
        pg.set("title", pg.text_content().strip())
    for a in doc.xpath("//a[starts-with(@href,'#f')]/sup"):
        if re.fullmatch(r"\[\d+\]", a.text or ""): a.text = a.text.strip("[]")
    elements = []
    for el in [first, *first.itersiblings()]:
        if "END OF THE PROJECT GUTENBERG" in el.text_content()[:100]: break
        elements.append(el)
    return xhtml_body(elements)


def augustine_confessions(raw):
    from lxml import html
    doc = html.fromstring(raw.encode("utf-8"), parser=html.HTMLParser(encoding="utf-8"))
    start = next(h for h in doc.xpath("//h2") if h.text_content().strip() == "BOOK I")
    contents = []
    for el in [start, *start.itersiblings()]:
        if el.tag == "pre":
            if "End of the Project Gutenberg" in el.text_content(): break
            el.tag = "blockquote"
            el.text = " / ".join(line.strip() for line in el.text_content().splitlines() if line.strip())
        if el.tag == "h2": el.text = el.text.strip().replace("BOOK", "Book")
        if el.tag == "h4": el.tag = "p"
        contents.append(el)
    assert sum(el.tag == "h2" for el in contents) == 13
    return xhtml_body(contents)


def bergson_time(raw):
    from lxml import html
    doc = html.fromstring(raw.encode("utf-8"), parser=html.HTMLParser(encoding="utf-8"))
    for pn in doc.find_class("pagenum"):
        pn.set("role", "doc-pagebreak")
        pn.set("title", pn.text_content().strip("[]").split()[-1])
    for ref in doc.find_class("fnanchor"):
        ref.tag = "sup"
        ref.text = ref.get("href").rsplit("_", 1)[-1]
    for note in doc.find_class("footnote"):
        label = note.find_class("label")[0]
        label.text = label.getparent().get("href").rsplit("_", 1)[-1] + "."
    for side in doc.find_class("sidenote"):
        side.tag = "h3"
        if side.text and side.text.lstrip().startswith("[Sidenote:"):  # one sidenote keeps the transcriber's bracket
            side.text = side.text.lstrip()[len("[Sidenote:"):].lstrip()
            last = side if not len(side) else side[-1]
            if last is side: side.text = side.text.rstrip().rstrip("]")
            else: last.tail = (last.tail or "").rstrip().rstrip("]")
    figures = ["A line from M branches at O toward X and Y.",
               "A single curve runs from M through O and X to Y."]
    for image, description in zip(doc.xpath("//div[@class='figleft']/img"), figures, strict=True):
        image.tag = "p"
        image.text = "[Diagram: " + description + "]"
    epigraph = next(p for p in doc.xpath("//p") if "PLOTINUS" in p.text_content())
    contents, in_contents = [], False
    for el in [epigraph, *epigraph.itersiblings()]:
        label = el.text_content().strip() if el.tag in ("h4", "h5") else ""
        if label == "INDEX": break
        if label == "CONTENTS": in_contents = True
        if label == "CHAPTER I": in_contents = False
        if in_contents: continue
        if label:
            chapter = re.fullmatch(r"CHAPTER ([IV]+)", label)
            el.tag = "h2" if chapter or el.xpath(".//a[@id='CONCLUSION' or @id='TRANSLATORS_PREFACE' or @id='AUTHORS_PREFACE' or @id='BIBLIOGRAPHY']") else "h3"
            # Keep any footnote attached to a chapter subtitle.
            if el.text and el.text.strip(): el.text = title_case(el.text)
            for a in el.xpath("./a[text()]"):
                a.text = "Chapter " + chapter.group(1) if chapter else title_case(a.text)
        contents.append(el)
    return xhtml_body(contents)


def berkeley_dialogues(raw):
    from html import escape
    start = raw.index("THE FIRST DIALOGUE")
    end = raw.index("End of the Project Gutenberg EBook", start)
    out = []
    for paragraph in re.split(r"\n\s*\n", raw[start:end].strip()):
        text = " ".join(paragraph.split())
        if re.fullmatch(r"THE (FIRST|SECOND|THIRD) DIALOGUE", text):
            out.append(f"<h2>{text.title()}</h2>")
        else:
            # the transcription's _emphasis_ as italics, "--" as a dash and straight quotes as curly ones
            out.append(f"<p>{typo_dashes(re.sub(r'(?<![A-Za-z0-9])_([^_]+)_(?![A-Za-z0-9])', r'<i>\1</i>', escape(text, quote=False)))}</p>")
    return '<html xmlns="http://www.w3.org/1999/xhtml"><head><title>Three Dialogues</title></head><body>' + "".join(out) + "</body></html>"


def burke_sublime(raw):
    """The Inquiry alone, out of the first volume of Nimmo's Works: from its title to the next work, the Nimmo page numbers kept as
    page breaks, the Gutenberg footnotes (numbered through the volume) as superscripts and notes, the book's own contents list left
    out (the app draws its own), each Part a chapter and each Section under it."""
    from lxml import html
    doc = html.fromstring(raw.encode(), parser=html.HTMLParser(encoding="utf-8"))
    for page in doc.find_class("pagenum"):
        page.set("role", "doc-pagebreak"); page.set("title", page.get("title") or page.get("id", "").removeprefix("Page_"))
    for a in doc.find_class("fnanchor"):
        n = re.search(r"Footnote_(\d+)_", a.get("href", "")).group(1)
        a.clear(keep_tail=True); a.tag = "sup"; a.text = n
        for k in list(a.attrib): del a.attrib[k]
    for fn in doc.find_class("footnote"):
        ps = fn.xpath("./p")
        rest = [el for el in fn if el is not (ps[0] if ps else None)]
        if ps and rest:  # a note set over several parts (a line of verse and its author): one paragraph, its parts apart
            words = [" ".join(el.text_content().split()) for el in rest]
            ps[0].append(html.fromstring(f"<span>{esc(' — '.join(w for w in words if w))}</span>"))
            for el in rest: el.drop_tree()
        label = fn.find_class("label")
        if label:
            n = label[0].text_content().strip("[] ")
            parent = label[0].getparent()
            parent.drop_tree() if parent.tag == "a" else label[0].drop_tree()
            first = fn.find(".//p")
            (first if first is not None else fn).text = n + ". " + ((first if first is not None else fn).text or "").lstrip()
    for h in doc.xpath("//h2|//h3"):
        for br in h.xpath(".//br"): br.tail = " " + (br.tail or ""); br.drop_tree()
    def tc(x):
        x = title_case(x)
        x = re.sub(r"\b(Ii|Iii|Iv|Vi|Vii|Viii|Ix|Xi|Xii|Xiii|Xiv|Xv|Xvi|Xvii|Xviii|Xix|Xx|Xxi|Xxii|Xxiii|Xxiv|Xxv|Xxvi|Xxvii)\b", lambda m: m[1].upper(), x)
        return re.sub(r"(?<=\s)(Into|With|Concerning|Not|Further|Why|How)(?=\s)", lambda m: m[1].lower() if m[1] in ("Into", "With") else m[1], x)
    heads = doc.xpath("//h2")
    start = next(h for h in heads if " ".join(h.text_content().split()).startswith("A PHILOSOPHICAL INQUIRY"))
    stop = next(h for h in heads if " ".join(h.text_content().split()).startswith("A SHORT ACCOUNT"))
    out = []
    body = start.getparent()
    kids = list(body)
    i0, i1 = kids.index(start), kids.index(stop)
    for el in kids[i0:i1]:
        if not isinstance(el.tag, str): continue  # comments
        t = " ".join(el.text_content().split()) if el.tag in ("h2", "h3") else ""
        if el.tag == "h2": el.text = tc(t.rstrip(".")) if t != t.lower() else t
        if el.tag == "h3":
            m = re.match(r"(SECTION [IVXL\[\]]+)\.?\s*(.*)", t)
            el.text = ("Section " + m[1].split(" ", 1)[1] + ". " + tc(m[2].rstrip("."))) if m else tc(t.rstrip(":").rstrip("."))
            for c in list(el): el.remove(c)
        if el.tag == "h2": [el.remove(c) for c in list(el)]
        out.append(el)
    # the book's own contents list: from its heading to the Introduction, left out
    keep, skip = [], False
    for el in out:
        t = " ".join(el.text_content().split())
        if el.tag == "h2" and t.lower().startswith("contents"): skip = True; continue
        if el.tag == "h2" and skip and t.lower().startswith("introduction"): skip = False
        if not skip: keep.append(el)
    return xhtml_body(keep)


def schopenhauer_pessimism(raw):
    """Saunders's Studies in Pessimism from Gutenberg's 8-bit plain text: the translator's note and the nine essays, each a chapter;
    paragraphs from blank lines, _italics_, indented verse and quotations as quotations with their line breaks, the
    "[Footnote n: …]" notes numbered through the book and set as notes, and the rows of asterisks between observations left out."""
    raw = raw.replace("\r\n", "\n")
    body = raw[raw.index("\nNOTE.\n"):raw.index("***END OF THE PROJECT GUTENBERG")]
    heads = {"NOTE.": "Translator\u2019s Note", "ON THE SUFFERINGS OF THE WORLD.": "On the Sufferings of the World", "THE VANITY OF EXISTENCE.": "The Vanity of Existence",
             "ON SUICIDE.": "On Suicide", "IMMORTALITY:[1] A DIALOGUE.": "Immortality: A Dialogue", "PSYCHOLOGICAL OBSERVATIONS.": "Psychological Observations",
             "ON EDUCATION.": "On Education", "OF WOMEN.": "Of Women", "ON NOISE.": "On Noise", "A FEW PARABLES.": "A Few Parables"}
    paras = [p for p in re.split(r"\n\s*\n", body) if p.strip()]
    out, count, local = [], 0, {}
    def inline(x):
        x = esc(x)
        x = re.sub(r"_([^_]+)_", r"<i>\1</i>", x)
        x = re.sub(r"\[Greek: ([^\]]+)\]", r"<i>\1</i>", x)  # Gutenberg's transliteration of Saunders's Greek, set as a foreign word
        x = re.sub(r"\[(\d+)\]", lambda m: f"<sup>{local[m[1]]}</sup>" if m[1] in local else m[0], x)
        return typo_dashes(x)
    for p in paras:
        lines = [l for l in p.split("\n") if l.strip()]; one = " ".join(l.strip() for l in lines)
        if one in heads:
            local.clear()
            out.append(f"<h2>{esc(heads[one])}</h2>")
            # the note on the dialogue's title word comes under the title, as the translator's remark on it
            if "[1]" in one: local["title"] = True
            continue
        if re.fullmatch(r"[\s*]+", p): continue
        m = re.match(r"\[Footnote:? (\d+):\s*(.*)\]$", one, re.S)
        if m and local.pop("title", None):
            out.append(f"<p>{inline(m[2])}</p>"); continue
        if m:
            n = local.get(m[1]) or count
            out.append(f'<div class="footnote"><p>{n}. {inline(m[2])}</p></div>'); continue
        # note references in this paragraph get the book's next numbers, in order
        for r in re.findall(r"\[(\d+)\]", one): count += 1; local[r] = count
        if all(l.startswith("  ") for l in lines if l.strip()) and not one.startswith("*"):
            out.append("<blockquote><p>" + " / ".join(inline(l.strip()) for l in lines if l.strip()) + "</p></blockquote>"); continue
        out.append("<p>" + inline(one) + "</p>")
    return '<html xmlns="http://www.w3.org/1999/xhtml"><head/><body>' + "\n".join(out) + '</body></html>'


def spinoza_ttp(raw):
    """Elwes's translation of the Theologico-Political Treatise (1883), from Project Gutenberg's four HTML files (989–992), which
    the build joins in order with a NUL between them. The Preface and the twenty chapters are the book's chapters; the author's
    endnotes, printed at the end of each file, become footnotes after the paragraph citing them. Left out: Gutenberg's headers and
    licences, each file's table of contents (the chapter summaries; the app draws its own contents), and what the transcription
    added to Elwes: its volunteer's sentence numbers "(1)", "(16:4)" (its own note says it added them), part IV's search strings
    "[16:1]", the Strong's concordance numbers after four transliterated Hebrew words, and its braced glosses "{insights}" (two
    braces that stand for Elwes's Greek words read "Greek word"). A number in brackets that doesn't follow the running sentence
    count is Spinoza's own list and stays (two, in chapter IV). Three note marks the transcription gives as bare numbers become
    notes, and two misprinted sentence numbers go. The chronology in chapter IX keeps one row a line. " - " is a dash."""
    from lxml import html
    notes, note_chapter, chapters, kept = {}, {}, [], []

    def clean(x, state):
        x = " ".join(x.split())
        x = re.sub(r"\[\d+:[0-9A-Z]+\]\s*", "", x)
        x = re.sub(r",? Strong:\d+,?", "", x)
        x = x.replace("{Greek} word", "Greek word").replace("{a Greek word}", "a Greek word")
        x = re.sub(r"\s*\{[^}]*\}", "", x)
        for a, b in (("constancy(3)", "constancy [Endnote 3]"), ("self-evident (6)", "self-evident [Endnote 6]"),
                     ("writings (17).", "writings [Endnote 17]."), ("(891) ", ""), ("recorded. (119) For", "recorded. For")):
            x = x.replace(a, b)
        def num(m):
            n = int(m.group(2))
            if m.group(1) or state["next"] - 3 <= n <= state["next"] + 5:
                state["next"] = n + 1 if m.group(1) else max(state["next"], n + 1); return ""
            kept.append(m.group(0)); return m.group(0)
        x = re.sub(r"\((\d+:)?(\d+)\)\s?", num, x)
        x = re.sub(r"\s+-\s+", "—", x)
        x = re.sub(r"\s+([,.;:])", r"\1", x)
        return typo(x.strip())

    def marks(x):
        found = [int(n) for n in re.findall(r"\[Endnote (\d+)\]", x)]
        return re.sub(r"\s*\[Endnote (\d+)\]", lambda m: f"<sup>{m.group(1)}</sup>", x), found

    for part in raw.split("\x00"):
        els = list(html.fromstring(part).find("body"))
        heads = [k for k, el in enumerate(els) if el.tag == "h3"]
        end = next(k for k in heads if "ENDNOTES" in els[k].text_content())
        ch = None
        for el in els[end + 1:]:
            t = " ".join(el.text_content().split())
            mc = re.fullmatch(r"Chapter ([IVXL]+)\.?", t, re.I)
            if mc: ch = mc.group(1).upper()
            m = re.match(r"\[?Endnote (\d+)\]?\.?\s*(.*)", t)
            if m: notes[int(m.group(1))] = clean(m.group(2), {"next": 1}); note_chapter[int(m.group(1))] = ch
        starts = [k for k in heads if k < end]
        for h, nxt in zip(starts, starts[1:] + [end]):
            title = re.sub(r"^\[\d+:0\]\s*", "", " ".join(els[h].text_content().split()))
            m = re.match(r"CHAPTER ([IVXL]+)\.?\s*-?\s*(.*)", title)
            heading = f"Chapter {m.group(1)}: " + re.sub(r"\. (\w)", lambda w: ". " + w.group(1).upper(), title_case(m.group(2).rstrip("."))) if m else "Preface"
            state, blocks, cited = {"next": 1}, [], []
            for el in els[h + 1:nxt]:
                if el.tag == "pre":  # the chronology: a row the edition breaks over two lines is one row
                    rows = []
                    for line in el.text_content().splitlines():
                        if not line.strip(): continue
                        if rows and not re.search(r"\d\s*$", rows[-1]) and rows[-1].strip() != "Years.": rows[-1] += " " + line.strip()
                        else: rows.append(line)
                    for line in rows:
                        line = " ".join(re.sub(r"(\s*\.){3,}\s*", " … ", line).split())
                        x, f = marks(esc(typo(line))); cited += f
                        blocks.append(f"<p>{x}</p>"); blocks += [("note", n) for n in f]
                    continue
                if not el.text_content().strip() or el.get("class") in ("t3", "t3b"): continue
                x, f = marks(esc(clean(el.text_content(), state))); cited += f
                blocks.append(f"<p>{x}</p>"); blocks += [("note", n) for n in f]
            chapters.append([heading, blocks, cited])
    cited = [n for c in chapters for n in c[2]]
    assert sorted(cited) == sorted(notes) == list(range(1, 34)), (cited, sorted(notes))
    assert len(chapters) == 21 and kept == ["(1)", "(2)"], (len(chapters), kept)
    out = []
    for heading, blocks, _ in chapters:
        out.append(f"<h2>{esc(heading)}</h2>")
        out += [f'<aside epub:type="footnote"><p>{b[1]}. {esc(notes[b[1]])}</p></aside>' if isinstance(b, tuple) else b for b in blocks]
    return f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Theologico-Political Treatise</title></head><body>{"".join(out)}</body></html>'


def typo_dashes(x):
    """A plain transcription's "--" as an em dash and straight quotes as curly ones."""
    x = x.replace("--", "\u2014")
    x = re.sub(r'(^|[\s(\[\u2014>])"', "\\1\u201c", x).replace('"', "\u201d")
    x = re.sub(r"(?<=\w)'(?=\w)", "\u2019", x)
    x = re.sub(r"(^|[\s(\[\u2014\u201c>])'", "\\1\u2018", x).replace("'", "\u2019")
    return x


CONVERT = {"burke_sublime": burke_sublime, "schopenhauer_pessimism": schopenhauer_pessimism, "dawn_of_day": dawn_of_day, "harlem_shadows": harlem_shadows, "sacred_wood": sacred_wood, "gilman-wallpaper": gilman_wallpaper, "burnet-early": burnet_early, "lucretius-nature": lucretius_nature, "augustine_confessions": augustine_confessions, "bergson_time": bergson_time, "berkeley_dialogues": berkeley_dialogues, "kant_groundwork": kant_groundwork, "spinoza_ethics": spinoza_ethics, "kant_critique": kant_critique, "aristotle_metaphysics": aristotle_metaphysics, "aristotle_physics": aristotle_physics, "xenophon_memorabilia": xenophon_memorabilia, "spinoza_ttp": spinoza_ttp}

def clone(url, dest):
    if not dest.exists():
        dest.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["git", "clone", "-q", "--depth", "1", url, str(dest)], check=True)

def spine(repo):
    opf = (SE / repo / "src/epub/content.opf").read_text(encoding="utf-8")
    return [re.sub(r"\.xhtml$", "", m) for m in re.findall(r'<itemref idref="([^"]+)"', opf)]

STARS = """<canvas id="sky" width="400" height="600" style="position:absolute;inset:0"></canvas><script>
  const c = document.getElementById("sky").getContext("2d"), g = c.createRadialGradient(200, 170, 30, 200, 300, 460);
  g.addColorStop(0, "#2a3c63"); g.addColorStop(1, "#090d1a"); c.fillStyle = g; c.fillRect(0, 0, 400, 600);
  let seed = 1785; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 300; i++) { const x = rnd() * 400, y = rnd() * 600, z = rnd(); c.globalAlpha = 0.3 + 0.7 * z * z; c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, 0.35 + 1.4 * z * z * z, 0, 7); c.fill(); }
</script>"""

async def cover(browser, bk, path):
    svg = (SE / bk["repo"] / "src/epub/images/cover.svg").read_text(encoding="utf-8") if bk.get("repo") else ""
    page = await browser.new_page(viewport={"width": 400, "height": 600})
    if bk.get("cover"):
        if bk["cover"].get("art_repo"):  # the painting another Standard Ebooks edition uses (its images/cover.jpg, public domain)
            jpg = SE / bk["cover"]["art_repo"] / "images" / "cover.jpg"
            art = "url(data:image/jpeg;base64," + base64.b64encode(jpg.read_bytes()).decode() + ") center/cover"
        else: art = "none" if bk["cover"].get("art") == "stars" else "url(" + re.search(r'xlink:href="(data:image/jpeg;base64,[^"]+)"', svg).group(1) + ") center/cover"
        font = lambda w: "data:font/woff2;base64," + base64.b64encode((FONT / f"LeagueSpartan-{w}.woff2").read_bytes()).decode()
        c = bk["cover"]
        await page.set_content(f"""<style>@font-face{{font-family:LS;font-weight:700;src:url({font('Bold')})}}@font-face{{font-family:LS;font-weight:600;src:url({font('SemiBold')})}}
          body{{margin:0;width:400px;height:600px;position:relative;background:{art}}}
          .box{{position:absolute;left:15px;right:15px;bottom:15px;background:rgba(0,0,0,.75);color:#fff;text-align:center;padding:20px 18px 22px}}
          h1{{margin:0;font:700 {c['size']}px/1.08 LS;text-transform:uppercase;letter-spacing:.01em}} p{{margin:12px 0 0;font:600 14px/1 LS;text-transform:uppercase;letter-spacing:.06em}}</style>
          <body>{STARS if c.get('art') == 'stars' else ''}<div class="box"><h1>{c['title']}</h1><p>{bk['text']['author']}</p></div></body>""")
        await page.evaluate("document.fonts.ready")
    else:
        await page.set_content(f'<body style="margin:0"><img style="width:400px;height:600px;display:block" src="data:image/svg+xml;base64,{base64.b64encode(svg.encode()).decode()}"></body>')
    await page.wait_for_timeout(400)
    await page.screenshot(path=str(path), type="jpeg", quality=82)
    await page.close()

def art_clone(repo):
    """Only the painting and the colophon that credits it, from a Standard Ebooks repository."""
    dest = SE / repo
    if (dest / "images" / "cover.jpg").exists(): return
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["git", "clone", "-q", "--depth", "1", "--filter=blob:none", "--sparse", f"https://github.com/standardebooks/{repo}", str(dest)], check=True)
    subprocess.run(["git", "-C", str(dest), "sparse-checkout", "set", "--no-cone", "/images/cover.jpg", "/src/epub/text/colophon.xhtml"], check=True)

async def covers_only(books):
    """python3 tools/build_classics.py --covers [ID ...]: redraw the covers alone, leaving the texts as they are."""
    for bk in books:
        if bk.get("cover", {}).get("art_repo"): art_clone(bk["cover"]["art_repo"])
        elif bk.get("repo"): clone(f"https://github.com/standardebooks/{bk['repo']}", SE / bk["repo"])
    clone("https://github.com/theleagueof/league-spartan", FONT.parent.parent)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for bk in books:
            await cover(browser, bk, OUT / f"{bk['id']}.jpg"); print(f"{bk['id']}: cover")
        await browser.close()

async def main(only):
    books = [b for b in BOOKS if not only or b["id"] in only]
    if COVERS: return await covers_only(books)
    for bk in books:
        if bk.get("repo"): clone(f"https://github.com/standardebooks/{bk['repo']}", SE / bk["repo"])
        elif bk.get("epub_source"):
            es = bk["epub_source"]; GUTENBERG.mkdir(parents=True, exist_ok=True); f = GUTENBERG / es["file"]
            if not f.exists():
                import urllib.request; urllib.request.urlretrieve(es["url"], f)
            dest = TEXTS / bk["id"]
            if not dest.exists():
                import zipfile; zipfile.ZipFile(f).extractall(dest)
        elif bk["text_source"].get("commit"):
            dest = TEXTS / bk["id"]
            if not dest.exists(): dest.parent.mkdir(parents=True, exist_ok=True); subprocess.run(["git", "clone", "-q", bk["text_source"]["repo"], str(dest)], check=True)
        else:
            clone(bk["text_source"]["repo"], TEXTS / bk["id"])
            for k, more in enumerate(bk["text_source"].get("more", []), 2): clone(more["repo"], TEXTS / f'{bk["id"]}-{k}')
    for bk in books:
        if bk.get("cover", {}).get("art_repo"): art_clone(bk["cover"]["art_repo"])
    if any(b.get("cover") for b in books): clone("https://github.com/theleagueof/league-spartan", FONT.parent.parent)
    OUT.mkdir(parents=True, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", str(APP)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch()
            page = await browser.new_page()
            await page.route(re.compile(r"^https://(fonts|cdnjs|commons)\."), lambda r: r.abort())
            await page.goto(f"http://localhost:{PORT}/index.html"); await page.wait_for_function("typeof domToBlocks === 'function'")
            for bk in books:
                if bk.get("repo"):
                    text_dir = SE / bk["repo"] / "src/epub/text"
                    names = bk.get("files") or [n for n in spine(bk["repo"]) if n not in SKIP | bk.get("skip", set())]
                    files = [(text_dir / f"{n}.xhtml").read_text(encoding="utf-8") for n in names]
                    if bk.get("heading_file"):
                        index = names.index(bk["heading_file"])
                        files[index] = re.sub(r"(<body[^>]*>)", lambda m: m[1] + "<h2>" + esc(bk["text"]["title"]) + "</h2>", files[index], count=1)
                    en = text_dir / "endnotes.xhtml"; endnotes = en.read_text(encoding="utf-8") if en.exists() else None
                elif bk.get("epub_source"):
                    names = []
                    files, endnotes = gutenberg_epub(TEXTS / bk["id"])
                else:
                    names = []
                    ts = bk["text_source"]
                    if ts.get("commit"):  # files at a pinned commit, and (Metaphysics) the verse lines marked ("> ") at another
                        show = lambda c, f: subprocess.run(["git", "-C", str(TEXTS / bk["id"]), "show", f"{c}:{f}"], capture_output=True, text=True, check=True).stdout
                        raw = "\n".join(show(ts["commit"], f) for f in ts["files"])
                        names_v = subprocess.run(["git", "-C", str(TEXTS / bk["id"]), "ls-tree", "--name-only", ts["verse_commit"], ts["verse_dir"]], capture_output=True, text=True, check=True).stdout.split() if ts.get("verse_commit") else []
                        verse = [l[2:] for f in names_v if f.endswith(".md") for l in show(ts["verse_commit"], f).split("\n") if l.startswith("> ")]
                        files, endnotes = [CONVERT[ts["convert"]](raw, verse)], None
                    else:  # one file, or (more) several, read in order and joined with a NUL
                        srcs = [(TEXTS / bk["id"], ts)] + [(TEXTS / f'{bk["id"]}-{k}', m) for k, m in enumerate(ts.get("more", []), 2)]
                        raw = "\x00".join((d / m["file"]).read_text(encoding=m.get("encoding", ts.get("encoding", "latin-1"))) for d, m in srcs)
                        files, endnotes = [CONVERT[ts["convert"]](raw)], None
                r = await page.evaluate(BUILD, {"id": bk["id"], "flatten": bool(bk.get("flatten")), "files": files, "endnotes": endnotes, "unwrap": bk.get("unwrap"), "drop": bk.get("drop") or [],
                                                "parts": [n.startswith("part-") for n in names] if bk.get("parts") else None})
                for s in r["sections"]:
                    if bk.get("partOf") and re.fullmatch(r"Part [IVX]+", s["label"]): s["label"] = f'{bk["partOf"]}, {s["label"]}'
                rec = {**{k: v for k, v in bk["text"].items() if v}, "lang": r["lang"], "sections": r["sections"],
                       "source": {"name": "Standard Ebooks", "kind": "EPUB", "pages": 0} if bk.get("repo") else {"name": "Project Gutenberg", "kind": "EPUB", "pages": 0} if bk.get("epub_source") else {"name": bk["text_source"].get("source_name", "a public-domain transcription"), "kind": "Text", "pages": 0}}
                (OUT / f"{bk['id']}.json").write_text(json.dumps({"text": rec, "content": r["blocks"]}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
                await cover(browser, bk, OUT / f"{bk['id']}.jpg")
                print(f"{bk['id']}: {len(r['blocks'])} blocks, {r['notes']} notes, {len(r['sections'])} chapters, {(OUT / (bk['id'] + '.json')).stat().st_size // 1024} KB")
            await browser.close()
    finally:
        srv.terminate()

COVERS = "--covers" in sys.argv
asyncio.run(main(set(a for a in sys.argv[1:] if not a.startswith("--"))))
