// Run: npm install --no-save --ignore-scripts moment@2.30.1 && node --test tests/recent.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const moment = require('moment');
const load = Module._load;
Module._load = function(name, ...args) {
  if (name === 'obsidian') return {
    Plugin: class {}, Modal: class {}, TFile: class {}, TFolder: class {}, Notice: class {},
    normalizePath: p => p.replace(/\\/g, '/').replace(/\/{2,}/g, '/').replace(/\/$/, ''),
    moment
  };
  return load.call(this, name, ...args);
};
const Plugin = require(process.env.WILDSEN_TEST_ENTRY || '../main.js');
Module._load = load;
const file = (path, session) => ({
  path, basename: path.split('/').at(-1).replace(/\.md$/, ''),
  body: session ? '- 12:00 · '+session+' — 00:01:05 <!-- wildsen-time:'+session.replace(/ /g,'-')+' -->' : ''
});
function recent(files, config) {
  const p = new Plugin();
  p.app = {vault:{configDir:'.obsidian',adapter:{read:async()=>JSON.stringify(config)},getMarkdownFiles:()=>files,cachedRead:async f=>f.body}};
  return p.recent();
}
test('configured DD-MM-YYYY daily note is included', async()=>{
  assert.deepEqual(await recent([file('Journal/24-12-2026.md','Robotics')],{folder:'Journal',format:'DD-MM-YYYY'}),['Robotics']);
});
test('custom dates sort chronologically across month boundaries', async()=>{
  assert.deepEqual(await recent([file('Journal/30-11-2026.md','Older'),file('Journal/01-12-2026.md','Newer')],{folder:'Journal',format:'DD-MM-YYYY'}),['Newer','Older']);
});
test('nested date paths are parsed relative to the configured folder', async()=>{
  assert.deepEqual(await recent([file('Journal/2026/December/24.md','English'),file('Journal/2026/November/30.md','Coding')],{folder:'Journal',format:'YYYY/MMMM/DD'}),['English','Coding']);
});
test('old ISO files are kept after a format or folder change', async()=>{
  assert.deepEqual(await recent([file('Old journal/2026-12-23.md','Coding'),file('Journal/24-12-2026.md','English')],{folder:'Journal',format:'DD-MM-YYYY'}),['English','Coding']);
});
test('invalid custom dates and nonmatching folders are ignored', async()=>{
  assert.deepEqual(await recent([file('Journal/31-11-2026.md','Invalid'),file('Other/24-12-2026.md','Other'),file('Journal/23-12-2026.md','Study')],{folder:'Journal',format:'DD-MM-YYYY'}),['Study']);
});
test('ISO mode, case-insensitive deduplication and default suggestions',async()=>{
  assert.deepEqual(await recent([file('2026-12-23.md','coding'),file('Journal/2026-12-24.md','Coding')],{}),['Coding']);
  assert.deepEqual(await recent([],{}),['English','Study','Coding','Hobbies','Fitness']);
});
