import { useRef, useEffect, useState } from "react";
import { html, Ic } from "./ui.ts";
const colors = [
  ["mor", "Mor", "#9363fc"],
  ["mavi", "Mavi", "#438cff"],
  ["siyah", "Siyah", "#09090b"],
  ["yesil", "Zümrüt", "#14b887"],
  ["mercan", "Mercan", "#fa6e69"],
  ["pembe", "Gül", "#dc579e"],
];
export function Settings({
  theme,
  setTheme,
  palette,
  setPalette,
  close,
  notify,widget,setWidget,
}) {
  const [tab,tabTo]=useState<boolean>(false)
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return html`<div class="lxwrap"><dialog class="lxbox prefs" aria-label="Ayarlar" ref=${ref} onCancel=${close} onClick=${(
    e,
  ) => {
    if (e.target === ref.current) close();
  }}>
 <section><div class="lxhead"><h2>Ayarlar</h2><button aria-label="Kapat" onClick=${close}>✕</button></div>
 <div class="modes"><button aria-pressed=${!tab} onClick=${()=>tabTo(false)}>Uygulama</button><button aria-pressed=${tab===true} onClick=${()=>tabTo(true)}>Widget</button></div>
 <div class="lxlist" key=${String(tab)}>
 ${tab?html`<${WidgetPanel} prefs=${widget} save=${setWidget}/>`:html`
 <div class="sample kc"><div>Lexi <span> A1 </span></div><b>hello</b><small>merhaba</small></div>
 <h3>Görünüm</h3><div class="modes">${["light", "dark"].map((t) => html`<button key=${t} aria-pressed=${theme === t} onClick=${() => setTheme(t)}><${Ic} n=${t === "dark" ? "moon" : "sun"} s=${17}/>${t === "dark" ? "Koyu" : "Açık"}</button>`)}</div>
 <h3>Renk teması</h3><div class="tiers">${colors.map(([id, name, c]) => html`<button key=${id} class="swatch" aria-pressed=${palette === id} onClick=${() => setPalette(id)}><i style=${{ background: c }}>${palette === id ? "✓" : ""}</i>${name}</button>`)}</div>
 <button class="bt alerts" onClick=${notify}><${Ic} n="bell" s=${19}/>Bildirim ayarları<span>›</span></button>
 <details class="text-sm p-3"><summary>Kelime kaynakları</summary><p>Ek liste CC BY-SA 4.0 • EnglishPractice (recepyagmur), CEFR-J Wordlist 1.5 (Yukio Tono), Octanove Labs C1/C2 1.0, Vikisözlük katkıcıları. Anlamlar kısaltıldı ve C2 çevirileri eklendi. Seviyeler yaklaşık çalışma etiketleridir.</p><a href="https://github.com/recepyagmur/EnglishPractice/tree/main/app/content/vocab">Kaynak</a> · <a href="https://github.com/openlanguageprofiles/olp-en-cefrj">Seviyeler</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">Lisans</a></details>
 `} </div><div class="applybar"><button class="bt pr" onClick=${close}>Tamam</button></div></section></dialog></div>`;
}

const shades=[["mor", "Mor", "#211b35", "#bf9fff"], ["mavi", "Mavi", "#10243c", "#83c5ff"], ["siyah", "Siyah", "#090909", "#dedede"], ["yesil", "Zümrüt", "#102d28", "#75e3c1"], ["mercan", "Mercan", "#361f21", "#ffa192"], ["pembe", "Gül", "#33192b", "#ff9acb"]];
function WidgetPanel({prefs,save}){
 const [size,resize]=useState(2),[shown,reveal]=useState(false),[index,next]=useState(0)
 const {shade,direction,blur}=prefs
 const [, ,bg,accent]=shades.find(x=>x[0]===shade)||shades[0]
 const words=[['journey','yolculuk','İsim'],['discover','keşfetmek','Fiil'],['quiet','sessiz','Sıfat']]
 const pair=words[index],tr=direction==='tr'
 return html`<div class="wp">
 <div class="wstage">
 <div class=${'demo size'+size} style=${{background:bg,'--accent':accent}}>
 <strong>${pair[tr?1:0]}</strong>
 <button class="answer" aria-label=${blur&&!shown?'Yanıtı göster':'Yanıtı gizle'} onClick=${()=>reveal(!shown)}><span class=${blur&&!shown?'mist':''}>${pair[tr?0:1]}</span></button>
 ${size===2&&!(tr&&blur&&!shown)&&html`<small>${pair[2]}</small>`}
 <button class="refresh" aria-label="Sonraki kelime" onClick=${()=>{next((index+1)%words.length);reveal(false)}}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 11a8 8 0 1 0-1 5M20 4v7h-7"/></svg></button>
 </div></div>
 <div class="modes">${['Mini','Kompakt','Büyük'].map((n,i)=>html`<button key=${n} aria-pressed=${size===i} onClick=${()=>resize(i)}>${n}</button>`)}</div>
 <p>Önizleme boyutu. Gerçek boyutu ana ekranda widget’a basılı tutup kenarlarından ayarla.</p>
 <h3>Dil yönü</h3>
 <div class="modes">${['en','tr'].map(d=>html`<button key=${d} aria-pressed=${direction===d} onClick=${()=>{save({...prefs,direction:d});reveal(false)}}>${d==='en'?'EN → TR':'TR → EN'}</button>`)}</div>
 <button role="switch" aria-checked=${blur} class="wswitch" onClick=${()=>{save({...prefs,blur:!blur});reveal(false)}}>Yanıtı puslu göster<span class=${blur?'tg on':'tg'}></span></button>
 <p>Yanıtı açmak veya gizlemek için ikinci satıra dokun.</p>
 <h3>Widget rengi</h3>
 <div class="tiers">${shades.map(([id,name,b,c])=>html`<button key=${id} class="swatch" aria-pressed=${shade===id} onClick=${()=>save({...prefs,shade:id})}><i style=${{background:b,color:c,border:'2px solid '+c}}>${shade===id?'✓':''}</i>${name}</button>`)}</div>
 <p>Bu renk uygulamanın temasından bağımsızdır.</p></div>`
}
