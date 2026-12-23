import test from 'node:test'
import assert from 'node:assert/strict'
import {mkN} from '../src/platform.ts'
test('Cevaplı bildirim ve sınama modu',()=>{
 const card={id:'en_journey',en:'journey',tr:'yolculuk'}
 const a=mkN(1,card,6000,'Efe')
 assert.equal(a.sound,undefined);assert.equal(a.channelId,'lexi_words_v3')
 assert.equal(a.title,card.en)
 assert.equal(a.body,card.tr)
 assert.equal(a.extra.wid,card.id)
 const b=mkN(1,card,6000,'Efe',false)
 assert.equal(b.body,card.en)
 assert.ok(!b.title.includes(card.tr))
})
