import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const writes = [];
globalThis.window = {
  __wacon_elf_data: new Uint8Array(await readFile(new URL('../docs/busybox.elf', import.meta.url))),
  __wacon_argv: 'echo moonbit-rc1',
  __wacon_write: text => writes.push(text),
};
await import('../docs/wacon.js');
assert.ok(writes.includes('moonbit-rc1\n'), writes.join(''));
