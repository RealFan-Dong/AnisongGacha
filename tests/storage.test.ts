import 'fake-indexeddb/auto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { acquireLease,releaseLease,commitProgress,readProgress } from '../src/storage/database';
import { drawBatch,newProgress } from '../src/domain/gacha';
import type { Catalog,GachaRules } from '../src/domain/types';
test('atomic commit, refresh restoration, and stale-tab protection',async()=>{
  const catalog=JSON.parse(readFileSync('data/catalog/catalog.json','utf8')) as Catalog;const rules=JSON.parse(readFileSync('data/rules/gacha.json','utf8')) as GachaRules;
  const initial=await readProgress();assert.equal(initial.progress.draws.length,0);
  const next=drawBatch(newProgress(),10,catalog,rules,()=>0).progress;const revision=await commitProgress(next,initial.revision);
  assert.deepEqual((await readProgress()).progress,next);
  await assert.rejects(()=>commitProgress(newProgress(),initial.revision),/另一个页面/);
  const after=await readProgress();assert.equal(after.revision,revision);assert.equal(after.progress.draws.length,10);
  await commitProgress(next,revision);assert.equal((await readProgress()).progress.draws.length,10);
});
test('fallback writer lease is exclusive, expires, and blocks stale owners',async()=>{
  assert.equal(await acquireLease('tab-a',100),true);
  assert.equal(await acquireLease('tab-b',101),false);
  assert.equal(await acquireLease('tab-b',15101),true);
  await releaseLease('tab-a');
  assert.equal(await acquireLease('tab-c',15102),false);
  const current=await readProgress();
  await assert.rejects(()=>commitProgress(newProgress(),current.revision,'tab-a'));
  assert.deepEqual((await readProgress()).progress,current.progress);
  await releaseLease('tab-b');assert.equal(await acquireLease('tab-c'),true);await releaseLease('tab-c');
});
