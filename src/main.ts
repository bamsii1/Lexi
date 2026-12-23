import { useRef, useState, useMemo, useEffect } from "react";
import { Settings } from "./settings.ts";
import { catalog, ld, levelWords } from "./words.ts";
import { Ic, html } from "./ui.ts";
import { LN, syncW, plan } from "./platform.ts";
import { Cards } from "./cards.ts";
import { Library } from "./library.ts";
import { Add } from "./add.ts";
import { Quiz } from "./quiz.ts";
import { NPanel } from "./notifications.ts";
import { Intro, Splash } from "./welcome.ts";
import "./style.css";
import { createRoot } from "react-dom/client";
function App() {
  const [s0] = useState(ld);
  const [user, setUser] = useState(s0.user || []);
  const [prog, setProg] = useState(s0.prog || {});
  const [theme, setTheme] = useState(s0.theme || "dark");
  const [palette, setPalette] = useState(s0.palette || "mor");
  const [widget,setWidget]=useState(s0.widget||{direction:"en",shade:"mor",blur:true});
  const [settings, openSettings] = useState(false);
  const [dir, setDir] = useState(s0.dir || "en");
  const [tab, setTab] = useState("cards");
  const [edit, setEdit] = useState(null);
  const [cs, setCs] = useState(()=>{
 const state=s0.cs||{f:"Tümü",q:null,pos:0}
 if(!state.q||s0.expanded)return state
 const groups=new Set(Array.isArray(state.f)?state.f:[state.f])
 const known=new Set(state.q)
 const additions=levelWords.filter(w=>w.id.startsWith('lx_')&&!known.has(w.id)&&(groups.has('Tümü')||groups.has(w.category)))
 return {...state,q:state.q.concat(additions.map(w=>w.id))}
});
  const [nt, setNt] = useState(
    s0.nt || { on: false, every: 3, qs: 23, qe: 8, pool: "Tümü" },
  );
  const [nOpen, setNOpen] = useState(false);
  const [nMsg, setNMsg] = useState("");
  const allRef = useRef([]);
  const [name, setName] = useState(s0.name || "");
  const [wd, setWd] = useState(false);
  const openRef = useRef(null);
  useEffect(() => {
    try {
      localStorage.setItem(
        "efv1",
        JSON.stringify({ expanded:true,user, prog, theme, palette, widget, dir, cs, nt, name }),
      );
    } catch (e) {}
  }, [user, prog, theme, palette, widget, dir, cs, nt, name]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.palette = palette;
  }, [theme, palette]);
  const all = useMemo(() => catalog(user, prog), [user, prog]);
  const cats = useMemo(() => [...new Set(all.map((w) => w.category))], [all]);
  allRef.current = all;
  openRef.current = (wid) => {
    const a = allRef.current;
    const i = a.findIndex((w) => w.id == wid);
    if (i < 0) return;
    const ids = a.map((w) => w.id);
    setCs({ f: "Tümü", q: [...ids.slice(i), ...ids.slice(0, i)], pos: 0 });
    setDir("en");
    setNOpen(false);
    setTab("cards");
  };
  useEffect(() => {
    const L = LN();
    let h = null;
    try {
      if (L && L.addListener) {
        const p = L.addListener("localNotificationActionPerformed", (ev) => {
          try {
            const x = ev && ev.notification && ev.notification.extra;
            if (x && x.wid && openRef.current) openRef.current(x.wid);
          } catch (e) {}
        });
        Promise.resolve(p)
          .then((r) => {
            h = r;
          })
          .catch(() => {});
      }
    } catch (e) {}
    return () => {
      try {
        h && h.remove && h.remove();
      } catch (e) {}
    };
  }, []);
  useEffect(() => {
    let ok = true;
    plan(allRef.current, nt, name).then((r) => {
      if (ok) setNMsg(r);
    });
    return () => {
      ok = false;
    };
  }, [JSON.stringify(nt), user.length, name]);
  useEffect(() => {
    syncW(allRef.current, false,widget);
  }, [user.length,widget]);
  useEffect(() => {
    const f = () => {
      if (!document.hidden) return;
      if (nt.on) plan(allRef.current, nt, name);
      syncW(allRef.current, false,widget);
    };
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, [JSON.stringify(nt), name,widget]);
  const setSt = (id, s) =>
    id[0] == "u"
      ? setUser((u) => u.map((x) => (x.id == id ? { ...x, status: s } : x)))
      : setProg((p) => ({ ...p, [id]: s }));
  const T = [
    ["cards", "Kartlar", "cards"],
    ["lib", "Kütüphane", "book"],
    ["add", "Ekle", "plus"],
    ["quiz", "Test", "quiz"],
  ];
  if (!name) return html`<${Intro} onName=${setName} />`;
  return html`<div
    class="h-full relative flex flex-col max-w-[430px] mx-auto"
    style=${{ borderLeft: "1px solid var(--bd)", borderRight: "1px solid var(--bd)" }}
  >
    <header class="flex items-center justify-between px-4 py-3">
      <div class="font-bold text-lg flex items-center"><img class="lexlogo" src="/icons/mark.png" alt=""/>
        <span style=${{ color: "var(--ac)" }}>Le</span>xi
      </div>
      <div class="flex gap-2">
        <button
          class="ch"
          aria-label="Bildirimler"
          style=${{ color: nt.on ? "var(--ac)" : "inherit" }}
          onClick=${() => setNOpen(true)}
        >
          <${Ic} n="bell" s=${18} /></button
        ><button
          class="ch"
          aria-label="Ayarlar"
          onClick=${() => openSettings(true)}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 6h4m4 0h10M3 12h11m4 0h3M3 18h5m4 0h9"/><circle cx="9" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/></svg>
        </button>
      </div>
    </header>
${
  settings &&
  html`<${Settings} widget=${widget} setWidget=${setWidget} theme=${theme} setTheme=${setTheme} palette=${palette} setPalette=${setPalette} close=${() => openSettings(false)} notify=${() => {
    openSettings(false);
    setNOpen(true);
  }}/>`
}
    <main class="flex-1 overflow-y-auto overflow-x-hidden">
      ${tab == "cards" && html`<${Cards} all=${all} dir=${dir} setDir=${setDir} setSt=${setSt} cats=${cats} cs=${cs} setCs=${setCs} />`}
      ${
        tab == "lib" &&
        html`<${Library}
          all=${all}
          user=${user}
          setUser=${setUser}
          setProg=${setProg}
          setSt=${setSt}
          cats=${cats}
          name=${name}
          setName=${setName}
          onEdit=${(w) => {
            setEdit(w);
            setTab("add");
          }}
        />`
      }
      ${tab == "add" && html`<${Add} all=${all} user=${user} setUser=${setUser} cats=${cats} edit=${edit} setEdit=${setEdit} />`}
      ${tab == "quiz" && html`<${Quiz} all=${all} setSt=${setSt} cats=${cats} />`}
    </main>
    <nav
      class="grid grid-cols-4"
      style=${{ borderTop: "1px solid var(--bd)", background: "var(--cd)" }}
    >
      ${T.map(([k, l, i]) => html`<button key=${k} onClick=${() => setTab(k)} class="flex flex-col items-center gap-1 py-3 text-xs" style=${{ color: tab == k ? "var(--ac)" : "var(--mu)", background: "none", border: 0 }}><${Ic} n=${i} s=${22} />${l}</button>`)}
    </nav>
    ${nOpen && html`<${NPanel} nt=${nt} setNt=${setNt} msg=${nMsg} all=${all} name=${name} onClose=${() => setNOpen(false)} />`}${!wd && html`<${Splash} name=${name} onDone=${() => setWd(true)} />`}
  </div>`;
}
createRoot(document.getElementById("root")).render(html`<${App} />`);
