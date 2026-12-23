import { shuf } from "./words.ts";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
const android = Capacitor.getPlatform() === "android";
const widget = registerPlugin<{
  setWords(options: {
    words: { en: string; tr: string; n: string }[];
    refresh: boolean; direction:string; shade:string; blur:boolean;
  }): Promise<void>;
}>("LexiWidget");
const LN = () => (android ? LocalNotifications : null);
const syncW = (all, rf, prefs) => {
  const W = android ? widget : null;
  if (!W) return;
  let l = all.filter((w) => w.status != "mastered");
  if (!l.length) l = all;
  try {
    Promise.resolve(
      W.setWords({
        words: l.map((w) => ({ en: w.en, tr: w.tr, n: w.note || "" })),
        refresh: rf, ...prefs,
      }),
    ).catch(() => {});
  } catch (e) {}
};
const TT = [
  "Bunun Türkçesi nedir?",
  "Hatırladın mı?",
  "Bu kelimeyi biliyor musun?",
  "Anlamı aklında mı?",
  "Küçük bir tekrar zamanı",
  "Bunu hatırlıyor musun?",
];
const NP = ["Tümü", "Öğrenilmeyenler", "Kendi Eklediklerim", "Zorlandıklarım"];
const npool = (all, p) =>
  all.filter(
    (w) =>
      p == "Tümü" ||
      (p == "Öğrenilmeyenler" && w.status != "mastered") ||
      (p == "Kendi Eklediklerim" && w.source == "user") ||
      (p == "Zorlandıklarım" && w.status == "learning"),
  );
const ttl = (nm) => {
  const b = TT[Math.floor(Math.random() * TT.length)];
  return nm && Math.random() < 0.5
    ? nm + ", " + b[0].toLocaleLowerCase("tr-TR") + b.slice(1)
    : b;
};
const mkN = (id, w, t, nm, answers=true) => ({
  id,
  title: answers ? w.en : ttl(nm),
  body: answers ? w.tr : w.en,
  extra: { wid: w.id },
  smallIcon: "ic_stat_lexi",
  iconColor: "#8b5cf6",
  channelId: "lexi_words_v3",
  schedule: { at: new Date(t), allowWhileIdle: true },
});
async function ask() {
  const L = LN();
  if (!L) return "na";
  try {
    let p = await L.checkPermissions();
    if (p.display !== "granted") p = await L.requestPermissions();
    return p.display === "granted" ? "ok" : "denied";
  } catch (e) {
    return "err";
  }
}
async function chan(L) {
  try {
    await L.createChannel({
      id: "lexi_words_v3",
      name: "Kelime hatırlatmaları",
      importance: 4,
      visibility: 0,
    });
  } catch (e) {}
}
let jobs=Promise.resolve("")
function plan(all,nt,name){
 jobs=jobs.then(()=>scheduleWords(all,nt,name))
 return jobs
}
async function scheduleWords(all, nt, name) {
  const L = LN();
  if (!L) return "na";
  try {
    const pe = await L.getPending();
    const stamp=JSON.stringify([nt.every,nt.qs,nt.qe,nt.pool,nt.answers!==false])
    const due=Number(localStorage.getItem("lexiNext"))
    const keep=nt.on && localStorage.getItem("lexiSchedule")===stamp && due>Date.now() && (pe.notifications||[]).some(n=>n.id===1)
    const ids = (pe.notifications || [])
      .filter((n) => n.id < 1000)
      .map((n) => ({ id: n.id }));
    if (ids.length) await L.cancel({ notifications: ids });
    localStorage.removeItem("lexiNext");
    if (!nt.on) return "off";
    const p = await L.checkPermissions();
    if (p.display !== "granted") return "denied";
    const pool = npool(all, nt.pool);
    if (!pool.length) return "empty";
    await chan(L);
    const step = nt.every * 3600000,
      quiet = (h) =>
        nt.qs == nt.qe
          ? false
          : nt.qs > nt.qe
            ? h >= nt.qs || h < nt.qe
            : h >= nt.qs && h < nt.qe;
    let t = keep?due:Date.now() + step,
      bag = [],
      g = 0;
    const out = [];
    while (out.length < 60 && g++ < 5000) {
      if (quiet(new Date(t).getHours())) {
        t += 1800000;
        continue;
      }
      if (!bag.length) bag = shuf(pool);
      out.push(mkN(out.length + 1, bag.pop(), t, name,nt.answers!==false));
      t += step;
    }
    await L.schedule({ notifications: out });
    localStorage.setItem("lexiSchedule",stamp)
    localStorage.setItem("lexiNext",String(out[0].schedule.at.getTime()))
    return "ok:" + out.length;
  } catch (e) {
    return "err:" + ((e && e.message) || e);
  }
}
const nmsg = (r) =>
  r == "na"
    ? "Bildirimler yalnızca Android uygulamasında (APK) çalışır."
    : r == "denied"
      ? "Bildirim izni yok. Telefon ayarlarından Lexi için bildirimlere izin ver."
      : r == "empty"
        ? "Seçili havuzda kelime yok."
        : (r || "").startsWith("ok:")
          ? r.slice(3) +
            " bildirim planlandı. Uygulamayı arada açtıkça liste yenilenir."
          : (r || "").startsWith("err")
            ? "Bir sorun oldu: " + r.slice(4)
            : "";

export { LN, syncW, plan, ask, chan, nmsg, mkN, NP, npool };
