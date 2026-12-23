import { useRef, useState, useMemo, useEffect } from "react";
import { shuf, lab, poolOf } from "./words.ts";
import { Ic, html } from "./ui.ts";
import { Sel } from "./categories.ts";
function Top({ w, dir, reg, onSwipe }) {
  const [d, setD] = useState<{ x: number; y: number; a: number; f?: number }>({
    x: 0,
    y: 0,
    a: 0,
  });
  const [rev, setRev] = useState(false);
  const [hn, setHn] = useState(0);
  const st = useRef(null);
  const front = dir == "en" ? w.en : w.tr,
    back = dir == "en" ? w.tr : w.en;
  const go = (s) => {
    if (d.f) return;
    setD({ x: s * 520, y: 0, a: 0, f: 1 });
    setTimeout(() => onSwipe(s), 260);
  };
  reg.current = go;
  const dn = (e) => {
    if (d.f) return;
    st.current = {
      x: e.clientX,
      y: e.clientY,
      m: 0,
      b: !!e.target.closest("[data-blur]"),
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };
  const mv = (e) => {
    const s = st.current;
    if (!s) return;
    const dx = e.clientX - s.x,
      dy = e.clientY - s.y;
    if (Math.abs(dx) + Math.abs(dy) > 8) s.m = 1;
    if (s.m) setD({ x: dx, y: dy * 0.3, a: 1 });
  };
  const up = () => {
    const s = st.current;
    if (!s) return;
    st.current = null;
    if (!s.m) {
      if (s.b) setRev((r) => !r);
      setD({ x: 0, y: 0, a: 0 });
      return;
    }
    if (Math.abs(d.x) > 90) go(d.x > 0 ? 1 : -1);
    else setD({ x: 0, y: 0, a: 0 });
  };
  const op = Math.min(Math.abs(d.x) / 100, 1);
  const gl = d.x > 8 ? "34,197,94" : d.x < -8 ? "249,115,22" : "var(--tone)";
  return html`<div
    class="kc absolute inset-0 flex flex-col p-4 select-none"
    style=${{ transform: `translate(${d.x}px,${d.y}px) rotate(${d.x / 18}deg)`, transition: d.a ? "none" : "transform .26s ease, box-shadow .3s ease", touchAction: "none", cursor: "grab", boxShadow: `0 14px 38px rgba(${gl},${(0.16 + op * 0.22).toFixed(2)}), 0 2px 10px rgba(0,0,0,.14)` }}
    onPointerDown=${dn}
    onPointerMove=${mv}
    onPointerUp=${up}
    onPointerCancel=${() => {
      st.current = null;
      setD({ x: 0, y: 0, a: 0 });
    }}
  >
    <div
      class="absolute inset-0 flex items-end justify-center pb-14 pointer-events-none"
      style=${{ borderRadius: "22px", opacity: d.x > 0 ? op : 0, background: "linear-gradient(270deg,rgba(34,197,94,.20) 0%,rgba(34,197,94,.04) 70%)", boxShadow: "inset 0 0 40px rgba(34,197,94,.20)" }}
    >
      <span
        class="sw"
        style=${{ color: "#22c55e", background: "rgba(34,197,94,.16)", borderColor: "rgba(34,197,94,.45)" }}
        ><${Ic} n="check" s=${16} />Biliyorum</span
      >
    </div>
    <div
      class="absolute inset-0 flex items-end justify-center pb-14 pointer-events-none"
      style=${{ borderRadius: "22px", opacity: d.x < 0 ? op : 0, background: "linear-gradient(90deg,rgba(249,115,22,.20) 0%,rgba(249,115,22,.04) 70%)", boxShadow: "inset 0 0 40px rgba(249,115,22,.20)" }}
    >
      <span
        class="sw"
        style=${{ color: "#f97316", background: "rgba(249,115,22,.16)", borderColor: "rgba(249,115,22,.45)" }}
        ><${Ic} n="rep" s=${16} />Tekrar sor</span
      >
    </div>
    <div
      class="flex items-center justify-between gap-2 pb-3"
      style=${{ borderBottom: "1px solid rgba(var(--tone),.12)" }}
    >
      <span
        class="ch on"
        style=${{ maxWidth: "55%", overflow: "hidden", textOverflow: "ellipsis" }}
        >${lab(w.category)}</span
      >
      <div class="flex gap-2">
        <button
          class="ch"
          onPointerDown=${(e) => e.stopPropagation()}
          onClick=${() =>
            setHn((h) => {
              let n = Math.min(h + 1, back.length);
              if (n < back.length && back[n - 1] == " ") n++;
              return n;
            })}
          aria-label="İpucu"
        >
          <${Ic} n="bulb" s=${16} />
        </button>
      </div>
    </div>
    <div
      class="flex-1 flex flex-col items-center justify-center text-center gap-5"
    >
      <div
        class="font-bold break-words"
        style=${{ fontSize: front.length>28?"1.42rem":front.length > 16 ? "1.9rem" : "2.6rem", lineHeight: 1.1 }}
      >
        ${front}
      </div>
      <div
        data-blur
        class=${"bl text-2xl font-semibold " + (rev ? "sh" : "")}
        style=${{ color: "var(--ac)",fontSize:back.length>27?"1.15rem":undefined,overflowWrap:"anywhere" }}
      >
        ${back}
      </div>
      <div class="ds min-h-[2.5rem]">
        ${hn > 0 && !rev ? "İpucu: " + back.slice(0, hn) + (hn < back.length ? " …" : "") : ""}${rev && w.note ? w.note : ""}
      </div>
    </div>
  </div>`;
}

function Cards({ all, dir, setDir, setSt, cats, cs, setCs }) {
  const f = cs.f,
    pos = cs.pos;
  const q = cs.q || all.map((w) => w.id);
  const reg = useRef(null);
  const map = useMemo(
    () => Object.fromEntries(all.map((w) => [w.id, w])),
    [all],
  );
  const build = (nf) =>
    setCs({
      f: nf,
      q: (Array.isArray(nf) && nf.length > 1
        ? shuf(poolOf(all, nf))
        : poolOf(all, nf)
      ).map((w) => w.id),
      pos: 0,
    });
  const cur = map[q[pos]];
  const nx = [map[q[pos + 1]], map[q[pos + 2]]];
  useEffect(() => {
    if (!cur && pos < q.length)
      setCs((c) => ({ ...c, q: c.q || q, pos: c.pos + 1 }));
  });
  const swipe = (s) => {
    setSt(cur.id, s > 0 ? "mastered" : "learning");
    setCs((c) => {
      const qq = c.q || q;
      return { ...c, q: s < 0 ? [...qq, cur.id] : qq, pos: c.pos + 1 };
    });
  };
  const [fp, setFp] = useState(null);
  const swapDir = () => {
    if (fp) return;
    const nd = dir == "en" ? "tr" : "en";
    if (!cur) {
      setDir(nd);
      return;
    }
    setFp("out");
    setTimeout(() => {
      setDir(nd);
      setFp("in");
      setTimeout(() => setFp(null), 360);
    }, 230);
  };
  const mix = () =>
    setCs((c) => {
      const qq = c.q || q;
      return { ...c, q: [...qq.slice(0, c.pos), ...shuf(qq.slice(c.pos))] };
    });
  return html`<div class="p-4 flex flex-col gap-3 fade">
    <div class="flex gap-2 items-center">
      <div class="flex-1" style=${{ minWidth: 0 }}>
        <${Sel} all=${all} v=${f} set=${build} cats=${cats} />
      </div>
      <button class="dp" aria-label="Yön değiştir" onClick=${swapDir}>
        <span>${dir == "en" ? "EN" : "TR"}</span
        ><span
          style=${{ display: "flex", transition: "transform .35s ease", transform: dir == "en" ? "none" : "rotate(180deg)" }}
          ><${Ic} n="swap" s=${14} /></span
        ><span style=${{ opacity: 0.55 }}>${dir == "en" ? "TR" : "EN"}</span>
      </button>
    </div>
    <div>
      <div class="flex justify-between text-xs mu mb-1">
        <span>İlerleme</span
        ><span>${Math.min(pos + (cur ? 1 : 0), q.length)} / ${q.length}</span>
      </div>
      <div class="h-2 rounded-full" style=${{ background: "var(--bd)" }}>
        <div
          class="h-2 rounded-full"
          style=${{ width: (q.length ? Math.min(pos / q.length, 1) * 100 : 0) + "%", background: "var(--ac)", transition: "width .3s" }}
        ></div>
      </div>
    </div>
    <div class="relative" style=${{ height: "380px", margin: "8px 6px 0" }}>
      ${nx[1] && html`<div class="kc absolute inset-0" style=${{ transform: "translateY(20px) scale(.9)", opacity: 0.45 }}></div>`}
      ${nx[0] && html`<div class="kc absolute inset-0" style=${{ transform: "translateY(10px) scale(.95)", opacity: 0.75 }}></div>`}
      ${
        cur
          ? html`<div
              class="absolute inset-0"
              style=${{ perspective: "1100px", pointerEvents: fp ? "none" : "auto" }}
            >
              <div
                class="absolute inset-0"
                style=${{ animation: fp == "out" ? "flOut .23s ease-in forwards" : fp == "in" ? "flIn .34s cubic-bezier(.2,.8,.2,1) both" : "none" }}
              >
                <${Top}
                  key=${cur.id + "-" + pos + "-" + dir}
                  w=${cur}
                  dir=${dir}
                  reg=${reg}
                  onSwipe=${swipe}
                />
              </div>
            </div>`
          : html`<div
              class="kc absolute inset-0 flex flex-col items-center justify-center gap-4 text-center p-6"
            >
              <div class="text-3xl">🎉</div>
              <div class="font-semibold">
                ${q.length ? "Deste bitti!" : "Bu filtrede kelime yok."}
              </div>
              <button class="bt pr" onClick=${() => build(f)}>
                Baştan başla
              </button>
            </div>`
      }
    </div>
    <div class="grid grid-cols-2 gap-3 mt-3">
      <button
        class="bt"
        style=${{ borderColor: "#f97316", color: "#f97316" }}
        disabled=${!cur || !!fp}
        onClick=${() => reg.current && reg.current(-1)}
      >
        <${Ic} n="left" />Tekrar Et
      </button>
      <button
        class="bt"
        style=${{ borderColor: "#22c55e", color: "#22c55e" }}
        disabled=${!cur || !!fp}
        onClick=${() => reg.current && reg.current(1)}
      >
        Biliyorum / Geç<${Ic} n="right" />
      </button>
    </div>
    <button
      class="bt mx-auto"
      style=${{ padding: ".5rem 1rem", fontSize: "14px" }}
      disabled=${!cur || !!fp}
      onClick=${mix}
    >
      <${Ic} n="shuf" s=${16} />Kelimeleri Karıştır
    </button>
  </div>`;
}

export { Cards };
