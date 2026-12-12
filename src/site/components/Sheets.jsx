/* Oynalar: taom sozlash, kuzatuv, bildirishnomalar, konfetti */
import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Share2, Star, X, Check, CircleAlert, Receipt, Flame, Bike, PartyPopper, Store as StoreIcon, House, PersonStanding, Phone, RotateCcw } from "lucide-react";
import { noEmoji } from "../../shared/format.js";
import { OPTIONS, SETTINGS, catIcon } from "../../shared/data.js";
import { Store } from "../../shared/store.js";
import { dishUnit, defaultSize } from "../../shared/cart.js";
import { fmt, som } from "../../shared/format.js";
import { Img } from "../../shared/Img.jsx";
import { useShop, useToasts } from "../shop.jsx";
import { sound } from "../../shared/sound.js";
import { fetchStatus } from "../../shared/telegram.js";
import { shareLink } from "../../shared/tg.js";
import { BADGES } from "./Menu.jsx";

/* Har doim joyida turadigan oyna — ochilish/yopilish animatsiyasi CSS orqali */
export function Sheet({ open, onClose, id, boxClass, children }) {
  return (
    <div className={"sheet" + (open ? " is-open" : "")} id={id} role="dialog" aria-modal="true" aria-hidden={!open}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={"sheet__box " + boxClass}>{children}</div>
    </div>
  );
}

// Yopilayotganda ham oxirgi qiymat ko'rinib tursin (animatsiya uchun)
function useLast(value) {
  const ref = useRef(value);
  if (value) ref.current = value;
  return ref.current;
}

/* ---------- Taom oynasi (o'lcham + qo'shimchalar) ---------- */
const SITE = "https://olovfood.pages.dev/";

function DishBody({ p, onDone }) {
  const { addDish, favs, toggleFav, toast } = useShop();
  const fav = favs.includes(p.id);
  const share = () => {
    shareLink({ title: p.name + " — OLOV FOOD", text: `${p.name} — ${som(p.price)}. OLOV FOOD'da buyurtma bering:`, url: SITE + "#dish=" + p.id })
      .then((r) => { if (r === "copied") toast("Havola nusxalandi — do'stingizga yuboring"); else if (r === "failed") toast("Ulashib bo'lmadi", true); });
  };
  const o = OPTIONS[p.cat] || {};
  const b = BADGES[p.badge];
  const [size, setSize] = useState(defaultSize(p.cat));
  const [extras, setExtras] = useState([]);
  const [qty, setQty] = useState(1);
  const toggle = (id) => setExtras(extras.includes(id) ? extras.filter((x) => x !== id) : [...extras, id]);
  return (
    <div className="dishm">
      <div className="dishm__img">
        {b && <span className={"badge " + b[0]} style={{ left: 14, top: 14, fontSize: 13 }}>{b[1]}</span>}
        <Img src={p.img} alt={p.name} emoji={catIcon(p.cat)} lazy={false} sizes="(max-width: 860px) 100vw, 400px" />
        <div className="dishm__acts">
          <button type="button" className={"fav-btn fav-btn--lg" + (fav ? " is-on" : "")} aria-pressed={fav} onClick={() => toggleFav(p.id)}
            aria-label={fav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"} title={fav ? "Sevimlilarda" : "Sevimlilarga qo'shish"}><Heart size={18} fill={fav ? "currentColor" : "none"} aria-hidden="true" /></button>
          <button type="button" className="fav-btn fav-btn--lg" onClick={share} aria-label="Do'stga ulashish" title="Do'stga ulashish"><Share2 size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <form className="dishm__body" onSubmit={(e) => { e.preventDefault(); addDish(p.id, size, extras, qty); onDone(); }}>
        <h3>{p.name}</h3>
        <span className="dish__meta"><b><Star size={12} fill="currentColor" aria-hidden="true" /> {p.rating.toFixed(1)}</b> · {p.weight} · {p.kcal} kkal</span>
        <p>{p.desc}</p>
        {o.sizes && (
          <div><div className="opt-title">O'lcham</div><div className="pills">
            {o.sizes.map((s) => (
              <label className="pill" key={s.id}>
                <input type="radio" name="size" checked={size === s.id} onChange={() => setSize(s.id)} />
                <span>{s.name}{s.add ? <small>{s.add > 0 ? "+" : "−"}{fmt(Math.abs(s.add))}</small> : null}</span>
              </label>
            ))}
          </div></div>
        )}
        {o.extras && (
          <div><div className="opt-title">Qo'shimchalar</div><div className="pills">
            {o.extras.map((e) => (
              <label className="pill" key={e.id}>
                <input type="checkbox" checked={extras.includes(e.id)} onChange={() => toggle(e.id)} />
                <span>{e.name}<small>{e.add ? "+" + fmt(e.add) : "bepul"}</small></span>
              </label>
            ))}
          </div></div>
        )}
        <div className="dishm__buy">
          <div className="stepper">
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button type="button" onClick={() => setQty(Math.min(20, qty + 1))}>+</button>
          </div>
          <button className="btn btn--fire" type="submit">Savatga · {som(dishUnit(p, size, extras) * qty)}</button>
        </div>
      </form>
    </div>
  );
}

export function DishSheet() {
  const { dishId, setDishId, byId } = useShop();
  const p = useLast(dishId ? byId[dishId] : null);
  const close = () => setDishId(null);
  return (
    <Sheet open={!!dishId} onClose={close} boxClass="sheet__box--dish">
      <button className="x-btn sheet__close" onClick={close} aria-label="Yopish"><X size={18} aria-hidden="true" /></button>
      {/* key — har safar yangi taom ochilganda tanlovlar boshidan boshlanadi */}
      {p && <DishBody key={dishId || p.id} p={p} onDone={close} />}
    </Sheet>
  );
}

/* ---------- Buyurtmani kuzatish ---------- */
const STAGES = [
  { id: "new", icon: <Receipt size={18} />, name: "Qabul qilindi", note: "Buyurtma oshxonaga yuborildi" },
  { id: "cooking", icon: <Flame size={18} />, name: "Oshxonada", note: "Oshpazlarimiz olov ustida tayyorlamoqda" },
  { id: "delivering", icon: <Bike size={18} />, name: "Yo'lda", note: "Kuryer issiq holda olib kelmoqda" },
  { id: "done", icon: <PartyPopper size={18} />, name: "Yetkazildi", note: "Yoqimli ishtaha!" },
];
const PICKUP_STAGES = { delivering: { icon: <StoreIcon size={18} />, name: "Tayyor", note: "Buyurtmani olib ketishingiz mumkin" }, done: { icon: <PartyPopper size={18} />, name: "Topshirildi", note: "Yoqimli ishtaha!" } };

/* Yetkazilgandan keyin baho: 1–5 yulduz va izoh */
function RateBox({ o }) {
  const { rateOrder } = useShop();
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  if (o.rating) {
    return <div className="rate rate--done">Bahoyingiz: <b>{"★".repeat(o.rating.stars)}{"☆".repeat(5 - o.rating.stars)}</b> — rahmat!</div>;
  }
  const labels = ["", "Yomon", "Qoniqarsiz", "Yaxshi", "Juda yaxshi", "Zo'r!"];
  const shown = hover || stars;
  return (
    <div className="rate">
      <b>Taom sizga yoqdimi?</b>
      <div className="rate__stars" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= shown ? "is-on" : ""} onMouseEnter={() => setHover(n)} onClick={() => { setStars(n); sound.play("star", n); }} aria-label={`${n} yulduz`}>★</button>
        ))}
        <span>{labels[shown]}</span>
      </div>
      {stars > 0 && (
        <>
          <textarea placeholder={stars >= 4 ? "Nima ayniqsa yoqdi? (ixtiyoriy)" : "Nimani yaxshilashimiz kerak?"} value={comment} onChange={(e) => setComment(e.target.value)} maxLength={300} />
          <button className="btn btn--fire btn--block" type="button" onClick={() => rateOrder(o.id, stars, comment)}>Bahoni yuborish</button>
        </>
      )}
    </div>
  );
}

function TrackerBody({ id, fresh, onClose }) {
  const { reorder, ORDER_FLOW } = useShop();
  const [, tick] = useState(0);
  // Holatni admin o'zgartiradi — bot serveridan har 8 soniyada so'raymiz (hamma qurilmada bir xil bo'ladi)
  useEffect(() => {
    let alive = true;
    const sync = () => {
      const cur = Store.orders().find((x) => x.id === id);
      if (!cur || cur.status === "done" || cur.status === "cancelled") return;
      fetchStatus(cur).then((s) => {
        if (alive && s && s !== cur.status) { Store.updateOrder(id, { status: s, statusManual: true }); tick((x) => x + 1); }
      });
    };
    sync();
    const t = setInterval(() => { tick((x) => x + 1); sync(); }, 8000);
    return () => { alive = false; clearInterval(t); };
  }, [id]);
  const o = Store.orders().find((x) => x.id === id);
  if (!o) return null;
  const idx = ORDER_FLOW.indexOf(Store.statusOf(o));
  const pickup = o.customer.type === "pickup";
  const stages = STAGES.map((s) => ({ ...s, ...(pickup ? PICKUP_STAGES[s.id] : {}) }));

  if (idx < 0) {
    return (
      <>
        <div className="tr-head"><span className="tr-id">{o.id}</span><h3>Buyurtma bekor qilindi</h3>
          <p>Savollar bo'lsa, {SETTINGS.phone} raqamiga qo'ng'iroq qiling.{o.payment.paid ? " To'langan summa kartangizga qaytariladi." : ""}</p></div>
        <div className="tr-actions"><button className="btn btn--ink" onClick={onClose}>Tushunarli</button></div>
      </>
    );
  }
  return (
    <>
      <div className="tr-head">
        <span className="tr-id">{o.id}</span>
        <h3>{fresh && idx === 0 ? "Rahmat! Buyurtma qabul qilindi" : stages[idx].name}</h3>
        <p>{o.preorder && idx === 0 ? `Oldindan buyurtma — ochilishimiz bilan (${SETTINGS.open}) tayyorlaymiz` : idx < 3 ? `Taxminan ${[30, 22, 10][idx]} daqiqada ${pickup ? "tayyor bo'ladi" : "yetib boradi"}` : stages[3].note}</p>
      </div>
      <div className="road">
        <span className="road__shop"><StoreIcon size={26} aria-hidden="true" /></span><span className="road__home">{pickup ? <PersonStanding size={26} aria-hidden="true" /> : <House size={26} aria-hidden="true" />}</span>
        <span className="road__scooter" style={{ left: [8, 30, 64, 92][idx] + "%" }}>{idx === 1 ? <Flame size={30} aria-hidden="true" /> : <Bike size={30} aria-hidden="true" />}</span>
      </div>
      <ol className="steps">
        {stages.map((s, i) => (
          <li key={s.id} className={i < idx ? "done" : i === idx ? "now" : ""}><i>{i < idx ? <Check size={18} aria-hidden="true" /> : s.icon}</i><div>{s.name}<small>{s.note}</small></div></li>
        ))}
      </ol>
      {idx === 3 && <RateBox o={o} />}
      <div className="tr-sum">
        {o.items.map((i, k) => <div key={k}><span>{i.name} × {i.qty}</span><b>{som(i.price * i.qty)}</b></div>)}
        {o.tip > 0 && <div><span>Choy puli</span><b>{som(o.tip)}</b></div>}
        <div className="tr-sum__total"><span>{o.payment.label}</span><b>{som(o.total)}</b></div>
      </div>
      <div className="tr-actions">
        <a className="btn btn--cream" href="tel:+998901234567"><Phone size={16} aria-hidden="true" /> Qo'ng'iroq</a>
        {idx === 3 && <button className="btn btn--cream" onClick={() => reorder(o.id)}><RotateCcw size={16} aria-hidden="true" /> Qayta buyurtma</button>}
        <button className="btn btn--ink" onClick={onClose}>Yaxshi!</button>
      </div>
    </>
  );
}

export function TrackerSheet() {
  const { tracker, setTracker } = useShop();
  const last = useLast(tracker);
  const close = () => setTracker(null);
  return (
    <Sheet open={!!tracker} onClose={close} id="trackerSheet" boxClass="sheet__box--tracker">
      <button className="x-btn sheet__close" onClick={close} aria-label="Yopish"><X size={18} aria-hidden="true" /></button>
      {last && <TrackerBody key={last.id} id={last.id} fresh={last.fresh} onClose={close} />}
    </Sheet>
  );
}

/* ---------- Bildirishnomalar ---------- */
export function Toasts() {
  const toasts = useToasts();
  return (
    <div className="toasts">
      {toasts.map((t) => (
        <div key={t.id} className={"toast" + (t.bad ? " toast--err" : "") + (t.out ? " out" : "")}>
          <span className="toast__ic">{t.bad ? <CircleAlert size={18} aria-hidden="true" /> : <Check size={18} aria-hidden="true" />}</span><span>{noEmoji(t.msg)}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Konfetti ---------- */
const CONFETTI_COLORS = ["#FF5B14", "#FFC229", "#7BC94C", "#E8402A", "#FFF3E3"];
export function Confetti() {
  const { confettiKey } = useShop();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!confettiKey) return undefined;
    setShow(true);
    const t = setTimeout(() => setShow(false), 4200);
    return () => clearTimeout(t);
  }, [confettiKey]);
  const pieces = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    i, left: Math.random() * 100, bg: CONFETTI_COLORS[i % CONFETTI_COLORS.length], dur: 1.8 + Math.random() * 1.8, dl: Math.random() * .4, round: i % 3 === 0,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [confettiKey]);
  if (!show) return null;
  return pieces.map((p) => (
    <i key={`${confettiKey}-${p.i}`} className="confetti" style={{ left: p.left + "vw", background: p.bg, animationDuration: p.dur + "s", animationDelay: p.dl + "s", borderRadius: p.round ? "50%" : "2px" }} />
  ));
}
