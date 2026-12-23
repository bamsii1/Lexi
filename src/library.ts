import { useState,useEffect } from "react";
import { lab } from "./words.ts";
import { Ic, html } from "./ui.ts";
import { poolOf } from "./words.ts";
import { Sel } from "./categories.ts";
function Library({
  all,
  user,
  setUser,
  setProg,
  setSt,
  cats,
  onEdit,
  name,
  setName,
}) {
  const [nm, setNm] = useState(name);
  const [qs, setQs] = useState("");
  const [fc, setFc] = useState("Tümü");
  const [fs, setFs] = useState("Tümü");
  const [bl, setBl] = useState(false);
  const [rv, setRv] = useState({});
  const [conf, setConf] = useState(null);
  const [io, setIo] = useState("");
  const [msg, setMsg] = useState("");
  const sts = ["Tümü", "Kendi Eklediklerim", "Öğrendiklerim", "Zorlandıklarım"];
  const [limit,more]=useState(60);
  useEffect(()=>more(60),[fc,fs,qs]);
  const list = poolOf(all, fc).filter(
    (w) =>
      (fs == "Tümü" ||
        (fs == "Kendi Eklediklerim" && w.source == "user") ||
        (fs == "Öğrendiklerim" && w.status == "mastered") ||
        (fs == "Zorlandıklarım" && w.status == "learning")) &&
      (!qs || (w.en + " " + w.tr).toLowerCase().includes(qs.toLowerCase())),
  );
  const un = all.filter((w) => w.source == "user").length;
  const stat = [
    ["Toplam Kelime", all.length],
    ["Kendi Eklediğin", un],
    ["Hazır kartlar", all.length - un],
    ["Öğrenilenler", all.filter((w) => w.status == "mastered").length],
  ];
  const imp = () => {
    try {
      const j = JSON.parse(io);
      const ids = new Set(user.map((u) => u.id));
      setUser([
        ...user,
        ...(j.user || []).filter((u) => u && u.id && u.en && !ids.has(u.id)),
      ]);
      setProg((p) => ({ ...p, ...(j.prog || {}) }));
      setMsg("İçe aktarıldı ✓");
    } catch (e) {
      setMsg("Geçersiz JSON");
    }
  };
  return html`<div class="p-4 flex flex-col gap-3 fade">
    <div class="grid grid-cols-2 gap-2">
      ${stat.map(
        ([a, b], i) =>
          html`<div
            key=${a}
            class="cd p-3"
            style=${i == 1 ? { borderColor: "var(--ac)", background: "rgba(var(--tone),.12)" } : {}}
          >
            <div class="text-2xl font-bold">${b}</div>
            <div class="text-xs mu">${a}</div>
          </div>`,
      )}
    </div>
    <div class="relative">
      <input
        class="in"
        placeholder="İngilizce veya Türkçe ara…"
        value=${qs}
        onInput=${(e) => setQs(e.target.value)}
      />
    </div>
    <${Sel} all=${all} v=${fc} set=${setFc} cats=${cats} extra=${["Tümü"]} />
    <div class="flex gap-2 overflow-x-auto pb-1">
      ${sts.map((s) => html`<button key=${s} class=${"ch " + (fs == s ? "on" : "")} onClick=${() => setFs(s)}>${s}</button>`)}
    </div>
    <label class="flex items-center justify-between text-sm"
      ><span>Türkçeleri gizle (blur)</span
      ><input
        type="checkbox"
        checked=${bl}
        onChange=${(e) => {
          setBl(e.target.checked);
          setRv({});
        }}
    /></label>
    <div class="text-xs mu">${list.length} kelime</div>
    ${list.slice(0,limit).map(
      (w) =>
        html`<div key=${w.id} class="cd p-3 flex flex-col gap-1">
          <div class="flex justify-between items-start gap-2">
            <div class="min-w-0">
              <div class="font-semibold break-words">
                <span
                  style=${{ color: w.status == "mastered" ? "#22c55e" : w.status == "learning" ? "#f97316" : "var(--mu)" }}
                  >● </span
                >${w.en}
              </div>
              <div
                class=${"text-sm font-semibold " + (bl && !rv[w.id] ? "bl" : "bl sh")}
                style=${{ color: "var(--ac)" }}
                onClick=${() => setRv((r) => ({ ...r, [w.id]: !r[w.id] }))}
              >
                ${w.tr}
              </div>
            </div>
            <div class="flex gap-1 shrink-0">
              <button
                class="ch"
                title="Öğrendim"
                onClick=${() => setSt(w.id, "mastered")}
              >
                <${Ic} n="check" s=${14} /></button
              ><button
                class="ch"
                title="Tekrar listesine ekle"
                onClick=${() => setSt(w.id, "learning")}
              >
                <${Ic} n="rep" s=${14} />
              </button>
              ${
                w.source == "user" &&
                html`<button class="ch" onClick=${() => onEdit(w)}>
                    <${Ic} n="edit" s=${14} /></button
                  ><button
                    class="ch"
                    style=${conf == w.id ? { background: "#dc2626", color: "#fff" } : {}}
                    onClick=${() => {
                      if (conf == w.id) {
                        setUser((u) => u.filter((x) => x.id != w.id));
                        setConf(null);
                      } else setConf(w.id);
                    }}
                  >
                    ${conf == w.id ? "Sil?" : html`<${Ic} n="trash" s=${14} />`}
                  </button>`
              }
            </div>
          </div>
          <div class="ds2">
            ${lab(w.category)}${w.note ? " · " + w.note : ""}
          </div>
        </div>`,
    )}
    ${list.length>limit&&html`<button class="bt" onClick=${()=>more(limit+60)}>Daha fazla göster (${limit} / ${list.length})</button>`}
    <div class="cd p-3 flex flex-col gap-2">
      <div class="font-semibold">Profil</div>
      <input
        class="in"
        placeholder="Adın"
        maxlength="24"
        value=${nm}
        onInput=${(e) => setNm(e.target.value)}
        onBlur=${() => {
          const t = nm.trim();
          if (t) setName(t);
          else setNm(name);
        }}
      />
    </div>
    <div class="cd p-3 flex flex-col gap-2">
      <div class="font-semibold">Veri Yedekleme</div>
      <div class="text-xs mu">
        Dışa aktar, metni kopyalayıp sakla. İçe aktarmak için yapıştırıp butona
        bas.
      </div>
      <textarea
        class="in"
        rows="4"
        value=${io}
        onInput=${(e) => setIo(e.target.value)}
        placeholder="JSON"
      ></textarea>
      <div class="grid grid-cols-2 gap-2">
        <button
          class="bt"
          onClick=${() => {
            const t = JSON.stringify({
              user,
              prog: Object.fromEntries(
                all
                  .filter((w) => w.source != "user" && w.status != "new")
                  .map((w) => [w.id, w.status]),
              ),
            });
            setIo(t);
            try {
              navigator.clipboard.writeText(t).then(
                () => setMsg("Kopyalandı ✓"),
                () => setMsg("Metni elle kopyala"),
              );
            } catch (e) {
              setMsg("Metni elle kopyala");
            }
          }}
        >
          <${Ic} n="dl" s=${16} />Dışa Aktar</button
        ><button class="bt" onClick=${imp}>
          <${Ic} n="ul" s=${16} />İçe Aktar
        </button>
      </div>
      <div class="text-xs mu">${msg}</div>
    </div>
  </div>`;
}

export { Library };
