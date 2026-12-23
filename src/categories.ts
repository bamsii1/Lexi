import { useRef, useState } from "react";
import { D, poolOf, FO } from "./words.ts";
import { html } from "./ui.ts";
import { levels } from "./levels.ts";
const topics = [
  ["Yemek ve pişirme", "M4 3v6a3 3 0 006 0V3M7 3v18M19 21V3q-5 2-5 11h5"],
  [
    "Aile ve kişilik",
    "M9 4a3 3 0 100 6 3 3 0 100-6M2 20a7 7 0 0114 0M16 4a3 3 0 010 6M17 14q5 1 5 6",
  ],
  [
    "Para ve güçlü sıfatlar",
    "M20 7H5a2 2 0 010-4h12v4M3 5v13q0 2 2 2h15V7M21 11h-6v5h6z",
  ],
  [
    "Ulaşım ve kelime grupları",
    "M4 16V6q0-3 4-3h8q4 0 4 3v10q0 2-2 2H6q-2 0-2-2M4 11h16M8 14h1m6 0h1M7 18l-2 3m12-3 2 3",
  ],
  [
    "Telefon ve -ed / -ing sıfatları",
    "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2",
  ],
  [
    "Spor ve ilişkiler",
    "M12 21S2 14 2 8a5.5 5.5 0 0110-3 5.5 5.5 0 0110 3q0 6-10 13M5 11h4l2-3 2 6 2-3h4",
  ],
  [
    "Sinema ve vücut",
    "M3 8h18v12H3zM3 8L2 4l18-3 1 4zM7 4l3 3m4-4 3 3M10 12l5 2-5 3z",
  ],
  ["Eğitim ve evler", "M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"],
  ["İş ve kelime türetme", "M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3"],
  ["Elektronik ve birleşik isimler", "M3 4h18v13H3zM12 17v4M8 21h8"],
  ["Yemek ve pişirme", null],
  ["Vücut", "M12 2a2 2 0 100 4 2 2 0 100-4M3 8l9 2 9-2M12 10v4l-5 8m5-8 5 8"],
  ["Genel tekrar", "M4 10a8 8 0 111 7M4 4v6h6M12 7v5l3 2"],
  ["Düzensiz fiiller", "M4 5h16M4 12h9M4 19h6M15 17l2 2 5-6"],
];
const topicKeys = D.split("\n")
  .filter((x) => x.startsWith("#"))
  .map((x) => x.replace(/^#!?/, ""));
const foldLex = (s) =>
  String(s)
    .toLowerCase()
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
function Sel({ v, set, cats, extra = FO, all, adding = false }) {
  const box = useRef(null),
    listRef = useRef(null),
    [q, Q] = useState("");
  const icon = (d, n = 20) =>
    html`<svg
      width=${n}
      height=${n}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d=${d} />
    </svg>`;
  const grid = "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z";
  const names = {
    Tümü: "Tüm kelimeler",
    "Sadece Eklediklerim": "Eklediklerim",
    "Tekrar Edilecekler": "Tekrar listem",
    __new: "Yeni kategori",
  };
  const title = (k) =>
    topics[topicKeys.indexOf(k)]?.[0] ||
    (extra.includes(k) || (adding && k === "__new") ? names[k] : k);
  const current = (v === "Tümü" ? [] : Array.isArray(v) ? v : [v]) as string[];
  const [draft, change] = useState<string[]>([]);
  const summary = adding
    ? title(v)
    : !current.length
      ? "Tüm kelimeler"
      : current.length === 1
        ? title(current[0])
        : current.every((x) => levels.includes(x))
          ? current.join(" + ")
          : current.length + " kategori";
  const result = poolOf(all, draft);
  const query = foldLex(q);
  const groups = [
    [adding ? "Oluştur" : "Hızlı seçim", extra],
    ["Seviyeler", levels],
    [
      "Kategorilerim",
      cats.filter((k) => !topicKeys.includes(k) && !levels.includes(k)),
    ],
    [
      "Üniteler",
      cats.filter((k) => topicKeys.includes(k) && topicKeys.indexOf(k) < 10),
    ],
    ["Ek çalışmalar", cats.filter((k) => topicKeys.indexOf(k) >= 10)],
  ]
    .map(([h, ks]) => [
      h,
      ks.filter(
        (k) => foldLex(title(k) + " " + k).includes(query) || k === "__new",
      ),
    ])
    .filter((g) => g[1].length);
  const pick = (k) => {
    if (!adding) {
      change((prev) =>
        k === "Tümü"
          ? []
          : prev.includes(k)
            ? prev.filter((x) => x !== k)
            : [...prev, k],
      );
      return;
    }
    box.current.close();
    if (k !== v) set(k);
  };
  const row = (k) => {
    const i = topicKeys.indexOf(k),
      active = adding
        ? k === v
        : k === "Tümü"
          ? !draft.length
          : draft.includes(k),
      create = k === "__new",
      count = create
        ? 0
        : extra.includes(k)
          ? poolOf(all, k).length
          : all.filter((w) => w.category === k).length;
    const symbol = create
      ? "M12 4v16M4 12h16"
      : k === "Tekrar Edilecekler"
        ? topics[12][1]
        : k === "Tümü"
          ? grid
          : i === 10
            ? topics[0][1]
            : topics[i]?.[1] || "M5 3h14v18l-7-5-7 5z";
    const tint = ["#fc9064", "#e58cbd", "#4bc9ac", "#77adff", "#ab98ff"][
      i < 0 ? 4 : i % 5
    ];
    return html`<button
      type="button"
      class=${levels.includes(k) ? "lxrow tier" : "lxrow"}
      key=${k}
      aria-pressed=${active}
      title=${k}
      onClick=${() => pick(k)}
    >
      ${!levels.includes(k) && html`<span class="lxpic" style=${{ "--t": tint }}>${icon(symbol)}</span>`}
      <span class="lxcopy"
        ><b>${title(k)}</b
        >${!create && html`<small>${i >= 0 ? (i < 10 ? k.split(" ")[0] : i < 12 ? "Kelime bankası" : i === 12 ? "9 ve 10" : "V1 / V2 / V3") + " · " : ""}${count} kelime</small>`}</span
      >
      ${!create && html`<span class="lxradio">${active && icon("M5 12l4 4L19 6", 16)}</span>`}
    </button>`;
  };
  return html`<div class="lxwrap">
    <button
      type="button"
      class="lxtrigger"
      aria-haspopup="dialog"
      aria-label=${"Kategori seç: " + summary}
      onClick=${() => {
        Q("");
        change(current);
        box.current.showModal();
        listRef.current.scrollTop = 0;
      }}
    >
      ${icon(grid, 18)}<span>${summary}</span>${icon("M6 9l6 6 6-6", 17)}
    </button>
    <dialog
      ref=${box}
      class="lxbox"
      aria-label="Kategori seç"
      onClick=${(e) => {
        if (e.target === box.current) box.current.close();
      }}
    >
      <section>
        <div class="lxhead">
          <h2>Kategori seç</h2>
          <button
            type="button"
            aria-label="Kapat"
            onClick=${() => box.current.close()}
          >
            ${icon("M6 6l12 12M18 6L6 18")}
          </button>
        </div>
        <div class="lxsearch">
          ${icon("M17 10a7 7 0 11-14 0 7 7 0 1114 0M15 15l6 6")}<input
            aria-label="Kategori ara"
            placeholder="Kategori ara"
            value=${q}
            onInput=${(e) => {
              Q(e.target.value);
              listRef.current.scrollTop = 0;
            }}
          />${q && html`<button type="button" aria-label="Temizle" onClick=${() => Q("")}>${icon("M6 6l12 12M18 6L6 18", 17)}</button>`}
        </div>
        <div class="lxlist" ref=${listRef}>
          ${groups.map(
            ([h, ks]) =>
              html`<div key=${h}>
                <h3>${h}</h3>
                <div class=${h === "Seviyeler" ? "tiers" : ""}>${ks.map(row)}</div>
              </div>`,
          )}
          ${!groups.length && html`<p>Kategori bulunamadı. Başka bir kelime dene.</p>`}
        </div>
      ${
        !adding &&
        html`<div class="applybar"><button class="clearfilter" onClick=${() => {
          change([]);
          Q("");
          listRef.current.scrollTop = 0;
        }}>Sıfırla</button>
<button class="bt pr" onClick=${() => {
          if (
            current.length !== draft.length ||
            draft.some((k) => !current.includes(k))
          )
            set(draft.length ? draft : "Tümü");
          box.current.close();
        }}>Uygula · ${result.length} kart</button></div>`
      }
      </section>
    </dialog>
  </div>`;
}

export { Sel };
