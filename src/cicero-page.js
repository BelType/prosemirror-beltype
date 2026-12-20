/**
 * `CiceroPage`, the fragmentainer: Cicero's `<beltype-page>` implementing the fragmented view's `fill`, one turn of the engine's build loop over a slice of a ProseMirror document.
 *
 * @remarks
 * The page is the engine's own element, made with `document.createElement('beltype-page')` so whichever copy of the engine registered the element first is the one that answers (a second class would make `new` an illegal constructor, and an `instanceof` against either class lies across the two). It is given its geometry from the geometry table (`applyConditions`), dressed with its page context (`dress`), and takes its content through `setContent`, the door *the engine knows no view* opened for a host that is not the root.
 *
 * `fill(doc, from, render)` is the driver's page cycle (`driver.js`, `paginateOnce`), with the engine's functions called and the gaps filled the ProseMirror way:
 * 1. Conditions. The page's name is the effective page name at its first in-flow box at or after `from` (`inFlowStart`: a running element, a fixed box or a whitespace leaf at `from` is passed over, since the driver's intake took them out before its cursor ever stood there), read off the trial's law copy (below) as the driver's `nameAt` reads it off the source; its geometry is the table's for that name, its side (`parityAt`), `:first` for the first page and `:blank` for a blank one.
 * 2. Trial. The slice from `from` is rendered twice: once into the engine's measure context (`createMeasureContext` at the page's content width, which neutralizes the native break properties and transforms inside it), and once into a hidden holder outside it, the LAW COPY. The two are the same tree, paired element by element, and the copy answers `sourceOf`: the Stonehand reads `break-*`, `orphans`, `widows` and the monolith grounds from the source because the measure context neutralizes them on what it lays out, so a slice cannot be its own source in the measure context. The trial is bounded as `OverflowBox` bounds its own (`firstSpan`), at a block boundary and never inside a box the driver's bound never cuts inside (`boundAt`, `sealedEnd`, the Cast-off's `neverCutInside`), and doubled until it reaches below the page's edge (`reachesBelowTheEdge`, the Cast-off's check) or the document's end. A fixed box or a running element (`isFixedBox`) is put away (`away`) on both copies and on the page, at any depth, which is the engine's zero footprint for both; the page that begins with one holds its positions, invisible. Its copy in a margin box is the chrome's (below). What the page begins with besides its slice, a shell or a row's pieces (below), is built on both copies before they are measured, as the driver's feed is built with them. The header group of a table the page resumes is seated on both as a copy (`seatHeaders`, *the header repeats*), and put away again where it does not lay out as a header group or stands taller than a quarter of the page area (`decline`), Blink's guard as the driver applies it.
 * 3. The grab. The engine's `forcingIndexOf` is built over the law copy's top-level blocks with readers this package supplies, and asked for the first forcing event strictly after the page's start, its first in-flow box, so an event there (a named page, a `break-before`) names the page or sets its side and does not end it; where it finds one in the trial, the trial is rendered again up to the event, as the driver cuts its feed there.
 * 4. Judgement. The fonts and the trial's images are awaited (`awaitFonts`, `awaitCloneImages`), each raced against `WAIT_MS` (4 s): a wait that runs out leaves the page measured with what it has, its account `provisional` and the page drawn again when the truth arrives (`provisional`), the report taken (`takeReport`), the lead read (`report.contentTop` and the spent extent above a resumed box, `spentLead`), and the page's in-flow bottom compared with its content height as the driver compares it. A page that fits ends at the forced event or at the document's end; one that does not has the Stonehand rank the candidates (`adjudicate`).
 * 5. The verdict as the page's end (`cutOf`). A Class A boundary before a box is that box's position entered down its first-child chain (`enter`), the fragmented view's convention for a cut; a Class B cut between lines is the position of the first character the line after the cut shows, a word and, where the line begins inside it, a character (`placeAt`, `wordPoint`), so the breaking space before it stays on this page; a start-edge Class C resumes before the child after the gap. The three verdicts that continue a box in a form one position cannot say are built as the engine builds them (`shells.js` says what each side shows): the page edge's cut through a box (`E`) ends the page at the box's own position and the page after paints it, an end-gap Class C ends it after the box and the page after shows it as a blank shell, and a cut through a row ends it at the last item's place and gives every other item a piece of its own. Each is said to the page after in the hint (`next`: `at`, the position it was left for, `shell` and `row.items`).
 * 6. The page. The slice from `from` to the cut's own end (`openedAt(doc, to)`, or past `to` to the end of a box the page shows whole) is rendered into the page (`setContent`), the row pieces seated, the shells made, the tables and grids the page divides pinned to the tracks the trial laid them out at (`pinTracks`), the flow given the lead, the extent the verdict used and the extension a divided box takes (`setFlow`, `extensionPx`), and the answer is `{ to, next }` (`hintAfter`).
 * 7. The chrome, as the root draws it (`drawChrome`, `root.js`' `#chrome`): the page's state read off the chain's one rendering of the whole state (`Originals`, `originals.js`) over the page's interval in the engine's word positions, its counters at its first word, its strings and running elements in their four readings; the margin boxes' `content` transliterated and dressed, `setCounters` with `page N` and, once a chain has completed, `pages T`, `setStrings`, each running element a copy of the originals' slotted into its box, and the bands measured. The trial is measured wearing what the page publishes (`publish`), and a page whose strings a flow site reads is cut again when its interval reads them otherwise (`fill`).
 *
 * The page never throws (*the build cannot fail*, C2), and a fill that throws all the same shows the node at its start unmeasured and answers past it (`failSafe`). A verdict that maps to no position (a cut inside a leaf, which a schema's atom has none of) or to the page's own start with nothing entered or shrunk (`advances`) is an uncuttable run at the page's start. A block atom there taller than the page area is sliced at the page's edge as a painted shell, as the engine slices a monolith (`paintedAtom`; @see a-tall-atom-is-a-painted-shell). Anything else there is taken whole (`wholeAfter`), rendered as it is, its overflow clipped by the page as the engine's own page clips it, and the console says so once, with the page and the node's type.
 *
 * Where this departs from the driver's loop, each is a finding recorded in docs/results.md: the Cast-off's word estimate is the view's span; a parallel flow carried across a cut (a float, an absolutely positioned box) has no place in a position; a nested row cut inside a row item is taken whole; and the root's parity demand on the first page is not read. The page settles no reads of its own: the engine's reads loop runs around the whole chain (`Chain`, `chain.js`), which delivers `target-counter()` and `target-text()`, checks the flow sites that read a page fact against the chain's own facts, and redraws or dirties a page an edit left unfilled; the page tells it when a fill begins and ends, and takes at every fill the hint the view hands it, the one the page before it left last.
 *
 * The page resets the text mechanics the fragmented view's editing host sets (`white-space: break-spaces`, `overflow-wrap`, the ligatures and, from the editing host's own UA style, `line-break`) to what the document's body computes, because the trial in the measure context inherits from the body and the page's content inherits from the host. Measured 2026-10-24 with the reset left out: the cuts were the same, since the trial decides them, but the specimen's third page set its text on more lines than the trial had and its clip hid 21 of its 113 words, and the flow fixture differed from its first page.
 *
 * The page knows nothing of a leaf's node view. The view's renderer writes such a leaf as a stand-in, a plain wrapper around what `toDOM` draws, in the trial, the law copy and the shown slice alike, and after the fill the view moves the host's element into the shown wrapper (fragview's `faces.js`). A presenter that matches the drawing presents it inside the wrapper in the measuring copies; on screen the host's element takes its place. The wrapper is a mapped element like any other, and the walks read it so: measured 2026-11-07, a block or inline wrapper cuts a document where no wrapper cuts it.
 *
 * A block's node view, one with no content hole, is the same to the page: the renderer wraps the block's whole `toDOM` drawing in a `div[data-fragview-face]`, its inside mapped as it is without the wrapper, and the page cuts it as any other mapped element, the table's pieces pinned to their tracks as a bare table's are (`pinTracks`, by the position of the node whose own element the table is). The view places the host's element only where the block stands whole in one page; the page never learns of faces. Measured 2026-11-08 in `test/block-faces.test.js`: with a faced table the chain is the one the same document has with no node view, divided, moved whole by `break-inside: avoid`, or whole on one page.
 *
 * The page presents what it renders (*a copy may be presented*, the engine's `presenters.js`): the renderer writes the author's element, where the engine's `copyOf` makes every copy of a source a presenter matches the presenter's element instead, so before a trial is measured every such element of the trial and of the law copy is replaced by what the presenter makes from the law copy's element, which is connected and so has the computed style the presenter reads, and the shown page's after it is given (`presentTree`). The presented element stands for its node in the slice's positions, the walk does not descend into it, and the trial's is paired with the law's and registered against it (`noteSource`), as the law is the trial's source. The intake the presenter needs, a facsimile's page sizes, is the factory's (`intake`, `takeFacsimile` in `containers.js`), awaited before the presenting. Measured 2026-10-25 on the facsimile fixture and the studio's demo: unpresented, an `<object type="application/pdf">` stood 150 px tall in the studio, Chromium's default, and 0 in BelType's page, whose head hides one outside a root.
 *
 * The law copy is measured too (2026-10-24): with the trial read as its own source, the flow fixture's fourth page cut between the lines of its `break-inside: avoid` box, which the CLI moves whole, and every page after it differed (22 pages against the CLI's 26).
 *
 * @packageDocumentation
 */

import { openedAt, pointAt, posAt, settleAdjoin } from 'prosemirror-fragview';
import { addWord, AWAY, ADJOIN, ARTIFACT, END, FRAGMENT, SPLIT, hasWord, removeWord } from '@beltype/cicero/fragmentation';
import { createMeasureContext, awaitFonts, awaitCloneImages } from '@beltype/cicero/fragmentation';
import { takeReport } from '@beltype/cicero/fragmentation';
import { adjudicate, firstBelowTheEdge, reachesBelowTheEdge, isOutOfFlow, neverCutInside, processionBottoms, fitsPage } from '@beltype/cicero/fragmentation';
import { liftRepeatedHeader } from '@beltype/cicero/internal/fragments';
import { depthOfCut, forcingIndexOf, gapAbove, pageNameDownFrom, usedPageName } from '@beltype/cicero/fragmentation';
import { effectivePageName, transliterateContent } from '@beltype/cicero/fragmentation';
import { encodeStringProp, STRING_KEYWORDS } from '@beltype/cicero/fragmentation';
import { cssString } from '@beltype/cicero/fragmentation';
import { pathOf, normalizePath, extensionPx, divides, inFlowChildren } from '@beltype/cicero/fragmentation';
import { joinedWords, mayRepeat } from '@beltype/cicero/fragmentation';
import { copyOf, isFixedBox, noteSource } from '@beltype/cicero/fragmentation';
import { presentation } from '@beltype/cicero/fragmentation';
import '@beltype/cicero/page';
import { firstSpan, conditionOf, hintAfter, hintAfterBlank, enter, verdictPosition, wholeAfter, advances, inFlowStart, carriedHint, startFrom, endsNowhere } from './turn.js';
import { Positions, nodeDom, nodeStart, continueAsShell, endAsShell, endFirstFragment, wrapResumed, renderAfter, seatPieces, seatHeaders, seatFooters, declineHeader, tallGroups, openAt, shellsOf, endsOf, pinTracks } from './shells.js';
import { stateOfPage, runningPlaced, sameElements } from './originals.js';

/** @import { Node as PMNode } from 'prosemirror-model' */
/** @import { FillResult, RenderedSlice, SliceRenderer, ContainerHint } from 'prosemirror-fragview/src/fragmentainer.js' */
/** @import { Shell, Piece, Head } from './shells.js' */
/** @import { Originals, OriginalsState } from './originals.js' */

/**
 * What a page shows outside its range, as the fill's `shows`: from the lowest place of the row items it resumes, where that is below `from`, to the end its own slice was rendered to, where that is past `to`. Undefined where it shows its range alone.
 * @param {number} from
 * @param {number | null} to
 * @param {Start} start
 * @param {Cut | null} cut
 * @returns {{ from: number, to: number | null } | undefined}
 */
function showsOf(from, to, start, cut) {
  const low = Math.min(from, ...(start.pieces ?? []).filter((p) => !p.empty).map((p) => p.from ?? p.pos));
  const high = to == null ? null : Math.max(to, cut?.end ?? to);
  return low < from || (to != null && /** @type {number} */ (high) > to) ? { from: low, to: high } : undefined;
}

/**
 * Whether a DOM point the position map gave for `pos` stands between two mapped nodes neither of which holds `pos`: a position the page does not render, which `pointAt` answers with the nearest point.
 * @param {{ node: Node, offset: number }} point
 * @param {number} pos
 * @param {{ get(node: Node): any }} positions
 */
function inGap({ node, offset }, pos, positions) {
  if (node.nodeType === 3) return false;
  const kids = node.childNodes;
  let before = null, after = null;
  for (let i = offset - 1; i >= 0 && !before; i--) before = positions.get(kids[i]) ?? null;
  for (let i = offset; i < kids.length && !after; i++) after = positions.get(kids[i]) ?? null;
  if (before && before.end >= pos) return false;
  if (after && after.start <= pos) return false;
  if (!before && !after) return false;
  return true;
}

/** The device pixel ratios already said on each document's console. @type {WeakMap<Document, Set<number>>} */
const WARNED_RATIOS = new WeakMap();

/** The comparison tolerance the driver and the Stonehand share, far below a line. */
const EPS = 0.25;

/** The inherited properties the fragmented view's root sets for editing, which the page takes back from the document's body. */
const TEXT_MECHANICS = ['whiteSpace', 'overflowWrap', 'fontVariantLigatures', 'fontFeatureSettings', 'lineBreak'];

/**
 * The geometry table's page, as `readGeometryTable(doc).pageFor` answers it.
 * @typedef {{ pageW: number, pageH: number, margins: { top: number, right: number, bottom: number, left: number }, contentW: number, contentH: number, pageStyle?: object | null }} Geometry
 */

/**
 * One rendering of the slice, with the law copy paired to it.
 * @typedef {object} Trial
 * @property {RenderedSlice} trial What the measure context lays out.
 * @property {RenderedSlice} law The same slice, outside the measure context, whose computed style is the author's law.
 * @property {Map<Element, Element>} lawOf Trial element to law element.
 * @property {Element} lawRoot The holder the law copy stands in.
 * @property {Element[]} blocks The law copy's top-level blocks, fixed boxes left out, as the driver's `topLevelBlocks`.
 * @property {Element | null} container The measure context's container once the trial is laid out in it.
 * @property {Map<Element, number>} shelled The trial's blank shells, each the shallow sibling it was made of, by the position of its node: an element the renderer wrote no span for.
 * @property {{ el: Element, law: Element, pos: number, lift?: string }[]} heads The header groups the trial repeats (`seatHeaders`), each copy with the law copy's and the inline style the engine's lift wrote on it.
 */

/**
 * What a page begins with besides its slice, as the fill before it left it in its hint: the box it continues as a shell, and the pieces of a row it resumes.
 * @typedef {{ shell?: Shell, pieces?: Piece[] }} Start
 */

/**
 * A verdict as the page's end (`cutOf`): `to`, where the next page begins; `end`, where the page's own slice is rendered to, past `to` for a box continued as a shell; `shell`, the box the page shows whole and cut at its end; `pieces`, this page's row items; `next`, what the page after begins with.
 * @typedef {{ to: number | null, end?: number, shell?: Shell, pieces?: Piece[], next?: Start }} Cut
 */

/** The hidden holder a fill's law copy stands in: in the document, so its elements have a computed style, and outside the measure context, so the neutralizing sheet does not reach them. Each fill has its own (`fill`), since two fills of one document can be in flight at once and a holder they shared would be emptied and refilled under the one suspended at its measurement (docs/found.md, "A fill overtaken by a second transaction in the same task throws in the grab"). The shown page's slice is presented in another of the same kind (`show`). */
function lawHolder(/** @type {Document} */ doc, id = '__prosemirror-beltype-law') {
  let holder = doc.getElementById(id);
  if (!holder) {
    holder = doc.createElement('div');
    holder.id = id;
    holder.style.display = 'none';
    doc.body.appendChild(holder);
  }
  return holder;
}

/** The fills that have begun, for each one's holder's id. */
let fills = 0;

/**
 * How long a fill waits for the fonts, and for its trial's images, before it measures with what it has, in milliseconds.
 *
 * @remarks
 * Egildo's ruling of 2026-11-08: four seconds is long enough for a slow image on a real network, and short enough that an author is not left with a stalled editor. A page whose wait ran out is accounted `provisional` and drawn again when the truth arrives. A test sets it shorter through `CiceroPage.waitMs`; `Infinity` waits as the engine does, with no race.
 */
export const WAIT_MS = 4000;

/**
 * Whether `promise` settled within `ms`; true at once where `ms` is not finite, after the promise settles.
 * @param {Promise<unknown>} promise
 * @param {number} ms
 * @returns {Promise<boolean>}
 */
function within(promise, ms) {
  const settled = promise.then(() => true, () => true);
  if (!Number.isFinite(ms)) return settled;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  return Promise.race([settled, new Promise((resolve) => { timer = setTimeout(() => resolve(false), ms); })]).finally(() => clearTimeout(timer));
}

export class CiceroPage {
  /** The wait every page's fill races its fonts and images against ({@link WAIT_MS}). */
  static waitMs = WAIT_MS;

  /**
   * @param {object} a
   * @param {{ pageFor: (cond: { name?: string, first?: boolean, parity?: string, blank?: boolean }) => Geometry }} a.table The geometry table, `readGeometryTable(document)`.
   * @param {number} a.index The page's index in the chain, from 0.
   * @param {(ContainerHint & { forced?: boolean }) | undefined} [a.hint] What the fill before this page left for it.
   * @param {Document} [a.document]
   * @param {() => Promise<void>} [a.intake] What the presenters need before a trial is presented, the factory's (`takeFacsimile`); nothing by default.
   * @param {(host: Element) => void} [a.mounted] Told the view's element at every fill that finds the page placed in it, the factory's (`warnScopedRules` once); nothing by default.
   * @param {Originals | null} [a.originals] The chain's rendering of the whole state, the factory's (`originals.js`), which the page's chrome is read from; without it the page draws no chrome, as in phase 1.
   * @param {import('./chain.js').Chain | null} [a.chain] The factory's chain object, told when a fill begins and ends (`chain.js`); none in a test.
   * @param {number | null} [a.key] The key of the chain entry the page was made for.
   */
  constructor({ table, index, hint, document = globalThis.document, intake = async () => {}, mounted = () => {}, originals = null, chain = null, key = null }) {
    this.table = table;
    this.originals = originals;
    this.chain = chain;
    this.key = key;
    this.intake = intake;
    this.mounted = mounted;
    this.index = index;
    this.hint = hint ?? {};
    this.doc = document;
    this.blank = !!this.hint.blank;
    /** @type {HTMLElement & Record<string, any>} */
    this.dom = /** @type {any} */ (document.createElement('beltype-page'));
    const body = /** @type {Window} */ (document.defaultView).getComputedStyle(document.body);
    for (const prop of TEXT_MECHANICS) /** @type {any} */ (this.dom.style)[prop] = /** @type {any} */ (body)[prop];
    /** @type {Geometry & { name: string }} */
    this.conditions = this.conditionsFor(this.hint.name ?? '');
    /** @type {EventTarget} */
    this.moved = new EventTarget();
    /** What the page shows, as rendered. @type {RenderedSlice | null} */
    this.rendered = null;
    /** The position the page's content stops at, as the last fill answered it. @type {number | null} */
    this.to = null;
    /** The positions the last cut fill held, the seed of the next trial's span. */
    this.span = 0;
    /**
     * The border-box heights of the nodes the last fill gave the page, against which `moved` is judged; cleared at every fill, so it holds only what the page shows.
     *
     * @remarks
     * The border box, read off the observer's `borderBoxSize`, since padding and borders are what the cut was decided against: null from the fill until the observer's first report, which `observe()` makes at once and which is then the baseline. The observer's `contentRect` is a content box: measured 2026-10-25, the quiet press's `section.titlepage`, with a 151.18 px `padding-top`, recorded 522.81 against a content box of 371.64 on every observation, so every fill ended in `moved` and the view refilled the title page once a frame (docs/results.md, "Late truth, like with like"). It was recorded off `getBoundingClientRect()` until 2026-11-07, which reads after a zoom's transform, so a scaled page refilled once a frame too (docs/results.md, "A zoom built on a transform").
     * @type {Map<Element, number | null>}
     */
    this.heights = new Map();
    /** The last fill's own account, for a reader that compares it with the engine's. @type {Record<string, any> | null} */
    this.account = null;
    /** The waits that ran out in the current fill (`measure`), `fonts` and `images`. @type {Set<'fonts' | 'images'>} */
    this.late = new Set();
    /** The header groups the page repeats, as its last fill seated them (`seatHeaders`): a clean page whose group an edit replaced is dirtied (`headsMoved`). @type {Head[]} */
    this.heads = [];
    /** The header groups the current cut does not repeat, by position (`trial`, `measure`). @type {Set<number>} */
    this.declined = new Set();
    /** What the page's chrome is drawn from, as the last fill read it off the originals: its counters, strings and running elements, the running elements' list, and the word interval. @type {{ counters: Record<string, number[]>, strings: Record<string, any>, running: Record<string, any>, boxes: { el: Element }[], start: number, end: number | null, block?: number | null, depth?: number } | null} */
    this.chrome = null;
    /** The depth of the page's start in the counter log's terms, as the last cut read it off its trial (the engine's `depthOfCut`); a blank page, which renders no trial, takes it from the hint the page before left. @type {number | undefined} */
    this.depth = undefined;
    /** What the chrome was last drawn with, so a redraw that would change nothing does nothing. */
    this.chromeKey = '';
    /** The running elements the chrome last placed (`runningPlaced`). @type {(Element | null)[]} */
    this.chromePlaced = [];
    /** The margin boxes the chrome last drew, so a page whose name changed clears the ones it no longer has. @type {string[]} */
    this.boxesDrawn = [];
    /** The light children the chrome added (a running element's slot), which are not the page's content. @type {Set<Element>} */
    this.chromeNodes = new Set();
    /** What the trial's measure container wears (`createMeasureContext`'s `measure(nodes, publish)`): the page's number and the strings it publishes. @type {{ counterReset: string, props: Record<string, string> } | null} */
    this.publish = null;
    originals?.pages.add(this);
    this.observer = new ResizeObserver((entries) => {
      if (!this.rendered) return;
      // Only a node the page still shows, judged by its border box against the first one the observer reported after the fill (`observe()` reports at once), in the observer's own units, which no transform scales: a height read off the page would be after a zoom's transform, and a whole page refilled at every frame.
      const changed = (/** @type {ResizeObserverEntry} */ e) => {
        if (!this.heights.has(e.target) || !e.target.isConnected) return false;
        const now = e.borderBoxSize?.[0]?.blockSize ?? e.target.getBoundingClientRect().height / this.scale();
        const recorded = this.heights.get(e.target);
        if (recorded == null) { this.heights.set(e.target, now); return false; }
        return Math.abs(now - recorded) > EPS;
      };
      if (entries.some(changed)) {
        requestAnimationFrame(() => { if (this.rendered) this.moved.dispatchEvent(new Event('moved')); });
      }
    });
  }

  /**
   * The page's conditions for a page name, applied: the geometry the table gives the name, the side and `:first` and `:blank`, written on the element as literals and dressed with the page context.
   * @param {string} name
   */
  conditionsFor(name) {
    const geometry = this.table.pageFor(conditionOf(this.index, name, this.blank));
    this.dom.applyConditions(geometry);
    this.dom.dress(geometry.pageStyle ?? null);
    // The dress above has no margin boxes, so the chrome is drawn again whatever it was drawn with (measured 2026-10-25: a refill left the showcase's page 25 with every cell's content `none`).
    this.chromeKey = '';
    return { ...geometry, name };
  }

  /**
   * Render the slice of `doc` from `from` under the page's conditions, decide where the page ends, draw its chrome, and answer.
   *
   * @remarks
   * The cut is `cutOnce`'s, unchanged but for what the trial's measure container wears: the page's number and the named strings it publishes (`publish`), so a flow site that reads one (`string()` the host rewrote into a `var()`, `counter(page)`) is measured with its value standing, as the driver measures it under the facts the run before decided. The strings are a reading of the page's interval, which the cut decides, so the first trial wears the entry values (the strings in effect at the page's first word), or the last fill's where the page filled before; where the cut's own interval reads otherwise and a flow site stands on the page, the page is cut once more under the truth, twice at most, and the cut that stands is the last (the driver's three runs, said of one page). A document with no such site is cut once, as before.
   *
   * Then the chrome, as the root draws it (`drawChrome`), from the page's state read off the originals over its interval; the chain's total moves (`Originals.settle`) before the page draws.
   * @param {PMNode} doc
   * @param {number} from
   * @param {SliceRenderer} render
   * @param {(ContainerHint & { forced?: boolean }) | undefined} [hint] The hint the page before left at its last fill, which the view hands every fill; `undefined` keeps the page's own.
   * @returns {Promise<FillResult>}
   */
  async fill(doc, from, render, hint) {
    if (this.dom.parentElement) this.mounted(this.dom.parentElement);
    this.chain?.began(this);
    // The fill's own law holder, taken out of the document when the fill ends, normally or not; every trial of the fill writes it, one after another.
    const holder = lawHolder(this.doc, `__prosemirror-beltype-law-${++fills}`);
    try {
      this.late = new Set();
      const answer = await this.cutAndDraw(doc, from, render, holder, hint);
      if (this.late.size) this.provisional();
      this.chain?.filled(this, doc, answer);
      return answer;
    } catch (error) {
      // In a `finally`, so the chain hears of the failure even where the safety net throws too, and `settled()` still answers.
      try {
        return this.failSafe(doc, from, render, error);
      } finally {
        this.chain?.failed(this, doc, error);
      }
    } finally {
      holder.remove();
    }
  }

  /**
   * A fill that threw: the page shows the node at its start whole and unclipped, unmeasured, or nothing where the node itself cannot be rendered, and answers past it, so one page cannot blank every page after it. The account says `failed`, for a host that must not print the page, and the chain stands incomplete (`Chain.failed`).
   * @param {PMNode} doc
   * @param {number} from
   * @param {SliceRenderer} render
   * @param {any} error
   * @returns {FillResult}
   */
  failSafe(doc, from, render, error) {
    console.error(`prosemirror-beltype: page ${this.index + 1}'s fill threw; the node at ${from} is shown unmeasured and the chain goes on.`, error);
    const { to } = wholeAfter(doc, from);
    this.to = to;
    this.pieced = false;
    this.heads = [];
    this.observer.disconnect();
    this.heights.clear();
    let rendered = null;
    try {
      rendered = render(doc, from, to == null ? null : openedAt(doc, to));
    } catch (thrown) {
      // The rendering is what threw (a node's `toDOM`): the page is shown empty and still answers past the node.
      console.error(`prosemirror-beltype: page ${this.index + 1}'s node at ${from} cannot be rendered; the page is shown empty.`, thrown);
      this.dom.setContent();
    }
    if (rendered) try {
      this.show(rendered);
    } catch {
      // Presenting is what threw (a facsimile with no alt): the rendering goes in as it stands.
      this.dom.setContent(...lawHolder(this.doc, '__prosemirror-beltype-staging').childNodes);
    }
    this.dom.setFlow({});
    return this.failedAt(from, to, error);
  }

  /**
   * A fill that rejected, its safety net included (`failSafe` threw): the page is shown empty and answers past the node at `from`, as `failSafe` answers, so the chain goes on. The chain already holds the failure, from `fill`'s `finally`. The view asks it through `handleFillRejected`.
   * @param {PMNode} doc
   * @param {number} from
   * @param {any} error
   * @returns {FillResult}
   */
  rejected(doc, from, error) {
    console.error(`prosemirror-beltype: page ${this.index + 1}'s fill and its safety net threw; the page is shown empty and the chain goes on.`, error);
    const { to } = wholeAfter(doc, from);
    this.to = to;
    try {
      this.dom.setContent();
      this.dom.setFlow({});
    } catch {
      // The page's own DOM is what threw: it stands as it is, and the answer still goes on.
    }
    return this.failedAt(from, to, error);
  }

  /**
   * The answer and the account of a page that failed: past the node at `from`, with `kind` set to `failed`.
   * @param {number} from
   * @param {number | null} to
   * @param {any} error
   * @returns {FillResult}
   */
  failedAt(from, to, error) {
    const next = to == null ? undefined : { name: '' };
    this.account = { from, to, name: this.conditions.name, forced: false, cls: null, kind: 'failed', error: String(error?.message ?? error), next };
    return next ? { to, next } : { to };
  }

  /**
   * `fill`'s work, which the chain object is told the beginning and the end of.
   * @param {PMNode} doc
   * @param {number} from
   * @param {SliceRenderer} render
   * @param {Element} holder The fill's law holder.
   * @param {(ContainerHint & { forced?: boolean }) | undefined} [hint] The hint `fill` was handed.
   * @returns {Promise<FillResult>}
   */
  async cutAndDraw(doc, from, render, holder, hint) {
    // The hint the page before left at its last fill, handed to every fill: a page refilled in a ripple is otherwise cut under the hint it was built with (docs/found.md, "A refilled page keeps the hint it was built with").
    if (hint !== undefined && JSON.stringify(hint) !== JSON.stringify(this.hint)) {
      this.hint = hint;
      this.blank = !!hint.blank;
      this.conditions = this.conditionsFor(hint.name ?? '');
    }
    const o = this.originals;
    if (!o) return this.cutOnce(doc, from, render, holder);
    const t0 = performance.now();
    const state = o.of(doc, render);
    const start = o.wordAt(state, from);
    const guess = this.chrome && this.chrome.start === start ? this.chrome.end : start;
    let facts = stateOfPage(state, start, guess);
    let answer;
    let end;
    /** @type {{ pos: number, block: number } | null} */
    let at = null;
    let recuts = -1;
    const t1 = performance.now();
    for (;;) {
      recuts++;
      this.publish = this.publishOf(facts.strings);
      answer = await this.cutOnce(doc, from, withHasWords(render, o, state), holder);
      at = answer.to == null ? null : o.addressAt(state, answer.to);
      end = at?.pos ?? null;
      const truth = stateOfPage(state, start, this.blank ? start : end, this.depth);
      const moved = JSON.stringify(truth.strings) !== JSON.stringify(facts.strings);
      facts = truth;
      if (this.blank || !moved || recuts >= 2 || !o.sitesIn(state, from, answer.to)) break;
    }
    this.chrome = { ...facts, boxes: state.boxes, start, end: this.blank ? start : end, block: at?.block ?? null, depth: this.depth };
    const t2 = performance.now();
    o.settle(this, answer.to);
    const t3 = performance.now();
    this.drawChrome();
    const t4 = performance.now();
    if (this.account) Object.assign(this.account, { start, end: this.chrome.end, recuts, counters: facts.counters, strings: facts.strings, running: facts.running, ms: { state: t1 - t0, cut: t2 - t1, settle: t3 - t2, chrome: t4 - t3 } });
    return answer;
  }

  /**
   * What the page publishes on its host, as the measure container wears it (`reads.js`' `pageFactsOf`, for one page): `page N`, `pages T` with the total the pages show (`Originals.shown`), and each named string's four properties.
   * @param {Record<string, Record<string, string>>} strings
   */
  publishOf(strings) {
    /** @type {Record<string, string>} */
    const props = {};
    for (const [name, values] of Object.entries(strings)) for (const which of STRING_KEYWORDS) props[encodeStringProp(name, which)] = cssString(values?.[which] ?? '');
    const total = this.originals?.shown;
    return { counterReset: `page ${this.index + 1}${total != null ? ` pages ${total}` : ''}`, props };
  }

  /**
   * The page's chrome, drawn as the root draws it (`root.js`, `#chrome`): the page context and each margin box's `content` transliterated (`transliterateContent`, `counter(pages)` blank until the chain's total is known) dressed into the page's shadow, the page's counters (`page N`, `pages T`, the document's counters at its first word) and its named strings published on its host, each running element a page's box places cloned from the originals into the box, and the bands measured. Called at the end of every fill and again, with no refill, when the total the pages show moves and a margin box reads it (`totalMoved`). The total is the last one known (`Originals.shown`), so a page filled while the chain is being cut longer shows the old total until the new one is known.
   *
   * @remarks
   * A running element's clone is the page's own light child, slotted into its margin box directly (`runningPart`): `setMarginBox` takes the node itself as a part, which is the form for a page outside the root, since the root's chain forwards through a slot that is a light child of a page inside the root's shadow tree, and a `<slot>` outside one does not draw what it holds (measured 2026-10-25 on the running fixture: the clone, the slot's child, laid out no box). The cell's slot is assigned the clone.
   */
  drawChrome() {
    const c = this.chrome;
    if (!c) return;
    const total = this.originals?.shown ?? null;
    const boxes = /** @type {Record<string, string>} */ (/** @type {any} */ (this.conditions).marginBoxes ?? {});
    const plan = Object.entries(boxes).map(([box, value]) => /** @type {[string, ReturnType<typeof transliterateContent>]} */ ([box, transliterateContent(value, { pagesKnown: total != null })]));
    const key = JSON.stringify([this.conditions.name, this.blank, plan, this.index, total, c.counters, c.strings, c.running]);
    // The running elements it places: an edit inside one keeps its index in the list and replaces its element (`runningPlaced`, `sameElements`).
    const placed = runningPlaced(c.running, c.boxes);
    if (key === this.chromeKey && sameElements(placed, this.chromePlaced)) return;
    this.chromeKey = key;
    this.chromePlaced = placed;
    this.dom.dress(this.conditions.pageStyle ?? null, Object.fromEntries(plan.map(([box, t]) => [box, t && { before: t.before, after: t.after }])));
    this.dom.setCounters(c.counters, { page: this.index + 1, pages: total });
    this.dom.setStrings(c.strings);
    for (const node of this.chromeNodes) node.remove();
    this.chromeNodes.clear();
    for (const box of this.boxesDrawn) if (!(box in boxes)) this.dom.setMarginBox(box, null);
    for (const [box, t] of plan) this.dom.setMarginBox(box, t ? t.parts.map((part) => (typeof part === 'string' ? part : this.runningPart(c.running?.[part.element]?.[part.which], c.boxes))) : null);
    this.boxesDrawn = Object.keys(boxes);
    this.dom.layoutBands();
  }

  /**
   * The total the pages show moved (`Originals.settle`): a page whose margin boxes read `counter(pages)` draws its chrome again, and any other only publishes the total on its host, for a flow site that reads it, its margins left as they are.
   */
  totalMoved() {
    const c = this.chrome;
    if (!c) return;
    const boxes = /** @type {Record<string, string>} */ (/** @type {any} */ (this.conditions).marginBoxes ?? {});
    // The test `transliterateContent` blanks a term by.
    if (Object.values(boxes).some((value) => /\bcounters?\(\s*pages\s*[,)]/i.test(value ?? ''))) return this.drawChrome();
    this.dom.setCounters(c.counters, { page: this.index + 1, pages: this.originals?.shown ?? null });
  }

  /**
   * GCPM §1.2's `element()` on this page: a copy of the running element at `at` in the originals' list, marked a fragment and an artifact and hidden from assistive technology as the root marks its own (`#runningPart`), and the part `setMarginBox` takes (`drawChrome` says why).
   * @param {number | null | undefined} at
   * @param {{ el: Element }[]} boxes
   */
  runningPart(at, boxes) {
    const source = at == null ? null : boxes[at]?.el;
    if (!source) return '';
    const clone = copyOf(source);
    addWord(clone, FRAGMENT);
    addWord(clone, ARTIFACT);
    clone.setAttribute('aria-hidden', 'true');
    // It stands in the view's editing host as a light child of the page, and it is no text of the document: no caret, no selection, no spellcheck in it (*an artifact is never read*).
    clone.setAttribute('contenteditable', 'false');
    clone.setAttribute('spellcheck', 'false');
    clone.setAttribute('inert', '');
    this.chromeNodes.add(clone);
    return clone;
  }

  /**
   * One turn of the driver's page cycle: render the slice of `doc` from `from` under the page's conditions, decide where the page ends, and answer it.
   * @param {PMNode} doc
   * @param {number} from
   * @param {SliceRenderer} render
   * @param {Element} holder The fill's law holder, which every trial of this cut writes.
   * @returns {Promise<FillResult>}
   */
  async cutOnce(doc, from, render, holder) {
    this.to = null;
    this.depth = undefined;
    this.pieced = false;
    this.heads = [];
    // The header groups judged not to repeat on the page their table began on, as the hint carries them, relative to the page's start.
    this.declined = new Set((this.hint.declined ?? []).map((/** @type {number} */ p) => p + from));
    this.observer.disconnect();
    this.heights.clear();
    if (this.blank) {
      // A page nothing flows onto (§3.1's second break): the cursor does not move, and the demand is spent.
      this.depth = this.hint.depth;
      this.show(render(doc, from, from));
      this.account = { from, to: from, name: this.conditions.name, kind: 'blank', cls: null, next: hintAfterBlank(this.hint) };
      return { to: from, next: hintAfterBlank(this.hint) };
    }
    const forced = !!this.hint.forced;
    // What the page begins with besides its slice: a shell, a row's pieces, relative to the cut the page begins at.
    /** @type {Start} */
    const start = startFrom(this.hint, from);
    // §5.2: a page that begins after an unforced break truncates the margin adjoining it; the document's start and a forced break keep it (the driver's `truncateLead`).
    const truncateLead = this.index > 0 && !forced;
    const size = doc.content.size;
    let span = firstSpan(this.span);
    /** @type {Trial} */
    let t;
    let ctx = null;
    let report;
    let pageStart = 0;
    let end;
    // The page's start as the driver's cursor stands: its first in-flow box, past a running element, a fixed box or a whitespace leaf at `from` (`inFlowStart`).
    let first = from;
    /** The last pour that stopped above the edge: its bound before and after `sealedEnd`. @type {{ raw: number, end: number } | null} */
    let short = null;
    for (let pours = 1; ; pours++) {
      end = this.boundAt(doc, from + span);
      // A doubled span whose bound lands between where the last short pour's did and where `sealedEnd` moved it pours that same trial again and stops above the edge again: the bound of a span ending inside a textblock is past it (`boundAt`), and one ending inside the box `sealedEnd` named is moved past that box again, the box's ancestors being the same. It is doubled on without pouring.
      if (short && end != null && end >= short.raw && end <= short.end) { span *= 2; continue; }
      const raw = end;
      t = this.trial(doc, from, end, render, forced, start, holder);
      // The bound never falls inside a box whose layout reads its whole interior (the Cast-off's rule, `neverCutInside`): a monolith, a parallel flow, a table, a flex or grid container.
      const sealed = end == null ? null : this.sealedEnd(t, doc, end);
      if (sealed !== end) t = this.trial(doc, from, (end = sealed), render, forced, start, holder);
      if (!ctx) {
        first = inFlowStart(doc, from, (pos) => { const el = nodeDom(t.lawRoot, t.law.positions, doc, pos); return !!el && isFixedBox(el); });
        // Entry N determines page N+1's conditions (C8): the name is the content's own at the page's start.
        this.conditions = this.conditionsFor(this.nameAt(t, first));
        ctx = createMeasureContext(this.doc, this.conditions.contentW);
      }
      ({ report, pageStart } = await this.measure(ctx, t, truncateLead, doc, from, start));
      if (end == null || reachesBelowTheEdge({ report, sourceOf: this.sourceOf(t), pageStart, contentHeight: this.conditions.contentH })) break;
      short = { raw, end };
      span *= 2;
    }

    // The grab: the first forcing event strictly after the page's start, in the trial; an event at the first in-flow box named the page above, and does not end it.
    const event = this.grab(t, first);
    /** @type {number | null} */
    let eventTo = null;
    let eventName = '';
    if (event) {
      eventTo = enter(doc, /** @type {any} */ (t.law.positions.get(event.el)).start);
      eventName = this.nameAt(t, eventTo);
      // The feed is cut at the event, as the driver's grab cuts it, and measured again.
      end = openedAt(doc, eventTo);
      t = this.trial(doc, from, end, render, forced, start, holder);
      ({ report, pageStart } = await this.measure(ctx, t, truncateLead, doc, from, start));
    }

    const contentH = this.conditions.contentH;
    const sourceOf = this.sourceOf(t);
    const { inFlowBottom } = processionBottoms({ report, pageStart, parallel: (box) => { const law = sourceOf(box.el); return !!law && isOutOfFlow(getComputedStyle(law)); } });
    const fits = fitsPage({ inFlowBottom, pageStart, contentHeight: contentH, eps: EPS });

    // A page that fits ends at the forced event, or at the document's end; the trial loop leaves no bounded trial that fits, as the driver's check leaves none.
    /** @type {number | null} */
    let to = eventTo;
    let nextName = eventName;
    let verdict = null;
    let usedPx = report.flowBottom - pageStart;
    let cost = 0;
    let whole = null;
    /** @type {Cut | null} */
    let cut = null;
    // Whether a header or footer group repeats is judged once, on the page its table begins on, against that page's area (Blink's guard, as the driver's `decideRepeats` applies it), and the verdict rides the hint for as long as the cut stands inside the table.
    const tall = t.container ? tallGroups(t.container, t.trial.positions, doc, from, t.trial.from, contentH / 4) : [];
    const repeats = (/** @type {Element} */ f) => { const at = nodeStart(f, t.trial.positions, doc, t.trial.from) ?? t.trial.positions.get(f)?.start; return f.getClientRects().length > 0 && mayRepeat(f) && at != null && !tall.includes(at) && !this.declined.has(at); };
    // The footer's reservation, as the driver's: a piece that is not its table's last gives up the repeated footer's height, and a separated table's spacing, from the page before the cut.
    let reservePx = 0;
    if (!fits && t.container) {
      const top = t.container.getBoundingClientRect().top;
      const edge = pageStart + contentH;
      for (const f of t.container.querySelectorAll('tfoot')) {
        const table = f.closest('table');
        if (!table || !repeats(f)) continue;
        const r = table.getBoundingClientRect();
        if (r.top - top < edge && r.bottom - top > edge) {
          reservePx = f.getBoundingClientRect().height + (parseFloat(String(getComputedStyle(table).borderSpacing).split(' ').pop() ?? '') || 0);
          break; // ponytail: one table's footer per page, the outermost in document order, as the driver; a nested table's own footer is not reserved
        }
      }
    }
    if (!fits) {
      verdict = adjudicate({ report, sourceOf, pageStart, contentHeight: contentH - reservePx });
      // No verdict: one uncuttable run taller than the page overflows in place (C2), and the page ends where it would have.
      if (verdict) {
        cut = this.cutOf(doc, t, verdict, report, start, from);
        to = cut ? cut.to : null;
        nextName = to == null ? '' : this.nameAt(t, to);
        usedPx = verdict.y - pageStart;
        cost = verdict.cost ?? 0;
        // A verdict that maps to no position (a cut inside a leaf), or to the page's own start with no shell that shrank and no row item that moved, is an uncuttable run at the page's start. A block atom taller than the page area is sliced as a painted shell; anything else overflows in place, as the driver lets it (*the build cannot fail*, C2).
        const painted = !cut || !advances(from, start, cut) ? this.paintedAtom(doc, t, report, start, from, pageStart) : null;
        if (painted) {
          // The account reads it as the engine's own edge cut through a monolith: `E`, at the page's edge.
          cut = painted;
          to = cut.to;
          nextName = to == null ? '' : this.nameAt(t, to);
          usedPx = contentH;
          cost = 0;
          verdict = { ...verdict, kind: 'E', cls: 'LAST_RESORT', y: pageStart + contentH };
        } else if (!cut || !advances(from, start, cut)) {
          whole = wholeAfter(doc, from);
          console.warn(`prosemirror-beltype: page ${this.index + 1} cannot be cut after ${from} (a ${verdict.kind} verdict mapped to ${cut ? cut.to : 'no position'}); the ${whole.node?.type.name ?? 'content'} there is taken whole and overflows the page, clipped`);
          cut = null;
          to = whole.to;
          nextName = to == null ? '' : this.nameAt(t, to);
          const el = whole.node && t.container ? nodeDom(t.container, t.trial.positions, doc, whole.at) : null;
          usedPx = Math.max(contentH, ((el && report.boxOf(el)?.rect.bottom) || report.flowBottom) - pageStart);
          cost = 0;
        }
      }
    }

    if (endsNowhere({ to, end, cut, whole })) {
      whole = wholeAfter(doc, from);
      console.warn(`prosemirror-beltype: page ${this.index + 1} decided no cut on a feed that stops at ${end}, where the driver would throw; the ${whole.node?.type.name ?? 'content'} at ${from} is taken whole`);
      to = whole.to;
      nextName = to == null ? '' : this.nameAt(t, to);
      usedPx = Math.max(contentH, report.flowBottom - pageStart);
      cost = 0;
    }

    const startCut = this.addressAt(t, first);
    // The depth of the page's start in the counter log's terms (the engine's `depthOfCut`, the driver's `conditionsAt`), which closes a counter scope that ended before the page: the two ancestors are the `html` and `body` the originals hand `documentOpsOf`. A page that begins with a shell resumes inside the shell's box, as the driver's `px` cut does. A page that begins with a row's pieces is read at its main place alone.
    const shellAt = start.shell ? nodeDom(t.lawRoot, t.law.positions, doc, start.shell.pos) : null;
    const shellTop = shellAt && t.blocks.find((block) => block.contains(shellAt));
    this.depth = depthOfCut(shellAt && shellTop ? { path: pathOf(shellAt, shellTop, 0), word: null, px: start.shell } : startCut.cut, 2);
    const endCut = to == null ? null : this.addressAt(t, to);
    // A page that ends in a shell takes no extension, nor one that resumes a painted shell (`extensionPx`, *the end gap takes no extension*); a row's divided items reach the foot.
    const shellEnd = !!cut?.shell && !cut.pieces?.length;
    const extPx = endCut && !whole && !shellEnd && start.shell?.paint == null ? extensionPx({ blank: false, start: { b: startCut.b, cut: startCut.cut }, end: { b: endCut.b, cut: endCut.cut }, closes: { contentH } }, { usedPx, cost, reservePx }) : 0;
    // The tracks the trial laid its tables and grids out at, read before the measure context goes, for the pieces of them the page holds.
    /** @type {Map<number, any>} */
    const tracks = new Map();
    for (const box of report.boxes()) {
      const read = report.tracksOf(box);
      const at = read ? this.nodeOf(doc, t, box.el) : null;
      if (at != null) tracks.set(at, read);
    }
    const reach = to == null ? null : this.reachOf(doc, t, report, pageStart, end);
    const flowPx = usedPx + extPx + (extPx > 0 ? cost : 0);
    const parallel = to == null ? 0 : this.parallelBelow(report, t, pageStart + flowPx, to);
    const declined = to == null ? [] : [...this.declined, ...tall].filter((p) => openAt(doc, to, p));
    // The footers the page's own piece shows as a copy: of each table the cut stands inside, the footer group the cut stands before.
    /** @type {number[]} */
    const feet = [];
    if (to != null && t.container) for (const f of t.container.querySelectorAll('tfoot')) {
      const at = nodeStart(f, t.trial.positions, doc, t.trial.from);
      if (at != null && !hasWord(f, ARTIFACT) && repeats(f) && openAt(doc, to, at) && (at >= to || enter(doc, at) === to)) feet.push(at);
    }
    ctx.dispose();

    this.show(this.page(doc, from, render, t, start, cut ?? { to }, tracks, extPx, feet), forced);
    t.lawRoot.replaceChildren();
    this.dom.setFlow({ leadPx: pageStart, usedPx, extPx, costPx: extPx > 0 ? cost : 0, reservePx });
    this.to = to;
    if (to != null) this.span = to - from;
    for (const node of /** @type {Element[]} */ (this.given())) {
      this.heights.set(node, null);
      this.observer.observe(node);
    }
    // A page that begins or ends in a shell or a row is cut there on purpose, so only its parallel flow is asked.
    const shaped = !!(cut?.shell || cut?.pieces?.length || start.shell || start.pieces?.length);
    const clipped = whole ? null : this.clippedBy(parallel, !shaped);
    const byEvent = event && to === eventTo;
    const next = to == null ? undefined : { ...hintAfter({ index: this.index, name: nextName, forced: !!byEvent, parity: byEvent ? event.parity : null }), ...carriedHint(to, cut?.next) };
    // A blank page renders no trial, so the page that owes it says the depth of the place it stands at, which is where this page ends.
    if (next?.blank && endCut) next.depth = depthOfCut(endCut.cut, 2);
    if (next && to != null && declined.length) next.declined = declined.map((p) => p - to);
    this.account = { from, to, name: this.conditions.name, forced, cls: verdict?.cls ?? (byEvent ? 'A' : null), kind: whole ? 'whole' : verdict?.kind ?? (byEvent ? (event.namedSwitch ? 'name' : 'forced') : 'terminal'), y: verdict?.y ?? null, pageStart, usedPx, extPx, ...(reservePx ? { reservePx } : {}), next, ...(clipped ? { clipped } : {}), ...this.ratio() };
    // A row's pieces show positions outside the page's range: the rest of an earlier item, below `from`, on the page that resumes the row, and the rest of the row past `to` on the page that cuts it; a box shown whole past `to` likewise (a painted shell).
    this.pieced = !!(start.pieces?.length || cut?.pieces?.length);
    const shows = showsOf(from, to, start, cut);
    const answer = next ? { to, next, reach } : { to, reach };
    return shows ? { ...answer, shows } : answer;
  }

  /**
   * How far below the cut a parallel flow runs that starts on the page, read while the law copy is standing. The geometry and the position first: only a box that runs below the cut and starts before the page's end has its style read.
   *
   * @remarks
   * A box that starts on the page and stands wholly below the cut is lost whole, and is counted: measured 2026-11-07, a float placed after a paragraph on a page that begins in a shell stood 10 px below its page's cut, its position two before the page's end (`test/clipped.test.js`).
   * @param {any} report
   * @param {Trial} t
   * @param {number} cutY
   * @param {number} to
   */
  parallelBelow(report, t, cutY, to) {
    let below = 0;
    for (const box of report.boxes()) {
      if (box.rect.bottom <= cutY + 1) continue;
      const law = t.lawOf.get(box.el);
      const start = law && t.law.positions.get(law)?.start;
      if (start == null || start >= to || !isOutOfFlow(getComputedStyle(law))) continue;
      below = Math.max(below, box.rect.bottom - cutY);
    }
    return below;
  }

  /**
   * The device pixel ratio the page was cut at, for its account, where it is not 1: print runs at 1, so a cut decided at another ratio is valid for the screen and may not be print's. Said once per document and ratio on the console.
   * @returns {{ dpr?: number }}
   */
  ratio() {
    const dpr = this.doc.defaultView?.devicePixelRatio ?? 1;
    if (dpr === 1) return {};
    const warned = (WARNED_RATIOS.get(this.doc) ?? WARNED_RATIOS.set(this.doc, new Set()).get(this.doc));
    if (!warned?.has(dpr)) {
      warned?.add(dpr);
      console.warn(`prosemirror-beltype: the pages are cut at a device pixel ratio of ${dpr}, and print runs at 1; a page's cut may differ from the printed page's`);
    }
    return { dpr };
  }

  /**
   * How much a transform on the page or an ancestor scales it on screen: its drawn height over its layout height, 1 where it has none.
   *
   * @remarks
   * The layout height is the computed one and never `offsetHeight`, which is rounded to a whole pixel: measured 2026-11-07, a page 170 mm tall (642.52 px) read a scale of 0.9992 with no transform, every recorded height was 0.4 px off on a 500 px node, and the repage fixture refilled its pages 5 to 7 for 72 fills before it was quiet.
   */
  scale() {
    const host = this.dom.getBoundingClientRect();
    const st = getComputedStyle(this.dom);
    const edges = st.boxSizing === 'border-box' ? 0 : ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((sum, k) => sum + (parseFloat(/** @type {any} */ (st)[k]) || 0), 0);
    const layout = (parseFloat(st.height) || 0) + edges;
    return (layout > 0 && host.height / layout) || 1;
  }

  /**
   * What the page's foot cuts off with no later page to show it, in pixels, or null: the shown tree standing taller than the trial it was measured as (a different tree, `docs/found.md`), and a parallel flow that starts on the page and runs below the cut, which this page does not carry. A page that begins or ends in a shell or a row is cut there on purpose, so its flow is not asked and its parallel flow is. Said once per page, kept in the account, and named by the chain's `settled()` (`clipped`), which is the host's door.
   *
   * @remarks
   * The tail of a parallel flow is lost on screen while the CLI carries it to the page after: carrying it (the engine's `adjudicateFlow` and a carried range in the hint) is owed, and this says where it is lost until then.
   * @param {number} parallel What `parallelBelow` read.
   * @param {boolean} [flowToo] Whether the flow is asked too; false on a page that begins or ends in a shell or a row.
   * @returns {{ flow: number, parallel: number } | null}
   */
  clippedBy(parallel, flowToo = true) {
    const range = this.doc.createRange();
    let bottom = -Infinity;
    for (const node of flowToo ? this.given() : []) {
      // An element's own rect lays out what the page's `content-visibility` skips, its shadow flow included, and neither a range's nor the host's does: measured 2026-11-07, with no element read first the flow's rect was all zeros and every page of the faces test said it cut off 280 to 1 326 px. The reading of each node's height at the fill, which `moved` no longer needs, had been doing it.
      /** @type {Element} */ (node).getBoundingClientRect();
      range.selectNode(node);
      const rect = range.getBoundingClientRect();
      if (rect.height > 0) bottom = Math.max(bottom, rect.bottom); // a node put away has no box
    }
    if (bottom === -Infinity && parallel <= 1) return null;
    const scale = this.scale();
    const foot = /** @type {Element} */ (/** @type {ShadowRoot} */ (this.dom.shadowRoot).querySelector('.flow')).getBoundingClientRect().bottom;
    const flow = bottom === -Infinity ? 0 : Math.max(0, (bottom - foot) / scale);
    if (flow <= 1 && parallel <= 1) return null;
    const clipped = { flow: Math.round(flow), parallel: Math.round(parallel) };
    if (!this.warnedClip) {
      this.warnedClip = true;
      console.warn(`prosemirror-beltype: page ${this.index + 1} cuts off what no page shows: ${clipped.flow} px of the flow, ${clipped.parallel} px of a parallel flow`);
    }
    return clipped;
  }

  /**
   * How far the page's decision read, for the fill's `reach`: a change up to there can move its cut, and one past it cannot.
   *
   * @remarks
   * *The Cast-off bounds the feed* states the invariant: the verdict depends on every box that can stand on the page and on the first in-flow box that cannot. That box's interior moves nothing above it, so its first textblock is counted and the rest is not. Where it stands inside a box whose layout reads its whole interior (`neverCutInside`: a table's column widths, a flex or grid container), that whole box is counted. A feed that holds no such box was fed as far as it needed: to the forced event that bounded it, or to the document's end (null).
   * @param {PMNode} doc
   * @param {Trial} t
   * @param {any} report
   * @param {number} pageStart
   * @param {number | null} end The feed's bound.
   * @returns {number | null}
   */
  reachOf(doc, t, report, pageStart, end) {
    const sourceOf = this.sourceOf(t);
    const box = firstBelowTheEdge({ report, sourceOf, limit: pageStart + this.conditions.contentH, eps: EPS, sourced: true });
    const law = box && sourceOf(box.el);
    const span = law && t.law.positions.get(law);
    if (!span) return end;
    let at = span.start;
    let node = doc.nodeAt(at);
    while (node && !node.isTextblock && node.firstChild) { at += 1; node = node.firstChild; }
    let reach = at + (node?.nodeSize ?? 0);
    const win = /** @type {Window} */ (this.doc.defaultView);
    for (let el = law; el && el !== t.lawRoot; el = el.parentElement) {
      const sealed = neverCutInside(el, win.getComputedStyle(el)) ? t.law.positions.get(el) : null;
      if (sealed) reach = Math.max(reach, sealed.end);
    }
    return reach;
  }

  /**
   * Render the slice twice, seat the row pieces the page begins with in both, seat the law copy and pair the two, put away what takes no room in the flow, and make the trial's shells.
   * @param {PMNode} doc
   * @param {number} from
   * @param {number | null} end
   * @param {SliceRenderer} render
   * @param {boolean} forced The page begins at a forced break, which keeps the margin adjoining it.
   * @param {Start} start
   * @param {Element} holder The fill's law holder, emptied and refilled by this trial; the fills of other pages have theirs.
   * @returns {Trial}
   */
  trial(doc, from, end, render, forced, start, holder) {
    const trial = renderAfter(render, doc, from, end, start.shell);
    const law = renderAfter(render, doc, from, end, start.shell);
    const tp = new Positions(trial.positions);
    const lp = new Positions(law.positions);
    if (start.pieces) {
      seatPieces(trial.fragment, tp, doc, render, start.pieces);
      seatPieces(law.fragment, lp, doc, render, start.pieces);
    }
    // The header group of a table the page resumes, repeated as a copy on both (*the header repeats*); a page that resumes a painted shell shows its box whole, header and all.
    const copies = start.shell?.paint != null ? [] : seatHeaders(trial.fragment, tp, doc, render, from, this.declined);
    const lawCopies = copies.length ? seatHeaders(law.fragment, lp, doc, render, from, this.declined) : [];
    /** @type {Map<Element, Element>} */
    const lawOf = new Map();
    const a = this.doc.createTreeWalker(trial.fragment, NodeFilter.SHOW_ELEMENT);
    const b = this.doc.createTreeWalker(law.fragment, NodeFilter.SHOW_ELEMENT);
    for (let x = a.nextNode(), y = b.nextNode(); x && y; x = a.nextNode(), y = b.nextNode()) lawOf.set(/** @type {Element} */ (x), /** @type {Element} */ (y));
    const lawRoot = holder;
    lawRoot.replaceChildren(law.fragment);
    // The margins that adjoin the break, read where there is a style to read, on the law copy; the trial takes its words.
    settleAdjoin(lawRoot, { attribute: 'data-beltype' });
    for (const [x, y] of lawOf) {
      if (forced) removeWord(y, ADJOIN);
      if (hasWord(y, ADJOIN)) addWord(x, ADJOIN); else removeWord(x, ADJOIN);
      if (isFixedBox(y)) { addWord(x, AWAY); addWord(y, AWAY); }
    }
    // A group repeats where it lays out as a header group (the engine's `mayRepeat`), asked of the law copy now that it is in the document.
    const heads = copies.map((c, i) => ({ el: c.el, law: lawCopies[i].el, pos: c.pos }));
    for (const h of heads) if (/** @type {Window} */ (this.doc.defaultView).getComputedStyle(h.law).display !== (h.el.tagName === 'TFOOT' ? 'table-footer-group' : 'table-header-group')) this.decline(h);
    // The shells after the pairing: a painted shell's wrapper is the engine's own element, with no source, as in the driver's feed. A blank shell's law is its shallow sibling, shown, so the Stonehand reads the box's own style off it.
    /** @type {Map<Element, number>} */
    const shelled = new Map();
    for (const shell of shellsOf(start)) {
      const source = nodeDom(lawRoot, lp, doc, shell.pos);
      if (source && shell.paint == null) removeWord(source, AWAY);
      const el = continueAsShell(trial.fragment, tp, doc, shell, source);
      if (el && shell.paint == null) shelled.set(el, shell.pos);
    }
    // The boxes the bound cuts off are the driver's feed cut at its place (`truncateFrom`): a box that clones its decoration is measured with its block-end border and padding, and its law copy wears them too, since the Stonehand charges a cut through it what the law copy's style says.
    if (end != null) {
      endFirstFragment(trial.fragment, tp, doc, end, (_, el) => lawOf.get(el) ?? null, null);
      endFirstFragment(lawRoot, lp, doc, end, () => null, null);
    }
    // And the boxes it resumes keep their cloned block-start decoration, on both copies.
    wrapResumed(trial.fragment, tp, doc, from, (_, el) => lawOf.get(el) ?? null);
    wrapResumed(lawRoot, lp, doc, from, (_, el) => el);
    const blocks = [...lawRoot.children].filter((el) => !isFixedBox(el));
    return { trial: { ...trial, positions: /** @type {any} */ (tp) }, law: { ...law, positions: /** @type {any} */ (lp) }, lawOf, lawRoot, blocks, container: null, shelled, heads };
  }

  /**
   * A header group the page does not repeat: its copies are put away on the trial and the law copy, and the page's own slice is rendered without it.
   * @param {{ el: Element, law: Element, pos: number }} head
   */
  decline(head) {
    if (this.declined.has(head.pos)) return;
    this.declined.add(head.pos);
    declineHeader(head.el);
    declineHeader(head.law);
  }

  /**
   * Whether a group the page repeats is no longer the node it copied, in `doc` with the page's range at `from` and `to`: an edit inside the group replaces its node and leaves the page's own range untouched, so the chain dirties the page (`Chain.rechrome`). A header's table is an ancestor of the page's start; a footer copy's, of its end, where the cut stands inside the table.
   * @param {PMNode} doc
   * @param {number} from
   * @param {number | null} [to]
   */
  headsMoved(doc, from, to = null) {
    if (!this.heads.length) return false;
    const $from = doc.resolve(from);
    const $to = to == null ? null : doc.resolve(to);
    return this.heads.some((h) => {
      const $at = h.foot ? $to : $from;
      return !$at || $at.depth < h.depth || $at.node(h.depth).maybeChild(h.index) !== h.node;
    });
  }

  /**
   * Where a trial whose span ends at `pos` is rendered to: past the textblock `pos` stands in, since the driver's bound falls only between blocks, or null at the document's end.
   * @param {PMNode} doc
   * @param {number} pos
   */
  boundAt(doc, pos) {
    if (pos >= doc.content.size) return null;
    const $pos = doc.resolve(pos);
    const at = $pos.parent.inlineContent && $pos.depth > 0 ? $pos.after() : pos;
    return at >= doc.content.size ? null : at;
  }

  /**
   * The bound moved past the outermost box the trial cuts off at `end` that the driver's bound never cuts inside (`neverCutInside`), read off the law copy, or `end` where there is none. The engine's predicate and this package's chain: the driver's rule is `forcingIndexOf`'s `sealedBy`, an index over the whole intake that `boundAt` asks of a cursor, and no function of a box chain, so the part kept here is the finding of the outermost sealed ancestor of one position. The boxes the slice cuts off at its end are the ancestors of `end`, outermost first, each one element with `split` and no `end`.
   * @param {Trial} t
   * @param {PMNode} doc
   * @param {number} end
   * @returns {number | null}
   */
  sealedEnd(t, doc, end) {
    const $end = doc.resolve(end);
    const win = /** @type {Window} */ (this.doc.defaultView);
    const cut = [...t.lawRoot.querySelectorAll('*')].filter((el) => hasWord(el, SPLIT) && !hasWord(el, END) && t.law.positions.get(el));
    if (cut.length !== $end.depth) return end;
    const k = cut.findIndex((el) => neverCutInside(el, win.getComputedStyle(el)));
    if (k < 0) return end;
    const after = $end.after(k + 1);
    return after >= doc.content.size ? null : after;
  }

  /**
   * Lay the trial out in the measure context, await what the engine awaits, and take the report.
   * @param {ReturnType<typeof createMeasureContext>} ctx
   * @param {Trial} t
   * @param {boolean} truncateLead
   */
  async measure(ctx, t, truncateLead, doc, from, start) {
    await this.present(t);
    const container = ctx.measure([...t.trial.fragment.childNodes], this.publish);
    t.container = container;
    // The engine's lift of a collapsed header copy whose bottom border is wider than the first row's top (`liftRepeatedHeader`), on the trial now that it is laid out and its styles can be read; what it wrote is kept for the page's own copy (`page`), which is seated before it is in the document.
    for (const h of t.heads) {
      if (hasWord(h.el, AWAY) || h.el.tagName !== 'THEAD') continue;
      const before = /** @type {HTMLElement} */ (h.el).style.cssText;
      liftRepeatedHeader(/** @type {HTMLElement} */ (h.el));
      h.lift = /** @type {HTMLElement} */ (h.el).style.cssText.slice(before.length);
    }
    // A wait that ran out in this fill is not waited for again by its later trials: the page measures with what it has (`provisional`).
    const ms = CiceroPage.waitMs;
    if (!this.late.has('fonts') && !await within(awaitFonts(this.doc), ms)) this.late.add('fonts');
    if (!this.late.has('images') && !await within(awaitCloneImages(container), ms)) this.late.add('images');
    const report = takeReport(container, { contentHeight: this.conditions.contentH });
    return { report, pageStart: truncateLead ? report.contentTop + this.spentLead(t, report, doc, from, start) : 0 };
  }

  /**
   * Present the trial and the law copy (*a copy may be presented*), once the intake is taken: each element of the trial a presenter matches is replaced by what the presenter makes from its law element, the law's by what it makes from itself, and the two presented elements are paired and the trial's registered against the law's. The law's top-level blocks are read again, since a presented element may be one.
   * @param {Trial} t
   */
  async present(t) {
    await this.intake();
    const trial = presentTree(t.trial.fragment, t.trial.positions, (x) => t.lawOf.get(x) ?? x);
    if (!trial.size) return;
    const law = presentTree(t.lawRoot, t.law.positions);
    for (const [x, made] of trial) {
      const own = law.get(/** @type {Element} */ (t.lawOf.get(x)));
      t.lawOf.delete(x);
      if (own) { t.lawOf.set(made, own); noteSource(made, own); }
    }
    t.blocks = [...t.lawRoot.children].filter((el) => !isFixedBox(el));
  }

  /**
   * The spent extent at the head of a continuation, the driver's `spentLeadOf`: where the page resumes inside a top-level block, the smallest gap that stands above the boxes it resumes at and is not their containers' own border and padding (the engine's `gapAbove`), read off this page's report (a table's border-spacing or its collapsed border above the row the page resumes at, a grid's spent track). Zero where the page begins at a block's start, and where it resumes a painted shell, whose box is pulled above the page on purpose. The places are this package's (a shell and a row's pieces, where the driver reads its cursor), and so is the quarter pixel below which a gap is none. A header group the page repeats (`seatHeaders`) is the engine's `artifact`, so above it only the spacing a separated table puts there is owed, the engine's branch.
   * @param {Trial} t
   * @param {ReturnType<typeof takeReport>} report
   * @param {PMNode} doc
   * @param {number} from
   * @param {Start} start
   */
  spentLead(t, report, doc, from, start) {
    if (start.shell?.paint != null || !divides(this.addressAt(t, from).cut)) return 0;
    const win = /** @type {Window} */ (this.doc.defaultView);
    const trialOf = new Map([...t.lawOf].map(([x, y]) => [y, x]));
    const container = /** @type {Element} */ (t.container);
    // The box a place names, as the driver's address names it: a shell's own box; the outermost box that opens at a position, which is what a bare path normalises to; the line stack a position stands in.
    const boxOf = (/** @type {number} */ pos, /** @type {boolean} */ shell) => {
      const opened = shell ? pos : openedAt(doc, pos);
      return opened < pos || shell ? nodeDom(container, t.trial.positions, doc, opened) : trialOf.get(this.boxAt(t, pos).el);
    };
    let lead = Infinity;
    const places = [start.shell ? boxOf(start.shell.pos, true) : boxOf(from, false), ...(start.pieces ?? []).map((p) => (p.from == null ? boxOf(p.pos, true) : boxOf(p.from, false)))];
    for (const el of places) {
      const box = el ? report.boxOf(el) : null;
      if (!box) return 0;
      lead = Math.min(lead, gapAbove(box, report, win));
    }
    return lead > EPS ? lead : 0;
  }

  /** @param {Trial} t */
  sourceOf(t) {
    return (/** @type {Element} */ el) => t.lawOf.get(el) ?? null;
  }

  /**
   * The grab's question, asked of the engine's forcing index over the law copy: the first forcing event strictly after the page's start, for a page of this name.
   * @param {Trial} t
   * @param {number} from
   */
  grab(t, from) {
    const win = /** @type {Window} */ (this.doc.defaultView);
    // Each parent's in-flow children, read once for the grab and asked by `pathOf` as its `indexOf`: the default reads them again for every box (the engine's `inFlowIndex`), which on a page deep in a long table is every row put away before it, once per row. Measured 2026-11-13 on `fixtures/measure/table-auto-40`: a keystroke on page 20 took 20.5 s and one on page 40 27.0 s. The list is the engine's own `inFlowChildren`, on its face since Cicero 0.1.15.
    /** @type {Map<Element, Map<Element, number>>} */
    const kids = new Map();
    const indexOf = (/** @type {Element} */ e) => {
      const parent = /** @type {Element} */ (e.parentElement);
      let index = kids.get(parent);
      if (!index) kids.set(parent, (index = new Map(inFlowChildren(parent).map((c, i) => [c, i]))));
      return index.get(e) ?? -1;
    };
    const index = forcingIndexOf(t.blocks, {
      styleOf: (el) => win.getComputedStyle(el),
      pageNameOf: effectivePageName,
      cutOf: (el, b) => ({ path: normalizePath(pathOf(el, t.blocks[b], b, isFixedBox, indexOf)), word: null, px: null }),
      posOf: () => 0
    });
    const cursor = this.addressAt(t, from).cut;
    return index.find(cursor, this.conditions.name);
  }

  /**
   * The engine's address of a position, read off the law copy: the box the position stands at or in, a bare path where the position is that box's start and a path with a word past it. Only what this package asks of an address is meant: the grab's "strictly after", and whether a cut divides a top-level block (`extensionPx`).
   * @param {Trial} t
   * @param {number} pos
   * @returns {{ b: number, cut: { path: number[], word: number | null, px: null } }}
   */
  addressAt(t, pos) {
    const { el, inside } = this.boxAt(t, pos);
    const top = t.blocks.find((block) => block === el || block.contains(el));
    const b = top ? t.blocks.indexOf(top) : 0;
    const path = top ? pathOf(el, top, b) : [b];
    return { b, cut: inside ? { path, word: 1, px: null } : { path: normalizePath(path), word: null, px: null } };
  }

  /**
   * The law element a position stands at or in, and whether text of the box stands before it.
   * @param {Trial} t
   * @param {number} pos
   * @returns {{ el: Element, inside: boolean }}
   */
  boxAt(t, pos) {
    const point = pointAt(t.lawRoot, t.law.positions, pos);
    if (!point) return { el: t.lawRoot, inside: false };
    if (point.node.nodeType === 3) {
      const el = /** @type {Element} */ (point.node.parentElement);
      const block = this.blockOf(el);
      const range = this.doc.createRange();
      range.setStart(block, 0);
      range.setEnd(point.node, point.offset);
      return { el: block, inside: /\S/.test(range.toString()) };
    }
    const child = point.node.childNodes[point.offset];
    return { el: child?.nodeType === 1 ? /** @type {Element} */ (child) : /** @type {Element} */ (point.node), inside: false };
  }

  /** The nearest ancestor of a law element that lays out as a block, itself included. @param {Element} el */
  blockOf(el) {
    const win = /** @type {Window} */ (this.doc.defaultView);
    for (let e = el; e; e = /** @type {Element} */ (e.parentElement)) if (!/^inline/.test(win.getComputedStyle(e).display)) return e;
    return el;
  }

  /**
   * The page name at a position, as the driver's `nameAt` reads it: inside a box, the box's used page name (the engine's `usedPageName`: its parent's where the `page` property does not apply to it, a table cell, a flex or grid item, an inline-level box), or, at a box's start, the deepest in-flow block that begins there (the engine's `pageNameDownFrom`, with a line before a child read off the law copy's text, where the driver reads its word index).
   * @param {Trial} t
   * @param {number} pos
   */
  nameAt(t, pos) {
    const { el, inside } = this.boxAt(t, pos);
    const win = /** @type {Window} */ (this.doc.defaultView);
    if (el === t.lawRoot) return '';
    // The descent is the engine's (`pageNameDownFrom`); a line before a child is read off the law copy's text, since this package holds no word index over it.
    const styleOf = (/** @type {Element} */ c) => win.getComputedStyle(c);
    return inside ? usedPageName(el, styleOf) : pageNameDownFrom(el, { styleOf, runBefore: (parent, child) => /\S/.test(textBefore(parent, child)) });
  }

  /**
   * A verdict of the Stonehand's as the page's end (`Cut`), over the trial as the measure context laid it out: a boundary or a line as the position `to` (`verdictPosition`), the page edge's cut and an end gap as a shell, a cut through a row as its places (`rowCut`). Null where the verdict names a place no position or shell can say.
   * @param {PMNode} doc
   * @param {Trial} t
   * @param {any} v The verdict.
   * @param {ReturnType<typeof takeReport>} report
   * @param {Start} start
   * @param {number} from The page's start.
   * @returns {Cut | null}
   */
  cutOf(doc, t, v, report, start, from) {
    if (v.kind === 'R') return this.rowCut(doc, t, v, report, start, from);
    if (v.kind === 'E' || (v.kind === 'C' && v.edge !== 'start')) {
      // The edge's cut paints the box on the page after; an end gap leaves it a blank shell. The box is whole on this page and cut at its end, and `to` is the engine's reading of each (`posOfCut`): the box's start for a painted shell, its end for a blank one.
      const pos = this.nodeOf(doc, t, v.box.el);
      if (pos == null) return null;
      const box = /** @type {PMNode} */ (doc.nodeAt(pos));
      const painted = v.kind === 'E';
      /** @type {Shell} */
      const shell = { pos, remaining: v.box.rect.bottom - v.y, paint: painted ? v.y - v.box.rect.top : null };
      const at = painted ? pos : pos + box.nodeSize;
      if (at >= doc.content.size) return { to: null, end: at };
      return { to: enter(doc, at), end: pos + box.nodeSize, shell, next: { shell } };
    }
    const container = /** @type {Element} */ (t.container);
    const { pos } = verdictPosition(v, {
      pieces: (box) => report.wordsOf(box),
      words: (box) => joinedWords(box.el),
      posAt: (node, offset) => posAt(container, t.trial.positions, node, offset),
      enter: (p) => enter(doc, p)
    });
    return pos == null ? null : { to: pos };
  }

  /**
   * The painted shell of the block atom at the page's start where it is taller than the page area: the cut at the page's edge through a box that has no position inside it, built as `cutOf` builds an `E` verdict's (*the page edge is not a break point*, C10), or null where the node there is no such atom or the cut would not move the chain on.
   * @see a-tall-atom-is-a-painted-shell
   * @param {PMNode} doc
   * @param {Trial} t
   * @param {ReturnType<typeof takeReport>} report
   * @param {Start} start
   * @param {number} from
   * @param {number} pageStart
   * @returns {Cut | null}
   */
  paintedAtom(doc, t, report, start, from, pageStart) {
    const { node, at } = wholeAfter(doc, from);
    if (!node?.isAtom || !node.isBlock) return null;
    // The atom's box as `cutOf` reads a verdict's, by the node its element was rendered for.
    const rect = [...report.boxes()].find((box) => this.nodeOf(doc, t, box.el) === at)?.rect;
    const y = pageStart + this.conditions.contentH;
    if (!rect || rect.top >= y || rect.bottom <= y + EPS) return null;
    /** @type {Shell} */
    const shell = { pos: at, remaining: rect.bottom - y, paint: y - rect.top };
    const end = at + node.nodeSize;
    const cut = { to: enter(doc, at), end, shell, next: { shell } };
    return advances(from, start, cut) ? cut : null;
  }

  /**
   * The position before the node a trial element was rendered for (`nodeStart`), or the one a blank shell the trial made stands for.
   * @param {PMNode} doc
   * @param {Trial} t
   * @param {Element} el
   */
  nodeOf(doc, t, el) {
    return nodeStart(el, t.trial.positions, doc, t.trial.from) ?? t.shelled.get(el) ?? null;
  }

  /**
   * A cut through a row as its places, one per item, as the driver's `rowPlaceOf` reads them off the verdict: an item wholly above the height has nothing left (a blank shell of no height, which keeps its column); one wholly below it, or a monolith the height crosses, resumes whole at its start; one the height divides resumes where its own verdict says, and one that holds nothing to show (stretched by the row) as a blank shell of what it has left. The last item's place is the page's own, `to`; every other item is a piece, rendered on this page from where it began here to its place and on the next page from its place to its end.
   * @param {PMNode} doc
   * @param {Trial} t
   * @param {any} v
   * @param {ReturnType<typeof takeReport>} report
   * @param {Start} start
   * @param {number} from
   * @returns {Cut | null}
   */
  rowCut(doc, t, v, report, start, from) {
    const incoming = new Map((start.pieces ?? []).map((p) => [p.pos, p]));
    /** @type {Piece[]} */
    const pieces = [];
    /** @type {Piece[]} */
    const next = [];
    /** @type {{ to: number, end: number, shell?: Shell } | null} */
    let main = null;
    const seen = new Set();
    for (const [i, { item, state, verdict }] of /** @type {any[]} */ (v.items).entries()) {
      const pos = this.nodeOf(doc, t, item.el);
      if (pos == null) return null;
      seen.add(pos);
      const itemEnd = pos + /** @type {PMNode} */ (doc.nodeAt(pos)).nodeSize;
      /** @type {Piece} */
      const base = incoming.get(pos) ?? { pos };
      const resumes = base.from ?? pos;
      /** @type {{ to: number, end?: number, shell?: Shell, page: Piece | null, next: Piece }} */
      let place;
      const own = (/** @type {number} */ remaining) => {
        const shell = { pos, remaining, paint: null };
        return { to: enter(doc, itemEnd), end: itemEnd, shell, page: base.from != null || base.shell || remaining > 0 ? { ...base, ...(remaining > 0 ? { end: shell } : {}) } : null, next: { pos, shell } };
      };
      if (state === 'above') place = own(0);
      else if (state === 'below' || state === 'held') place = { to: enter(doc, pos), page: { pos, empty: true }, next: { ...base, from: resumes } };
      else if (verdict) {
        const sub = this.cutOf(doc, t, verdict, report, {}, from);
        if (!sub || sub.pieces || sub.to == null) return null;
        const to = sub.to;
        place = { to, end: sub.end, shell: sub.shell, page: { ...base, from: resumes, to: sub.end ?? openedAt(doc, to), ...(sub.shell ? { end: sub.shell } : {}) }, next: { pos, from: to, ...(sub.shell ? { shell: sub.shell } : {}) } };
      } else place = own(item.rect.bottom - v.y);
      // A page whose own flow shows nothing past its start (the last item spent, the earlier ones still going) is still rendered to the row's end, so the row stands in it for the pieces to be seated in.
      if (i === v.items.length - 1) main = { to: place.to, end: Math.max(place.end ?? openedAt(doc, place.to), from < itemEnd ? 0 : doc.resolve(pos).after()), shell: place.shell };
      else {
        if (place.page) pieces.push(place.page);
        next.push(place.next);
      }
    }
    if (!main) return null;
    // A row the page resumed and does not cut again is shown from where it resumed.
    for (const [pos, p] of incoming) if (!seen.has(pos)) pieces.push(p);
    return { to: main.to, end: main.end, shell: main.shell, pieces, next: { shell: main.shell, pieces: next } };
  }

  /**
   * The page's own slice: rendered from `from` to the cut's `end`, the row pieces seated, the shells the page begins with made, and the boxes it ends with cut at their end. A painted shell the page both resumes and ends with is left to its slice, as the engine leaves a painted start (`fragmentOf`).
   * @param {PMNode} doc
   * @param {number} from
   * @param {SliceRenderer} render
   * @param {Trial} t
   * @param {Start} start
   * @param {Cut} cut
   * @param {Map<number, any>} tracks The trial's tables' and grids' tracks, by position (`pinTracks`).
   * @returns {RenderedSlice}
   */
  page(doc, from, render, t, start, cut, tracks, extPx = 0, feet = []) {
    const end = cut.end ?? (cut.to == null ? null : openedAt(doc, cut.to));
    const rendered = renderAfter(render, doc, from, end, start.shell);
    const positions = new Positions(rendered.positions);
    const root = rendered.fragment;
    seatPieces(root, positions, doc, render, cut.pieces ?? start.pieces ?? []);
    this.heads = start.shell?.paint != null ? [] : seatHeaders(root, positions, doc, render, from, this.declined);
    this.heads.push(...seatFooters(root, positions, doc, render, feet));
    // The lift the trial's copy took, written before the tracks are pinned, so the lifted rows take the grid's columns (`pinTable`).
    for (const h of this.heads) /** @type {HTMLElement} */ (h.el).style.cssText += t.heads.find((x) => x.pos === h.pos)?.lift ?? '';
    const law = (/** @type {Shell} */ shell) => nodeDom(t.lawRoot, t.law.positions, doc, shell.pos);
    const begins = shellsOf({ shell: start.shell, pieces: cut.pieces ?? start.pieces });
    for (const shell of begins) continueAsShell(root, positions, doc, shell, law(shell));
    for (const shell of endsOf(cut)) if (!begins.some((b) => b.pos === shell.pos && b.paint != null)) endAsShell(root, positions, doc, shell, law(shell));
    // An ordinary cut: the boxes it divides are ended as the engine ends its constructed first fragment. A shell and a row's pieces are ended above.
    if (cut.to != null && !cut.shell && !cut.pieces?.length) endFirstFragment(root, positions, doc, cut.to, (pos) => nodeDom(t.lawRoot, t.law.positions, doc, pos), extPx);
    wrapResumed(root, positions, doc, from, (pos) => nodeDom(t.lawRoot, t.law.positions, doc, pos));
    pinTracks(root, positions, doc, tracks, rendered.from);
    return { ...rendered, positions: /** @type {any} */ (positions) };
  }

  /**
   * Show a rendered slice: presented (`presentTree`), given to the page through its content door, with what takes no room put away and, after a forced break, the adjoining margin kept.
   *
   * @remarks
   * The slice is presented in a hidden holder of its own before it is given, since the presenter reads the element's computed style and so needs it connected, and an element presented in the page itself is never laid out where the page was off screen: measured 2026-10-25, the facsimile fixture's landscape page, filled while the page's `content-visibility: auto` skipped its contents, kept no box at all once it was on screen, and a copy of it put in its place had its 533 × 400.
   * @param {RenderedSlice} rendered
   * @param {boolean} [forced]
   */
  show(rendered, forced = false) {
    this.rendered = rendered;
    const staging = lawHolder(this.doc, '__prosemirror-beltype-staging');
    staging.replaceChildren(rendered.fragment);
    settleAdjoin(staging, { attribute: 'data-beltype' });
    presentTree(staging, rendered.positions);
    this.dom.setContent(...staging.childNodes);
    for (const node of /** @type {Element[]} */ (this.given())) {
      for (const el of [node, ...node.querySelectorAll('*')]) {
        if (forced) removeWord(el, ADJOIN);
        if (isFixedBox(el)) addWord(el, AWAY);
      }
    }
  }

  /**
   * A fill whose wait ran out (`late`): its account says `provisional`, the page says so once, and it is drawn again when the truth arrives, the fonts' `ready` or the first of the shown page's unsettled images to load or fail. The next fill writes a new account, which is provisional only if its own wait runs out.
   */
  provisional() {
    const late = [...this.late];
    const account = this.account;
    if (account) account.provisional = true;
    console.warn(`prosemirror-beltype: page ${this.index + 1} was measured before its ${late.join(' and ')} arrived (${CiceroPage.waitMs} ms); it is provisional and is drawn again when they arrive`);
    const redraw = () => { if (this.account === account && this.rendered) this.moved.dispatchEvent(new Event('moved')); };
    if (this.late.has('fonts')) this.doc.fonts.ready.then(redraw);
    if (this.late.has('images')) {
      for (const img of this.dom.querySelectorAll('img')) if (!img.complete) {
        img.addEventListener('load', redraw, { once: true });
        img.addEventListener('error', redraw, { once: true });
      }
    }
  }

  /** The nodes the page was given, less what its chrome added. */
  given() {
    return [...this.dom.childNodes].filter((n) => n.nodeType === 1 && !this.chromeNodes.has(/** @type {Element} */ (n)));
  }

  /**
   * The DOM point that shows `pos`, null where the page does not show it. A page holding a row's pieces does not show every position between its first and its last: an item's rest is the next page's, and its start the page before's, so a point that falls in such a gap (`inGap`) is null, and the view gives the position to the page whose fill answered `shows` over it. A resumed item's rest, below the page's `from`, is found in the item's own element.
   * @param {number} pos
   */
  pointAt(pos) {
    if (!this.rendered) return null;
    if (this.to != null && pos > this.rendered.to && pos <= this.to) pos = this.rendered.to;
    const positions = this.rendered.positions;
    const point = pointAt(this.dom, positions, pos);
    if (!this.pieced || (point && !inGap(point, pos, positions))) return point;
    // A resumed item's rest lies below the slice's own start, inside an ancestor whose span the slice clamped: the first element whose own span holds `pos` answers, in document order.
    for (const el of this.dom.querySelectorAll('*')) {
      const span = positions.get(el);
      if (!span || pos < span.start || pos > span.end) continue;
      const inner = pointAt(el, positions, pos);
      if (inner && !inGap(inner, pos, positions)) return inner;
    }
    return null;
  }

  /**
   * @param {Node} node
   * @param {number} offset
   */
  posAt(node, offset) {
    if (!this.rendered || !this.dom.contains(node)) return null;
    return posAt(this.dom, this.rendered.positions, node, offset);
  }

  release() {
    this.originals?.pages.delete(this);
    this.chain?.released(this);
    this.observer.disconnect();
    this.rendered = null;
    this.dom.setContent();
  }
}

/**
 * Present what a rendered tree holds, as the engine's `copyOf` presents a copy: every element a registered presenter matches is replaced by the presenter's element, which stands for the same node in `positions` and carries the words the element earned (the presenter copies its attributes, `data-beltype` among them), and the walk does not descend into it. A door the engine could open instead is filed in docs/results.md ("The page presents what it renders").
 * @param {ParentNode} root
 * @param {{ get(node: Node): any, set(node: Node, span: any): unknown }} positions
 * @param {(el: Element) => Element} [sourceFor] The connected element the presenter is asked about and makes from, since it reads the computed style; the element itself by default.
 * @returns {Map<Element, Element>} Each element replaced, to what replaced it.
 */
function presentTree(root, positions, sourceFor = (el) => el) {
  /** @type {Map<Element, Element>} */
  const swaps = new Map();
  for (const el of [...root.querySelectorAll('*')]) {
    if (!root.contains(el)) continue; // inside an element presented already
    const made = presentation(sourceFor(el));
    if (!made) continue;
    el.replaceWith(made);
    const span = positions.get(el);
    if (span) positions.set(made, span);
    swaps.set(el, made);
  }
  return swaps;
}

/**
 * The text standing in `el` before its descendant `child`, less what a running element or a fixed box holds, which is no line of the container's (the driver counts words, and those boxes have none in its word space).
 * @param {Element} el
 * @param {Element} child
 */
function textBefore(el, child) {
  const walk = /** @type {Document} */ (el.ownerDocument).createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeType === 1 && isFixedBox(/** @type {Element} */ (n)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  let text = '';
  for (let n = walk.nextNode(); n && n !== child; n = walk.nextNode()) if (n.nodeType === 3) text += /** @type {Text} */ (n).data;
  return text;
}

/**
 * The view's `handleFillRejected` prop for a chain of Cicero pages: a page whose fill rejected answers past the node at `from` (`CiceroPage.rejected`), so the pages after it are still cut; any other container is left unanswered, and the view raises its error.
 * @param {{ state: { doc: PMNode } }} view
 * @param {unknown} error
 * @param {unknown} container
 * @param {number} from
 * @returns {FillResult | undefined}
 */
export function handleFillRejected(view, error, container, from) {
  return container instanceof CiceroPage ? container.rejected(view.state.doc, from, error) : undefined;
}

/**
 * The renderer with the engine's `has:` words written on the root of every divided piece it renders (`Originals.hasWordsOf`), so a rewritten `:has()` matches the trial, the law copy and the shown page as it matches the original.
 *
 * @remarks
 * ponytail: only the root, which is where the rewrite's guard takes the native arm away; a divided box below it keeps the native arm over its partial content, as before. Every divided box when a `:has()` reaching past a cut misreads one.
 * @param {SliceRenderer} render
 * @param {Originals} originals
 * @param {OriginalsState} state
 * @returns {SliceRenderer}
 */
function withHasWords(render, originals, state) {
  return (doc, from, to) => {
    const r = render(doc, from, to);
    for (const el of r.fragment.children) {
      const span = hasWord(el, FRAGMENT) ? r.positions.get(el) : undefined;
      if (span) for (const word of originals.hasWordsOf(state, doc.resolve(span.start).index(0))) addWord(el, word);
    }
    return r;
  };
}
