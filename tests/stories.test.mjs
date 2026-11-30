import test from 'node:test';
import assert from 'node:assert/strict';
import {stories, validPath} from '../dist/stories.js';
for(const s of stories){
 test(`${s.id}: every branch reaches a distinct ending in four sections`,()=>{
  const ends=new Set();
  function walk(id,path=[]){
   assert(!path.includes(id),'story must not loop');const n=s.nodes[id];assert(n,`missing ${id}`);assert(n.paragraphs.length>=3);
   const next=[...path,id];
   if(n.ending){assert.equal(next.length,4);ends.add(id);return;}
   const links=n.choices?.map(c=>c.next)||[n.next];assert(links.every(Boolean));for(const link of links)walk(link,next);
  }
  walk('start');assert.equal(ends.size,2);
 });
 test(`${s.id}: corrupted or forged progress cannot jump to an ending`,()=>{
  assert.deepEqual(validPath(s,['start','missing']),['start']);
  assert.deepEqual(validPath(s,['start',Object.keys(s.nodes).at(-1)]),['start']);
  assert.deepEqual(validPath(s,null),['start']);
  assert.deepEqual(validPath(s,['start',s.nodes.start.next]),['start',s.nodes.start.next]);
 });
}
