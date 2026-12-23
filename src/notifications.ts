import { useState,useEffect } from "react";
import { Ic, html } from "./ui.ts";
import { LN, ask, chan, nmsg, mkN, NP, npool } from "./platform.ts";
function NPanel({ nt, setNt, msg, all, name, onClose }) {
  const [demo,show]=useState(0)
  useEffect(()=>{if(!demo)return;const t=setTimeout(()=>show(0),6000);return ()=>clearTimeout(t)},[demo])
  const [lm, setLm] = useState("");
  const tog = async () => {
    if (nt.on) {
      setNt({ ...nt, on: false });
      return;
    }
    const r = await ask();
    if (r == "na") {
      setLm(nmsg("na"));
      return;
    }
    if (r != "ok") {
      setLm(nmsg("denied"));
      return;
    }
    setLm("");
    setNt({ ...nt, on: true });
  };
  const test = async () => {
    if(!LN()){show(Date.now());return}
    const r = await ask();
    if (r != "ok") {
      setLm(nmsg(r == "na" ? "na" : "denied"));
      return;
    }
    const L = LN();
    const pl = npool(all, nt.pool);
    if (!pl.length) {
      setLm(nmsg("empty"));
      return;
    }
    await chan(L);
    try {
      await L.schedule({
        notifications: [
          mkN(
            9999,
            pl[Math.floor(Math.random() * pl.length)],
            Date.now() + 5000,
            name,nt.answers!==false,
          ),
        ],
      });
      setLm("5 saniye içinde test bildirimi gelecek.");
    } catch (e) {
      setLm("Test bildirimi gönderilemedi.");
    }
  };
  const hs = [...Array(24).keys()];
  const num = (k) => (e) => setNt({ ...nt, [k]: Number(e.target.value) });
  return html`<div
    class="absolute inset-0 z-20 flex items-end"
    style=${{ background: "rgba(0,0,0,.55)" }}
    onClick=${onClose}
  >
    ${demo>0&&html`<div role="status" class="popupDemo" onClick=${e=>e.stopPropagation()}><div class="popupHead"><${Ic} n="bell" s=${17}/> Lexi <span>· şimdi</span><button aria-label="Örneği kapat" onClick=${()=>show(0)}>✕</button></div><b>${nt.answers===false?'Hatırladın mı?':'journey'}</b><div>${nt.answers===false?'journey':'yolculuk'}</div></div>`}
    <div
      class="cd w-full p-4 flex flex-col gap-3 fade"
      style=${{ borderRadius: "22px 22px 0 0",maxHeight:"95%",overflowY:"auto" }}
      onClick=${(e) => e.stopPropagation()}
    >
      <div class="flex items-center justify-between">
        <div class="font-bold text-lg">Hatırlatma bildirimleri</div>
        <button class="ch" onClick=${onClose}>Kapat</button>
      </div>
      <div class="flex items-center justify-between gap-3">
        <div>
          <div class="font-semibold">Bildirimleri aç</div>
          <div class="text-xs mu">
            Seçtiğin saatlerde kelime hatırlatmaları al.
          </div>
        </div>
        <button
          class=${"tg " + (nt.on ? "on" : "")}
          aria-label="Bildirimleri aç/kapat"
          onClick=${tog}
        ></button>
      </div>
      <label class="text-sm font-semibold"
        >Bildirim içeriği</label>
      <div class="modes">${[true,false].map(a=>html`<button key=${String(a)} aria-pressed=${(nt.answers!==false)===a} onClick=${()=>setNt({...nt,answers:a})}>${a?'Kelime ve anlam':'Sadece kelime'}</button>`)}</div>
      <div class="noticeDemo" aria-live="polite"><div><${Ic} n="bell" s=${16}/>Lexi <span>Önizleme</span></div><b>${nt.answers===false?'Hatırladın mı?':'journey'}</b><span>${nt.answers===false?'journey':'yolculuk'}</span></div>
      <label class="text-sm font-semibold">Sıklık<select
          class="in mt-1"
          value=${nt.every}
          onChange=${num("every")}
        >
          ${[
            [1, "Her saat"],
            [2, "2 saatte bir"],
            [3, "3 saatte bir"],
            [4, "4 saatte bir"],
            [6, "6 saatte bir"],
            [12, "12 saatte bir"],
          ].map(([v, l]) => html`<option key=${v} value=${v}>${l}</option>`)}
        </select></label
      >
      <div class="grid grid-cols-2 gap-2">
        <label class="text-sm font-semibold"
          >Sessiz saat başlangıcı<select
            class="in mt-1"
            value=${nt.qs}
            onChange=${num("qs")}
          >
            ${hs.map((h) => html`<option key=${h} value=${h}>${String(h).padStart(2, "0")}:00</option>`)}
          </select></label
        >
        <label class="text-sm font-semibold"
          >Sessiz saat bitişi<select
            class="in mt-1"
            value=${nt.qe}
            onChange=${num("qe")}
          >
            ${hs.map((h) => html`<option key=${h} value=${h}>${String(h).padStart(2, "0")}:00</option>`)}
          </select></label
        >
      </div>
      <label class="text-sm font-semibold"
        >Kelime havuzu<select
          class="in mt-1"
          value=${nt.pool}
          onChange=${(e) => setNt({ ...nt, pool: e.target.value })}
        >
          ${NP.map((p) => html`<option key=${p} value=${p}>${p}</option>`)}
        </select></label
      >
      <button class="bt" onClick=${test}>
        <${Ic} n="bell" s=${16} />${LN()?"Test bildirimi gönder":"Örnek bildirimi göster"}
      </button>
      <div class="text-xs mu min-h-[1.2rem]">${lm || nmsg(msg)}</div>
    </div>
  </div>`;
}

export { NPanel };
