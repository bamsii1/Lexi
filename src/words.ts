import { entries } from "./levels.ts";
export interface Word {
  id: string;
  en: string;
  tr: string;
  category: string;
  note: string;
  status: "new" | "learning" | "mastered";
  source: "pdf" | "user" | "level";
  createdAt: number;
}
const D = `
#1A Food and Cooking
bake|fırında pişirmek (hamur işi vb.)|v.
boil|haşlamak, kaynatmak|v.
fry|kızartmak (tavada)|v.
grill|ızgarada pişirmek|v.
roast|fırında kızartmak (et, sebze)|v.
steam|buharda pişirmek|v.
frozen|dondurulmuş|adj.
fresh|taze|adj.
low-fat|az yağlı|adj.
raw|çiğ|adj.
spicy|baharatlı, acı|adj.
tinned|konserve|adj.
takeaway|paket servis / dışarıdan alınan yemek|n.
cut down on|azaltmak (tüketimi)|phr.
cut out|tamamen kesmek, bırakmak|phr.
#1B Family & Personality
affectionate|şefkatli, sevecen|adj.
ambitious|hırslı, azimli|adj.
bossy|patronluk taslayan, buyurgan|adj.
charming|çekici, büyüleyici|adj.
competitive|rekabetçi|adj.
jealous|kıskanç|adj.
moody|huysuz, değişken ruh halli|adj.
reliable|güvenilir|adj.
sensible|mantıklı, aklı başında|adj.
sensitive|hassas, alıngan|adj.
sociable|sosyal, girişken|adj.
spoilt|şımarık|adj.
stubborn|inatçı|adj.
extended family|geniş aile|n.
only child|tek çocuk|n.
#2A-2B Money & Strong Adjectives
afford|maddi gücü yetmek|v.
borrow / lend|ödünç almak / ödünç vermek|v.
charge|ücret talep etmek|v.
inherit|miras kalmak|v.
invest|yatırım yapmak|v.
owe|borçlu olmak|v.
save / waste|biriktirmek / israf etmek|v.
mortgage|konut kredisi, ipotek|n.
tax|vergi|n.
exhausted|çok yorgun, bitkin|adj.
filthy|çok kirli, pis|adj.
freezing|dondurucu soğuk|adj.
furious|çok öfkeli|adj.
hilarious|çok komik|adj.
starving|çok aç, açlıktan ölen|adj.
terrified|çok korkmuş, dehşete düşmüş|adj.
#3A-3B Transport & Collocations
carriage|tren vagonu|n.
coach|şehirlerarası otobüs|n.
motorway|otoyol|n.
pedestrian zone|yaya bölgesi|n.
rush hour|trafiğin en yoğun olduğu saat|n.
seat belt|emniyet kemeri|n.
speed limit|hız sınırı|n.
traffic jam|trafik sıkışıklığı|n.
afraid of|-den korkmak|phr.
arrive in / at|varmak (ülke-şehir / bina-istasyon)|phr.
depend on|-e bağlı olmak|phr.
fed up with|-den bıkmış olmak|phr.
fond of|-e düşkün olmak, sevmek|phr.
pay for|ödemek (bir şey için)|phr.
#4A-4B Phone Language & -ed/-ing Adjectives
call back|geri aramak|phr.
cut off|hattın kesilmesi|phr.
engaged|meşgul (telefon hattı)|adj.
hang up|telefonu kapatmak|phr.
leave a message|mesaj bırakmak|phr.
voicemail|sesli mesaj|n.
amazed / amazing|şaşırmış / şaşırtıcı|adj.
bored / boring|sıkılmış / sıkıcı|adj.
depressed / depressing|bunalımda / bunaltıcı|adj.
embarrassed / embarrassing|utanmış / utanç verici|adj.
excited / exciting|heyecanlı / heyecan verici|adj.
frustrated / frustrating|hayal kırıklığına uğramış / sinir bozucu|adj.
#5A-5B Sport & Relationships
beat / win|rakibi yenmek / maçı kazanmak|v.
draw|berabere kalmak / beraberlik|v./n.
get injured|sakatlanmak|phr.
knock out|turnuvadan elemek|phr.
referee|hakem|n.
spectator|seyirci (stadyum vb.)|n.
warm up|ısınmak (spor öncesi)|phr.
work out|spor salonunda egzersiz yapmak|phr.
break up|ayrılmak (ilişki)|phr.
close friend|yakın arkadaş|n.
colleague|iş arkadaşı|n.
get on well|iyi anlaşmak|phr.
have something in common|ortak noktaları olmak|phr.
keep in touch|iletişimi sürdürmek|phr.
#6A-6B Cinema & The Body
audience|izleyici kitlesi|n.
cast|oyuncu kadrosu|n.
director|yönetmen|n.
plot|konu, olay örgüsü|n.
script|senaryo|n.
sequel|devam filmi|n.
soundtrack|film müziği|n.
subtitles|altyazı|n.
clap|alkışlamak|v.
nod|başını sallamak (onaylamak)|v.
stare|dik dik bakmak|v.
whistle|ıslık çalmak|v.
#7A-7B Education & Houses
boarding school|yatılı okul|n.
cheat|kopya çekmek|v.
fail / pass|sınavdan kalmak / geçmek|v.
head teacher|okul müdürü|n.
revise|ders tekrar etmek|v.
state school|devlet okulu|n.
attic|çatı katı|n.
basement|bodrum kat|n.
cosy|rahat, sıcak, samimi|adj.
outskirts|şehrin dış kesimleri, varoşlar|n.
spacious|geniş, ferah|adj.
suburbs|banliyö|n.
#8A-8B Work & Word Building
apply for|başvurmak (işe vb.)|phr.
be made redundant|işten çıkarılmak (kadro fazlalığından)|phr.
be sacked|kovulmak|phr.
part-time / full-time|yarı zamanlı / tam zamanlı|adj.
promote|terfi ettirmek|v.
resign|istifa etmek|v.
retire|emekli olmak|v.
self-employed|serbest çalışan|adj.
unemployed|işsiz|adj.
achievement|başarı (achieve fiilinden)|n.
agreement|anlaşma (agree fiilinden)|n.
decision|karar (decide fiilinden)|n.
explanation|açıklama (explain fiilinden)|n.
improvement|gelişme (improve fiilinden)|n.
#9A-10A Electronic Devices & Compound Nouns
adaptor|adaptör|n.
charger|şarj aleti|n.
plug in|fişe takmak|phr.
switch on / off|açmak / kapatmak (cihaz)|phr.
turn up / down|sesini açmak / kısmak|phr.
unplug|fişten çekmek|v.
cash machine|ATM, bankamatik|n.
flatmate|ev arkadaşı|n.
head teacher|okul müdürü|n.
profile picture|profil fotoğrafı|n.
science fiction|bilim kurgu|n.
sunglasses|güneş gözlüğü|n.
#Vocabulary Bank: Food and cooking
crab|yengeç|Deniz ürünü
lobster|ıstakoz|Deniz ürünü
mussels|midye|Deniz ürünü
prawns|karides|Deniz ürünü
salmon|somon|Deniz ürünü
squid|kalamar|Deniz ürünü
tuna|ton balığı|Deniz ürünü
beef|sığır / dana eti|Et
chicken|tavuk|Et
duck|ördek|Et
lamb|kuzu eti|Et
pork|domuz eti|Et
aubergine (eggplant)|patlıcan|Sebze/Meyve
avocado|avokado|Sebze/Meyve
beans|fasulye|Sebze/Meyve
beetroot|pancar|Sebze/Meyve
cherries|kiraz|Sebze/Meyve
courgette (zucchini)|kabak|Sebze/Meyve
cucumber|salatalık|Sebze/Meyve
grapes|üzüm|Sebze/Meyve
lemon|limon|Sebze/Meyve
mango|mango|Sebze/Meyve
melon|kavun|Sebze/Meyve
peach|şeftali|Sebze/Meyve
pear|armut|Sebze/Meyve
raspberries|ahududu|Sebze/Meyve
red pepper|kırmızı biber|Sebze/Meyve
baked|fırında pişmiş|Pişirme
boiled|haşlanmış|Pişirme
fried|yağda kızartılmış|Pişirme
grilled|ızgara|Pişirme
roast|fırında kızarmış / rosto|Pişirme
steamed|buharda pişmiş|Pişirme
eat out|dışarıda yemek yemek|Phrasal v.
cut down on|azaltmak (örn. kahveyi)|Phrasal v.
cut out|tamamen kesmek / diyetten çıkarmak|Phrasal v.
#Vocabulary Bank: The body
arms|kollar|n.
back|sırt|n.
chin|çene|n.
ears|kulaklar|n.
eyes|gözler|n.
face|yüz|n.
feet (sing. foot)|ayaklar (tekil: ayak)|n.
fingers|el parmakları|n.
hands|eller|n.
knees|dizler|n.
legs|bacaklar|n.
lips|dudaklar|n.
mouth|ağız|n.
neck|boyun|n.
nose|burun|n.
shoulders|omuzlar|n.
stomach|mide / karın|n.
teeth (sing. tooth)|dişler (tekil: diş)|n.
thumb|başparmak|n.
toes|ayak parmakları|n.
tongue|dil|n.
bite|ısırmak|v.
clap|alkışlamak|v.
kick|tekmelemek / topa vurmak|v.
#9&10 Revise and Check
luck / luckily|şans / şans eseri|Türetme
care / careless|dikkat / dikkatsiz|Türetme
comfort / uncomfortable|rahatlık / rahatsız|Türetme
fortunate / unfortunately|şanslı / ne yazık ki|Türetme
patience / impatient|sabır / sabırsız|Türetme
turn down / turn up|sesini / ısıyı kısmak, açmak|Cihaz fiili
set (an alarm)|alarm kurmak|Cihaz fiili
unplug|fişten çekmek|Cihaz fiili
switch off|kapatmak (TV vb.)|Cihaz fiili
remote control|uzaktan kumanda|Tanım
keyboard|klavye|Tanım
adaptor|adaptör, dönüştürücü|Tanım
socket|priz|Tanım
mouse|fare (bilgisayar)|Tanım
prove / solve|kanıtlamak / çözmek (gizemi)|Suç/Polisiye
victims|kurbanlar|Suç/Polisiye
alibi / guilty|mazeret (suç anında başka yerde olma) / suçlu|Suç/Polisiye
mystery / case|gizem / dava, vaka|Suç/Polisiye
witness / evidence|tanık / kanıt|Suç/Telaffuz
#!Irregular verbs
be|was / were|been|olmak
beat|beat|beaten|yenmek / vurmak
become|became|become|olmak / haline gelmek
begin|began|begun|başlamak
bite|bit|bitten|ısırmak
break|broke|broken|kırmak
bring|brought|brought|getirmek
build|built|built|inşa etmek
buy|bought|bought|satın almak
can|could|—|-ebilmek
catch|caught|caught|yakalamak
choose|chose|chosen|seçmek
come|came|come|gelmek
cost|cost|cost|mal olmak / fiyatı olmak
cut|cut|cut|kesmek
do|did|done|yapmak
draw|drew|drawn|çizmek
dream|dreamt (dreamed)|dreamt (dreamed)|rüya görmek / hayal etmek
drink|drank|drunk|içmek
drive|drove|driven|araba sürmek
eat|ate|eaten|yemek
fall|fell|fallen|düşmek
feel|felt|felt|hissetmek
find|found|found|bulmak
fly|flew|flown|uçmak
forget|forgot|forgotten|unutmak
get|got|got|almak / elde etmek / olmak
give|gave|given|vermek
go|went|gone|gitmek
grow|grew|grown|büyümek / yetiştirmek
hang|hung|hung|asmak
have|had|had|sahip olmak
hear|heard|heard|duymak
hit|hit|hit|vurmak
hurt|hurt|hurt|incitmek / acımak
keep|kept|kept|saklamak / tutmak
know|knew|known|bilmek / tanımak
learn|learnt (learned)|learnt (learned)|öğrenmek
leave|left|left|ayrılmak / bırakmak
lend|lent|lent|ödünç vermek
let|let|let|izin vermek
lie|lay|lain|uzanmak / yatmak
lose|lost|lost|kaybetmek
make|made|made|yapmak / üretmek
mean|meant|meant|anlamına gelmek / kastetmek
meet|met|met|tanışmak / buluşmak
pay|paid|paid|ödemek
put|put|put|koymak
read|read|read|okumak
ride|rode|ridden|sürmek (bisiklet, at vb.)
ring|rang|rung|çalmak (zil, telefon)
run|ran|run|koşmak
say|said|said|söylemek
see|saw|seen|görmek
sell|sold|sold|satmak
send|sent|sent|göndermek
set|set|set|ayarlamak / kurmak
shine|shone|shone|parlamak
shut|shut|shut|kapatmak
sing|sang|sung|şarkı söylemek
sit|sat|sat|oturmak
sleep|slept|slept|uyumak
smell|smelt (smelled)|smelt (smelled)|kokmak / koklamak
speak|spoke|spoken|konuşmak
spend|spent|spent|harcamak / vakit geçirmek
stand|stood|stood|ayakta durmak
steal|stole|stolen|çalmak (hırsızlık)
swim|swam|swum|yüzmek
take|took|taken|almak / götürmek
teach|taught|taught|öğretmek
tell|told|told|anlatmak / söylemek
think|thought|thought|düşünmek
throw|threw|thrown|fırlatmak / atmak
understand|understood|understood|anlamak
wake|woke|woken|uyanmak / uyandırmak
wear|wore|worn|giymek / takmak
win|won|won|kazanmak
write|wrote|written|yazmak
`;
const base: Word[] = [];
{
  let cat = "",
    irr = false;
  D.split("\n").forEach((l) => {
    l = l.trim();
    if (!l) return;
    if (l[0] == "#") {
      irr = l[1] == "!";
      cat = l.slice(irr ? 2 : 1);
      return;
    }
    const p = l.split("|");
    const w = irr
      ? { en: p[0], tr: p[3], note: "V2: " + p[1] + " · V3: " + p[2] }
      : { en: p[0], tr: p[1], note: p[2] || "" };
    base.push({
      ...w,
      id: "p" + (base.length + 1),
      category: cat,
      source: "pdf",
      status: "new",
      createdAt: 0,
    });
  });
}
const shuf = (a) => {
  const items = [...a];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
};
const lab = (c) => (c == "Irregular verbs" ? "Düzensiz Fiil" : c);

import more from "./extra.json" with {type:"json"}
const parts={noun:"İsim",verb:"Fiil",adjective:"Sıfat",adverb:"Zarf",determiner:"Belirleyici",preposition:"Edat",conjunction:"Bağlaç",pronoun:"Zamir",interjection:"Ünlem",number:"Sayı","be-verb":"Fiil","modal auxiliary":"Yardımcı fiil","do-verb":"Fiil","have-verb":"Fiil","infinitive-to":"Mastar eki"}
const added:Word[]=more.map(([category,en,tr,pos])=>({
 id:'lx_'+encodeURIComponent(en.toLowerCase()),category,en,tr,note:parts[pos]||pos,source:'level',status:'new',createdAt:0
}))
const original: Word[] = entries.map(({ id, en, tr, level, pos }) => ({
  id,
  en,
  tr,
  category: level,
  note: { noun: "İsim", verb: "Fiil", adjective: "Sıfat", adverb: "Zarf" }[pos],
  source: "level",
  status: "new",
  createdAt: 0,
}));
export const levelWords=[...original,...added];
export function catalog(user: Word[], prog: Record<string, Word["status"]>) {
  const ids = new Set(user.map((w) => w.id));
  return [...base, ...levelWords.filter((w) => !ids.has("u_lexi_" + w.id))]
    .map((w) => ({ ...w, status: prog[w.id] || w.status }))
    .concat(user);
}
const poolOf = (all: Word[], f: string | string[]) => {
  const keys = new Set(Array.isArray(f) ? f : [f]);
  if (!keys.size || keys.has("Tümü")) return all;
  return all.filter(
    (w) =>
      keys.has(w.category) ||
      (keys.has("Sadece Eklediklerim") && w.source === "user") ||
      (keys.has("Tekrar Edilecekler") && w.status === "learning"),
  );
};
const ld = () => {
  try {
    return JSON.parse(localStorage.getItem("efv1")) || {};
  } catch (e) {
    return {};
  }
};
const FO = ["Tümü", "Sadece Eklediklerim", "Tekrar Edilecekler"];

export { D, base, shuf, lab, poolOf, ld, FO };
