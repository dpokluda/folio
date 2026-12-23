const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const test = require('node:test');
const { finderServiceFiles } = require('../src/finder-service');

test('Finder service launches Folio once per selected folder', { skip: process.platform !== 'darwin' && 'macOS only' }, async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'folio-finder-service-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  // A launcher path with characters that need both shell and XML escaping.
  const launcher = path.join(root, `Fo"lio & 'Co' $HOME`, 'Folio');
  const log = path.join(root, 'launches.log');
  fs.mkdirSync(path.dirname(launcher));
  fs.writeFileSync(launcher, `#!/bin/sh\nprintf '%s|' "$@" >> '${log}'\necho >> '${log}'\n`, { mode: 0o755 });

  const bundle = path.join(root, 'Open in Folio.workflow');
  for (const [file, content] of Object.entries(finderServiceFiles([launcher, '/app path']))) {
    fs.mkdirSync(path.dirname(path.join(bundle, file)), { recursive: true });
    fs.writeFileSync(path.join(bundle, file), content);
  }
  const info = path.join(bundle, 'Contents/Info.plist');
  const wflow = path.join(bundle, 'Contents/document.wflow');
  execFileSync('plutil', ['-lint', info, wflow]);
  assert.equal(execFileSync('plutil', ['-extract', 'NSServices.0.NSSendFileTypes.0', 'raw', info], { encoding: 'utf8' }).trim(), 'public.folder');

  // Run the script the way Automator does: with the selected folders as arguments.
  const script = execFileSync('plutil', ['-extract', 'actions.0.action.ActionParameters.COMMAND_STRING', 'raw', wflow], { encoding: 'utf8' });
  execFileSync('/bin/sh', ['-c', script, 'sh', '/Notes', '/My Docs']);
  for (let i = 0; i < 50 && (!fs.existsSync(log) || fs.readFileSync(log, 'utf8').split('\n').length < 3); i++) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  const launches = fs.readFileSync(log, 'utf8').trim().split('\n').sort();
  assert.deepEqual(launches, ['/app path|/My Docs|', '/app path|/Notes|']);
});
