import test from "node:test";
import assert from "node:assert/strict";
import { base, poolOf } from "../src/words.ts";
test("Eski kayıtların kart kimlikleri", () => {
  assert.equal(base.length, 293);
  base.forEach((w, i) => {
    assert.equal(w.id, "p" + (i + 1));
    assert.ok(w.en && w.tr);
  });
  assert.equal(base[0].en, "bake");
  assert.equal(base.at(-1).en, "write");
});
test("Kategori ve ilerleme filtreleri", () => {
  assert.equal(poolOf(base, "Irregular verbs").length, 78);
  const words = [...base, { id: "u123", source: "user", status: "learning" }];
  for (const f of ["Sadece Eklediklerim", "Tekrar Edilecekler"])
    assert.deepEqual(poolOf(words, f), [words.at(-1)]);
});
import {catalog,levelWords} from '../src/words.ts'
import {levels} from '../src/levels.ts'
test('Altı seviye ve çakışmayan kimlikler',()=>{
 const a=catalog([],{p1:'learning',en_apple:'mastered'})
 assert.equal(new Set(a.map(w=>w.id)).size,8896)
 for(const [i,k] of levels.entries())assert.equal(poolOf(a,k).length,[881,1164,2117,2490,988,963][i])
 assert.equal(poolOf(a,['A1','A2','Irregular verbs']).length,2123)
 assert.equal(poolOf(a,['A1','A1']).length,881)
 assert.equal(poolOf(a,['A1','Tekrar Edilecekler']).length,882)
 assert.equal(a.find(w=>w.id==='en_apple').status,'mastered')
 assert.equal(catalog(levelWords.map(w=>({...w,id:'u_lexi_'+w.id})),{}).length,8896)
})
