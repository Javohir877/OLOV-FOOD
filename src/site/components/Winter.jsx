/* Qishki mavsum: qor yog'ishi, archa chiroqlari (gulchambar) va "Qishki chegirmalar" bo'limi.
   Hammasi SEASON (data.js) muddati ichida ko'rinadi, keyin o'zi yo'qoladi. */
import { useEffect, useRef, useState } from "react";
import { Gift, Snowflake, Copy, Check, Plus, Truck } from "lucide-react";
import { SEASON, catIcon, seasonOn } from "../../shared/data.js";
import { priceOf, salePct } from "../../shared/cart.js";
import { fmt, som } from "../../shared/format.js";
import { Img } from "../../shared/Img.jsx";
import { useShop } from "../shop.jsx";

/* Qor: ota-ona elementi ichida yog'adi (canvas). Ko'rinmay qolsa yoki "kam harakat" yoqilgan bo'lsa — to'xtaydi */
export function Snow({ density = 1 }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, raf = 0, on = true, flakes = [];
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const make = (top) => ({ x: Math.random() * w, y: top ? -10 : Math.random() * h, r: 0.8 + Math.random() * 2.6, s: 0.35 + Math.random() * 0.9, a: Math.random() * 6.28, d: 0.4 + Math.random() * 0.8 });
    const size = () => {
      const b = cv.parentElement.getBoundingClientRect();
      w = b.width; h = b.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(140, (w * h) / 9000) * density);
      flakes = Array.from({ length: n }, () => make(false));
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const f of flakes) {
        f.y += f.s; f.a += 0.012; f.x += Math.sin(f.a) * f.d * 0.5;
        if (f.y > h + 6) Object.assign(f, make(true));
        ctx.globalAlpha = 0.35 + f.r / 5;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      if (on) raf = requestAnimationFrame(tick);
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(cv.parentElement);
    const io = new IntersectionObserver(([en]) => { on = en.isIntersecting && !document.hidden; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(tick); });
    io.observe(cv);
    const vis = () => { on = !document.hidden; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(tick); };
    document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, [density]);
  return <canvas className="snow" ref={ref} aria-hidden="true" />;
}

/* Header ostidagi archa chiroqlari */
export function Garland() {
  if (!seasonOn()) return null;
  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => <i key={i} style={{ "--i": i }} />)}
    </div>
  );
}

const pad = (n) => String(n).padStart(2, "0");
const CODE_ICON = { YANGIYIL: Gift, QISH15: Snowflake, QORBOBO: Truck };

export default function WinterSale() {
  const { products, addDish, setDishId, setPromo, promo, toast, openTicket } = useShop();
  const [now, setNow] = useState(Date.now());
  const [copied, setCopied] = useState("");
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!seasonOn(now)) return null;

  const ny = Date.parse(SEASON.newYear);
  const left = Math.max(0, ny - now);
  const d = Math.floor(left / 864e5), h = Math.floor((left % 864e5) / 36e5), m = Math.floor((left % 36e5) / 6e4), s = Math.floor((left % 6e4) / 1000);
  const items = products.filter((p) => !p.hidden && salePct(p)).sort((a, b) => salePct(b) - salePct(a));
  const top = Math.max(0, ...items.map(salePct));

  const useCode = (code) => {
    setPromo(code);
    if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied((c) => (c === code ? "" : c)), 1800);
    toast(`${code} savatga qo'llandi: ${SEASON.codes[code].label}`);
  };

  return (
    <section className="winter panel" id="winter" aria-labelledby="winter-title">
      <Snow density={0.8} />
      <div className="winter__in wrap">
        <div className="winter__head">
          <span className="winter__tag"><Snowflake size={14} aria-hidden="true" /> Qishki aksiya · 8-yanvargacha</span>
          <h2 id="winter-title">Qishki chegirmalar <em>{top}% gacha</em></h2>
          <p>Yangi yil arafasida sevimli taomlarimiz arzonroq. Narxlar menyuda allaqachon tushirilgan, promokodlar esa ustiga yana tejatadi.</p>
          {left > 0 ? (
            <div className="winter__count" aria-label="Yangi yilgacha qolgan vaqt">
              <span>Yangi yilgacha</span>
              <div><b>{d}</b><small>kun</small></div>
              <div><b>{pad(h)}</b><small>soat</small></div>
              <div><b>{pad(m)}</b><small>daq</small></div>
              <div><b key={s}>{pad(s)}</b><small>son</small></div>
            </div>
          ) : <div className="winter__count"><span>Yangi yilingiz bilan!</span></div>}
        </div>

        <div className="winter__codes">
          {Object.entries(SEASON.codes).map(([code, c]) => {
            const Ic = CODE_ICON[code] || Gift;
            const on = promo === code;
            return (
              <button key={code} className={"wcode" + (on ? " is-on" : "")} onClick={() => useCode(code)} aria-label={`${code} promokodini savatga qo'llash`}>
                <span className="wcode__ic"><Ic size={22} aria-hidden="true" /></span>
                <span className="wcode__txt"><b>{c.label.replace(/\s*\(.*\)/, "")}</b><small>{c.min ? `${som(c.min)} dan` : c.type === "delivery" ? "har qanday buyurtmaga" : "butun savatga"}</small></span>
                <span className="wcode__code">{code}{on || copied === code ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}</span>
              </button>
            );
          })}
        </div>

        <div className="winter__rail">
          {items.map((p) => (
            <article className="wdish" key={p.id} onClick={() => setDishId(p.id)}>
              <div className="wdish__img">
                <span className="wdish__pct">−{salePct(p)}%</span>
                <Img src={p.img} alt={p.name} emoji={catIcon(p.cat)} sizes="220px" />
              </div>
              <h3>{p.name}</h3>
              <div className="wdish__buy">
                <span><s>{fmt(p.price)}</s><b>{fmt(priceOf(p))} <small>so'm</small></b></span>
                <button className="plus" aria-label={`${p.name} — savatga qo'shish`} onClick={(e) => { e.stopPropagation(); addDish(p.id); }}><Plus size={18} strokeWidth={2.5} aria-hidden="true" /></button>
              </div>
            </article>
          ))}
        </div>
        {promo && SEASON.codes[promo] && <button className="winter__cart" onClick={openTicket}>Savatni ko'rish</button>}
      </div>
    </section>
  );
}
