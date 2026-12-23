import { useState, useEffect } from "react";
import { Ic, html } from "./ui.ts";
function Intro({ onName }) {
  const [v, setV] = useState("");
  const go = () => {
    const t = v.trim().slice(0, 24);
    if (t) onName(t);
  };
  return html`<div
    class="intro h-full relative overflow-hidden flex flex-col justify-center max-w-[430px] mx-auto px-6"
  >
    <div
      class="glow"
      style=${{ width: "260px", height: "260px", background: "#8b5cf6", top: "-80px", left: "-90px" }}
    ></div>
    <div
      class="glow"
      style=${{ width: "300px", height: "300px", background: "#4c1d95", bottom: "-110px", right: "-110px" }}
    ></div>
    <div class="relative flex flex-col gap-4 rise">
      <div class="text-3xl font-bold">Adın ne?</div>
      <input
        class="in"
        style=${{ fontSize: "18px", padding: ".85rem 1rem" }}
        placeholder="Adını yaz"
        maxlength="24"
        value=${v}
        onInput=${(e) => setV(e.target.value)}
        onKeyDown=${(e) => e.key == "Enter" && go()}
      />
      <button
        class="bt pr"
        style=${{ padding: ".9rem", fontSize: "16px", opacity: v.trim() ? 1 : 0.5 }}
        disabled=${!v.trim()}
        onClick=${go}
      >
        Devam<${Ic} n="right" s=${18} />
      </button>
    </div>
  </div>`;
}
function Splash({ name, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3300);
    return () => clearTimeout(t);
  }, []);
  return html`<div class="splash" onClick=${onDone}>
    <div class="sg"></div>
    <div class="stx">
      <div class="sh">Hoş geldin,</div>
      <div class="sn gt">${name}</div>
    </div>
  </div>`;
}

export { Intro, Splash };
