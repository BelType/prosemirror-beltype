/**
 * The margin at a cut, against the CLI round: on documents of padded and bordered boxes, in the flow and in table cells, the view's pages hold the CLI's words and every paragraph stands where the CLI's does. A margin adjoins an unforced break only through boxes with no top padding or border, and none does after the piece a box leaves when only its end gap crossed (css-break-3 §5.2, CSS 2.1 §8.3.1).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const root = new URL('..', import.meta.url).pathname;

for (const fixture of ['adjoin', 'adjoin-row']) {
  test(`fixtures/${fixture}: every page is the CLI's, its words and where its paragraphs stand`, async () => {
    const { stdout } = await promisify(execFile)('node', ['scripts/measure.mjs', `fixtures/${fixture}`, '--keys', 'none', '--pages'], { cwd: root, maxBuffer: 1 << 26 });
    const { cliRead, viewRead, errors } = JSON.parse(stdout);
    assert.deepEqual(errors, []);
    assert.ok(cliRead.length > 50, `${cliRead.length} pages`);
    assert.equal(viewRead.length, cliRead.length);
    // A table piece's height is left out: in table cells it is not the CLI's, for a reason of its own (docs/found.md).
    const read = (/** @type {any} */ { first, last, count, tops }) => ({ first, last, count, tops });
    cliRead.forEach((/** @type {any} */ page, /** @type {number} */ i) => assert.deepEqual(read(viewRead[i]), read(page), `page ${i + 1}`));
  });
}
