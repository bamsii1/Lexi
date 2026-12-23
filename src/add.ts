import { useState, useEffect } from "react";
import { lab } from "./words.ts";
import { Ic, html } from "./ui.ts";
import { Sel } from "./categories.ts";
function Add({ all, user, setUser, cats, edit, setEdit }) {
  const E = { en: "", tr: "", cat: "Kendi Kelimelerim", nc: "", note: "" };
  const [f, setF] = useState(E);
  const [sub, setSub] = useState("form");
  const [ok, setOk] = useState("");
  const [dq, setDq] = useState("");
  const [res, setRes] = useState(null);
  const [lg, setLg] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (edit) {
      setF({
        en: edit.en,
        tr: edit.tr,
        cat: edit.category,
        nc: "",
        note: edit.note || "",
      });
      setSub("form");
    }
  }, [edit]);
  const uc = [
    ...new Set(["Kendi Kelimelerim", ...user.map((u) => u.category)]),
  ];
  const opts = [...new Set([...uc, ...cats])];
  const dup =
    !edit &&
    f.en.trim() &&
    all.some((w) => w.en.toLowerCase() == f.en.trim().toLowerCase());
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = () => {
    const en = f.en.trim(),
      tr = f.tr.trim();
    if (!en || !tr) {
      setOk("İngilizce ve Türkçe alanları gerekli.");
      return;
    }
    const category =
      f.cat == "__new" ? f.nc.trim() || "Kendi Kelimelerim" : f.cat;
    if (edit) {
      setUser((u) =>
        u.map((x) =>
          x.id == edit.id ? { ...x, en, tr, category, note: f.note } : x,
        ),
      );
      setEdit(null);
      setOk("Güncellendi ✓");
    } else {
      setUser((u) => [
        ...u,
        {
          id: "u" + Date.now(),
          en,
          tr,
          category,
          source: "user",
          note: f.note,
          status: "new",
          createdAt: Date.now(),
        },
      ]);
      setOk("Eklendi ✓");
    }
    setF({ ...E, cat: f.cat == "__new" ? category : f.cat });
  };
  const local = dq.trim()
    ? all
        .filter((w) =>
          (w.en + " " + w.tr).toLowerCase().includes(dq.trim().toLowerCase()),
        )
        .slice(0, 8)
    : [];
  const look = async () => {
    setLg(true);
    setRes(null);
    setMsg("");
    try {
      const r = await fetch(
        "https://api.dictionaryapi.dev/api/v2/entries/en/" +
          encodeURIComponent(dq.trim()),
      );
      if (!r.ok) throw 0;
      const j = await r.json();
      setRes(j[0]);
    } catch (e) {
      setMsg("Çevrimdışı mod — manuel ekleyebilirsiniz.");
    }
    setLg(false);
  };
  return html`<div class="p-4 flex flex-col gap-3 fade">
    <div class="grid grid-cols-2 gap-2">
      <button
        class=${"ch " + (sub == "form" ? "on" : "")}
        onClick=${() => setSub("form")}
      >
        ${edit ? "Düzenle" : "Kelime Ekle"}</button
      ><button
        class=${"ch " + (sub == "dict" ? "on" : "")}
        onClick=${() => setSub("dict")}
      >
        Sözlük
      </button>
    </div>
    ${
      sub == "form"
        ? html`<div class="flex flex-col gap-3">
            <input
              class="in"
              placeholder="İngilizce kelime"
              value=${f.en}
              onInput=${set("en")}
            />
            ${dup && html`<div class="text-xs" style=${{ color: "#f97316" }}>Bu kelime zaten listede var. Yine de ekleyebilirsin.</div>`}
            <input
              class="in"
              placeholder="Türkçe karşılık"
              value=${f.tr}
              onInput=${set("tr")}
            />
            <${Sel}
              all=${all}
              adding=${true}
              v=${f.cat}
              set=${(cat) => setF({ ...f, cat })}
              cats=${opts}
              extra=${["__new"]}
            />
            ${f.cat == "__new" && html`<input class="in" placeholder="Yeni kategori adı" value=${f.nc} onInput=${set("nc")} />`}
            <textarea
              class="in"
              rows="3"
              placeholder="Not / örnek cümle (isteğe bağlı)"
              value=${f.note}
              onInput=${set("note")}
            ></textarea>
            <button class="bt pr" onClick=${submit}>
              <${Ic} n="plus" s=${18} />${edit ? "Kaydet" : "Ekle"}
            </button>
            ${
              edit &&
              html`<button
                class="bt"
                onClick=${() => {
                  setEdit(null);
                  setF(E);
                }}
              >
                Vazgeç
              </button>`
            }
            <div class="text-sm">${ok}</div>
          </div>`
        : html`<div class="flex flex-col gap-3">
            <div class="flex gap-2">
              <input
                class="in"
                placeholder="Kelime ara…"
                value=${dq}
                onInput=${(e) => setDq(e.target.value)}
                onKeyDown=${(e) => e.key == "Enter" && dq.trim() && look()}
              /><button class="bt pr" onClick=${() => dq.trim() && look()}>
                <${Ic} n="search" s=${18} />
              </button>
            </div>
            ${local.length > 0 && html`<div class="text-xs mu">Listendeki sonuçlar</div>`}
            ${local.map(
              (w) =>
                html`<div key=${w.id} class="cd p-3 text-sm">
                  <b>${w.en}</b> — ${w.tr}
                  <div class="text-xs mu">${lab(w.category)}</div>
                </div>`,
            )}
            ${lg && html`<div class="text-sm mu">Aranıyor…</div>`}
            ${msg && html`<div class="cd p-3 text-sm">${msg}</div>`}
            ${
              res &&
              html`<div class="cd p-3 text-sm flex flex-col gap-2">
                <div class="text-lg font-bold">
                  ${res.word}
                  <span class="mu text-sm font-normal"
                    >${res.phonetic || ((res.phonetics || []).find((p) => p.text) || {}).text || ""}</span
                  >
                </div>
                ${(res.meanings || []).slice(0, 3).map((m, i) => html`<div key=${i}><i class="mu">${m.partOfSpeech}</i> · ${m.definitions[0].definition}${m.definitions[0].example && html`<div class="mu text-xs">“${m.definitions[0].example}”</div>`}</div>`)}
              </div>`
            }
            ${
              dq.trim() &&
              html`<button
                class="bt"
                onClick=${() => {
                  setF({
                    ...E,
                    en: dq.trim(),
                    note:
                      res && res.meanings && res.meanings[0]
                        ? res.meanings[0].definitions[0].definition
                        : "",
                  });
                  setSub("form");
                }}
              >
                <${Ic} n="plus" s=${16} />Ekleme formuna aktar
              </button>`
            }
          </div>`
    }
  </div>`;
}

export { Add };
