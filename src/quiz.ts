import { useState } from "react";
import { shuf, lab, poolOf } from "./words.ts";
import { Ic, html } from "./ui.ts";
import { Sel } from "./categories.ts";
function Quiz({ all, setSt, cats }) {
  const [pf, setPf] = useState("Tümü");
  const [z, setZ] = useState(null);

  const mk = (w) => {
    const options = new Set<string>();
    for (const x of [...shuf(poolOf(all, pf)), ...shuf(all)]) {
      if (x.tr !== w.tr && x.en.toLowerCase() !== w.en.toLowerCase())
        options.add(x.tr);
      if (options.size === 3) break;
    }
    return shuf([...options, w.tr]);
  };
  const start = (l) => {
    const qs = shuf(l).slice(0, 10);
    if (qs.length)
      setZ({
        qs,
        i: 0,
        sc: 0,
        wr: [],
        sel: null,
        opts: mk(qs[0]),
        done: false,
      });
  };
  if (!z)
    return html`<div class="p-4 flex flex-col gap-3 fade">
      <div class="font-semibold">Mini Test</div>
      <div class="text-sm mu">
        Havuzu seç, 10 soruluk 4 şıklı test başlasın.
      </div>
      <${Sel}
        all=${all}
        v=${pf}
        set=${setPf}
        cats=${cats}
        extra=${["Tümü", "Sadece Eklediklerim", "Tekrar Edilecekler"]}
      />
      <div class="text-xs mu">${poolOf(all, pf).length} kelime</div>
      <button
        class="bt pr"
        disabled=${!poolOf(all, pf).length}
        onClick=${() => start(poolOf(all, pf))}
      >
        Testi Başlat
      </button>
    </div>`;
  if (z.done)
    return html`<div
      class="p-4 flex flex-col gap-4 items-center text-center fade"
    >
      <div class="text-5xl mt-6">
        ${z.sc >= z.qs.length * 0.7 ? "🎉" : "💪"}
      </div>
      <div class="text-3xl font-bold">${z.sc} / ${z.qs.length}</div>
      <div class="text-sm mu">Yanlış bilinenler Tekrar listesine eklendi.</div>
      ${z.wr.length > 0 && html`<button class="bt pr w-full" onClick=${() => start(z.wr)}>Yanlışları Tekrarla (${z.wr.length})</button>`}
      <button class="bt w-full" onClick=${() => setZ(null)}>Yeni Test</button>
    </div>`;
  const w = z.qs[z.i];
  const pick = (o) => {
    if (z.sel != null) return;
    const c = o == w.tr;
    if (!c) setSt(w.id, "learning");
    setZ({ ...z, sel: o, sc: z.sc + (c ? 1 : 0), wr: c ? z.wr : [...z.wr, w] });
  };
  const nx = () =>
    z.i + 1 >= z.qs.length
      ? setZ({ ...z, done: true })
      : setZ({ ...z, i: z.i + 1, sel: null, opts: mk(z.qs[z.i + 1]) });
  return html`<div class="p-4 flex flex-col gap-3 fade">
    <div class="flex justify-between text-xs mu">
      <span>Soru ${z.i + 1} / ${z.qs.length}</span><span>Skor ${z.sc}</span>
    </div>
    <div class="cd p-6 text-center">
      <div class="text-xs mu mb-2">${lab(w.category)}</div>
      <div class="text-3xl font-bold break-words">${w.en}</div>
    </div>
    ${z.opts.map((o) => {
      const c = o == w.tr;
      const s =
        z.sel == null
          ? {}
          : c
            ? { background: "#16a34a", color: "#fff", borderColor: "#16a34a" }
            : o == z.sel
              ? { background: "#dc2626", color: "#fff", borderColor: "#dc2626" }
              : { opacity: 0.5 };
      return html`<button
        key=${o}
        class="bt"
        style=${{ ...s, justifyContent: "flex-start", textAlign: "left" }}
        onClick=${() => pick(o)}
      >
        ${o}
      </button>`;
    })}
    ${z.sel != null && html`<button class="bt pr" onClick=${nx}>${z.i + 1 >= z.qs.length ? "Bitir" : "Sonraki"}<${Ic} n="right" s=${18} /></button>`}
  </div>`;
}

export { Quiz };
