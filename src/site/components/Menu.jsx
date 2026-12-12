import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Flame, Star, Heart, Search, Plus, Minus, Snowflake } from "lucide-react";
import { dishLine, priceOf, salePct } from "../../shared/cart.js";
import { CATEGORIES, catIcon } from "../../shared/data.js";
import { fmt } from "../../shared/format.js";
import { Img } from "../../shared/Img.jsx";
import { useShop } from "../shop.jsx";
import Ticket from "./Ticket.jsx";
import { Eyebrow } from "./Home.jsx";

// Har bir taom turining o'z rangi: menyuda chegaralar, nurlar va sarlavhalarda ishlatiladi
export const CAT_HUE = { burger: "#FF7A1A", pizza: "#E8253A", lavash: "#FFC94D", chicken: "#FF9F43", hotdog: "#D6457A", snack: "#F5D547", drink: "#3BC9DB", dessert: "#FF6FAE" };

export const BADGES = { hit: ["badge--hit", <><Star size={12} fill="currentColor" aria-hidden="true" />Hit</>], new: ["badge--new", "Yangi"], hot: ["badge--hot", <><Flame size={12} aria-hidden="true" />Achchiq</>] };

const TAGS = [["", "Hammasi"], ["hit", "Hit"], ["new", "Yangi"], ["hot", "Achchiq"], ["light", "600 kkal gacha"]];
const SORTS = {
  rating: (a, b) => b.rating - a.rating,
  cheap: (a, b) => a.price - b.price,
  pricey: (a, b) => b.price - a.price,
};

const DishCard = memo(function DishCard({ p, qty, lineKey }) {
  const { setDishId, addDish, changeQty, deal, favs, toggleFav } = useShop();
  const fav = favs.includes(p.id);
  const isDeal = deal && deal.product.id === p.id;
  const now = priceOf(p), cut = now < p.price;
  const winter = !isDeal && salePct(p) && now < p.price;
  const b = winter ? ["badge--winter", <><Snowflake size={12} aria-hidden="true" />−{salePct(p)}%</>] : isDeal ? ["badge--hot", `−${deal.percent}%`] : BADGES[p.badge];
  return (
    <article
      className="dish" style={{ "--cat": CAT_HUE[p.cat] }} tabIndex={0} aria-label={p.name}
      onClick={() => setDishId(p.id)} onKeyDown={(e) => { if (e.key === "Enter") setDishId(p.id); }}
    >
      <div className="dish__img">
        {b && <span className={"badge " + b[0]}>{b[1]}</span>}
        <Img src={p.img} alt={p.name} emoji={catIcon(p.cat)} sizes="(max-width: 600px) 100px, 120px" />
        <button className={"fav-btn" + (fav ? " is-on" : "")} aria-pressed={fav} aria-label={fav ? `${p.name} — sevimlilardan olib tashlash` : `${p.name} — sevimlilarga qo'shish`}
          onClick={(e) => { e.stopPropagation(); toggleFav(p.id); }}><Heart size={18} fill={fav ? "currentColor" : "none"} aria-hidden="true" /></button>
      </div>
      <div className="dish__info">
        <h3>{p.name}</h3>
        <p>{p.desc}</p>
        <span className="dish__meta"><b><Star size={12} fill="currentColor" aria-hidden="true" /> {p.rating.toFixed(1)}</b> · {p.weight} · {p.kcal} kkal</span>
        <div className="dish__buy">
          <span className="price">{cut && <s className="price__old">{fmt(p.price)}</s>}{fmt(now)} <small>so'm</small></span>
          {/* "+" standart variantni darhol qo'shadi; kartochkani bosish sozlash oynasini ochadi */}
          {qty ? (
            <div className="qty" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
              <button aria-label={`${p.name} — bittaga kamaytirish`} onClick={() => changeQty(lineKey, -1)}><Minus size={16} strokeWidth={2.5} aria-hidden="true" /></button>
              <span aria-live="polite">{qty}</span>
              <button aria-label={`${p.name} — yana bitta qo'shish`} onClick={() => addDish(p.id)}><Plus size={16} strokeWidth={2.5} aria-hidden="true" /></button>
            </div>
          ) : (
            <button className="plus" aria-label={`${p.name} — savatga qo'shish`} onClick={(e) => { e.stopPropagation(); addDish(p.id); }}><Plus size={18} strokeWidth={2.5} aria-hidden="true" /></button>
          )}
        </div>
      </div>
    </article>
  );
});

export default function Menu() {
  const { products, cart, favs } = useShop();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState("");
  const [active, setActive] = useState(CATEGORIES[0].id);
  const [animKey, setAnimKey] = useState(0);
  const railRef = useRef(null);
  // oxirgi sevimli olib tashlansa — "Sevimlilar" filtri ham yo'qoladi, to'liq menyuga qaytamiz
  useEffect(() => { if (tag === "fav" && !favs.length) setTag(""); }, [favs, tag]);

  const deferredQuery = useDeferredValue(query);
  const list = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const tagOk = (p) => !tag || (tag === "fav" ? favs.includes(p.id) : tag === "light" ? p.kcal > 0 && p.kcal <= 600 : p.badge === tag);
    return products.filter((p) => !p.hidden && tagOk(p) && (!q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
  }, [products, deferredQuery, tag, favs]);

  const blocks = CATEGORIES.map((c) => {
    const items = list.filter((p) => p.cat === c.id);
    if (sort) items.sort(SORTS[sort]);
    return { ...c, items };
  }).filter((c) => c.items.length);

  const lineQty = {};
  cart.forEach((l) => { lineQty[l.key] = l.qty; });

  // Qaysi kategoriya ko'rinib turganini aniqlash (chap paneldagi belgi)
  useEffect(() => {
    let ticking = false;
    const spy = () => {
      const els = document.querySelectorAll(".cat-block");
      if (!els.length) return;
      const offset = window.innerWidth <= 860 ? 200 : 140;
      let current = els[0].id;
      els.forEach((b) => { if (b.getBoundingClientRect().top < offset) current = b.id; });
      setActive(current.replace("cat-", ""));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { spy(); ticking = false; });
    };
    spy();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [blocks.length]);

  // Telefonda faol kategoriya tugmasi ko'rinadigan joyga suriladi
  useEffect(() => {
    if (window.innerWidth > 860 || !railRef.current) return;
    const btn = railRef.current.querySelector(".rail__cat.is-active");
    if (btn) railRef.current.scrollTo({ left: btn.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  const refilter = (fn) => { fn(); setAnimKey((k) => k + 1); };
  const reset = () => refilter(() => { setTag(""); setQuery(""); setSort(""); });

  return (
    <section className="menu panel" id="menu">
      <aside className="rail">
        <Eyebrow n="03">Menyu</Eyebrow>
        <h2 className="rail__title">Menyu</h2>
        <label className="search">
          <Search size={17} aria-hidden="true" />
          <input type="search" placeholder="Taom qidirish..." autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <nav className="rail__cats" ref={railRef}>
          {blocks.map((c) => (
            <button key={c.id} style={{ "--cat": CAT_HUE[c.id] }} className={"rail__cat" + (active === c.id ? " is-active" : "")} onClick={() => document.getElementById("cat-" + c.id).scrollIntoView({ behavior: "smooth" })}>
              <i><Img src={c.img} emoji={c.icon} lazy={false} /></i>{c.name}<small>{c.items.length}</small>
            </button>
          ))}
        </nav>
      </aside>

      <div className="menu__main">
        <div className="menu-tools">
          <div className="tags" role="group" aria-label="Filtr">
            {(favs.length ? [["fav", `Sevimlilar (${favs.length})`], ...TAGS] : TAGS).map(([id, label]) => (
              <button key={id} className={"tag-btn" + (tag === id ? " is-on" : "")} onClick={() => refilter(() => setTag(id))}>{label}</button>
            ))}
          </div>
          <label className="sort">
            <span>Saralash:</span>
            <select value={sort} onChange={(e) => refilter(() => setSort(e.target.value))}>
              <option value="">Tavsiya etilgan</option>
              <option value="rating">Reyting bo'yicha</option>
              <option value="cheap">Arzonroq avval</option>
              <option value="pricey">Qimmatroq avval</option>
            </select>
          </label>
        </div>
        <div className="menu__list" key={animKey}>
          {blocks.length ? blocks.map((c) => (
            <section className="cat-block" id={"cat-" + c.id} key={c.id} style={{ "--cat": CAT_HUE[c.id] }}>
              <div className="cat-head">
                <Img src={c.img} emoji={c.icon} />
                <div><h2>{c.name}</h2><small>{c.items.length} ta taom</small></div>
              </div>
              <div className="dishes">
                {c.items.map((p) => { const k = dishLine(p).key; return <DishCard key={p.id} p={p} lineKey={k} qty={lineQty[k]} />; })}
              </div>
            </section>
          )) : (
            <p className="empty">{tag === "fav" ? "Sevimli taomlaringiz hozir menyuda yo'q" : "Bu filtr bo'yicha hech narsa topilmadi"}<br /><button className="btn btn--cream" onClick={reset} style={{ marginTop: 14 }}>Filtrlarni tozalash</button></p>
          )}
        </div>
      </div>

      <Ticket />
    </section>
  );
}
