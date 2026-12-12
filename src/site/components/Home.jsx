/* Bosh sahifa bloklari: katta taom sahnasi, yuguruvchi qator, "Biz haqimizda", raqamlar,
   aksiyalar, nega OLOV, Olov Bonus, franshiza, savollar va aloqa.
   Har bir bo'lim — alohida rangli yumaloq panel, tepasida "01 / ..." belgisi. */
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Flame, Beef, ShieldCheck, Timer, Gift, Percent, Bell, Heart, MapPin, Send, Phone, Clock, Snowflake, Sparkles, Ticket as TicketIc, Star, ChevronDown, Check, GraduationCap, Rocket, Megaphone, FileText, Headphones, Bike } from "lucide-react";
import qrcode from "qrcode-generator";
import { BONUS, BRANCHES, CATEGORIES, COMBO, DELIVERY, RATING, SETTINGS, TELEGRAM, catIcon, seasonOn } from "../../shared/data.js";
import { priceOf } from "../../shared/cart.js";
import { regionStats } from "../../shared/UzMap.jsx";
import { fmt, som } from "../../shared/format.js";
import { Img } from "../../shared/Img.jsx";
import { useShop } from "../shop.jsx";
import { sendLead } from "../../shared/telegram.js";
import { REGION_NAME } from "../../shared/UzMap.jsx";
import { Snow, Garland } from "./Winter.jsx";

export const Eyebrow = ({ n, children }) => <span className="eyebrow">{n} / {children}</span>;
const tel = (p) => "tel:" + p.replace(/\s/g, "");
const BOT = "https://t.me/" + TELEGRAM.username;

/* Ekranga kirganini bilish (bir marta) */
function useSeen(threshold = 0.3) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/* ---------- 1. Sahna: katta nom, o'rtada taom, yonlarida keyingi va oldingisi ---------- */
const STAGE = [
  { id: "burger-double", bg: "#FFB800", ink: "#1F1915", chips: ["2 ta kotlet", "Cheddar", "Karamel piyoz"] },
  { id: "pizza-pepperoni", bg: "#D7261E", ink: "#FFFFFF", chips: ["Pepperoni", "Mozzarella", "30 sm"] },
  { id: "bucket", bg: "#F5873A", ink: "#1F1915", chips: ["12 bo'lak", "Qarsildoq", "Oila uchun"] },
  { id: "lavash-classic", bg: "#145A42", ink: "#FFFFFF", chips: ["Mol go'shti", "Chips", "Maxfiy sous"] },
  { id: "wings-hot", bg: "#FFD9C4", ink: "#1F1915", chips: ["Buffalo", "8 dona", "Achchiq"] },
];
const EVERY = 5200;

export function Stage() {
  const { products, addDish, setDishId } = useShop();
  const slides = STAGE.map((s) => ({ ...s, p: products.find((p) => p.id === s.id && !p.hidden) })).filter((s) => s.p);
  const n = slides.length;
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [away, setAway] = useState(false);
  const box = useRef(null);
  const cur = n ? ((i % n) + n) % n : 0;
  const go = (d) => setI((x) => x + d);

  // rasmlar birdaniga yuklanmasin: avval o'rtadagisi, 1.2 soniyadan keyin qo'shnilari
  const [warm, setWarm] = useState(false);
  useEffect(() => { const t = setTimeout(() => setWarm(true), 1200); return () => clearTimeout(t); }, []);
  const mounted = useRef(new Set());
  if (n) { mounted.current.add(cur); if (warm) { mounted.current.add((cur + 1) % n); mounted.current.add((cur + n - 1) % n); } }

  useEffect(() => {
    if (hold || away || n < 2) return undefined;
    const t = setTimeout(() => go(1), EVERY);
    return () => clearTimeout(t);
  }, [i, hold, away, n]);
  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([en]) => setAway(!en.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // telefonda barmoq bilan surish
  const touch = useRef(null);
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  if (!n) return null;
  const s = slides[cur];
  const now = priceOf(s.p);
  const pos = (k) => { const r = (k - cur + n) % n; return r === 0 ? "is-cur" : r === 1 ? "is-next" : r === n - 1 ? "is-prev" : "is-far"; };

  return (
    <section className="stage" id="top" ref={box} style={{ "--st-bg": s.bg, "--st-ink": s.ink }}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {seasonOn() && <Snow density={0.7} />}
      <Garland />
      <h1 className="sr-only">OLOV FOOD — Toshkentda olovda pishgan burger, lavash, pitsa va tovuq yetkazib berish</h1>
      <div className="stage__title" aria-hidden="true" key={"t" + cur}>
        {s.p.name.split(" ").map((w, k) => <span key={k} style={{ "--k": k }}>{w}</span>)}
      </div>

      <div className="stage__plates">
        {slides.map((x, k) => {
          const cls = pos(k);
          return (
            <button key={x.id} className={"stage__plate " + cls} tabIndex={cls === "is-cur" ? 0 : -1} aria-hidden={cls === "is-far"}
              aria-label={cls === "is-cur" ? `${x.p.name} — batafsil` : x.p.name}
              onClick={() => (cls === "is-cur" ? setDishId(x.id) : cls === "is-next" ? go(1) : cls === "is-prev" ? go(-1) : null)}>
              {mounted.current.has(k) && <Img src={x.p.img} alt={x.p.name} priority={k === 0} lazy={false} emoji={catIcon(x.p.cat)} sizes="(max-width: 700px) 80vw, 460px" />}
            </button>
          );
        })}
        <div className="stage__chips" key={"c" + cur} aria-hidden="true">
          {s.chips.map((c, k) => <span key={c} className={"stage__chip c" + k}>{c}</span>)}
        </div>
      </div>

      <div className="stage__foot">
        <div className="stage__info">
          <p className="stage__lead">Olov ustida pishgan burger, lavash, pitsa va tovuq. Butun O'zbekiston bo'ylab {BRANCHES.length} ta filial.</p>
          <div className="stage__dish" key={"d" + cur}>
            <b>{s.p.name}</b>
            <span>{s.p.desc}</span>
          </div>
        </div>
        <div className="stage__dots" role="tablist" aria-label="Taomlar">
          {slides.map((x, k) => <button key={x.id} role="tab" aria-selected={k === cur} aria-label={x.p.name} className={k === cur ? "is-on" : ""} onClick={() => setI(k)} />)}
        </div>
        <div className="stage__acts">
          <button className="stage__arrow" onClick={() => go(-1)} aria-label="Oldingi taom"><ArrowLeft size={20} aria-hidden="true" /></button>
          <button className="stage__arrow" onClick={() => go(1)} aria-label="Keyingi taom"><ArrowRight size={20} aria-hidden="true" /></button>
          <button className="stage__buy" onClick={() => addDish(s.id)}>
            <span>{now < s.p.price && <s>{fmt(s.p.price)}</s>}{fmt(now)} so'm</span>
            <i><Plus size={18} strokeWidth={2.6} aria-hidden="true" /></i>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Yuguruvchi qator ---------- */
const WORDS = ["Burger", "Lavash", "Pitsa", "Tovuq", "Hot-dog", "Fri", "Milksheyk", "Halol", "30 daqiqada"];
export function Marquee() {
  const row = WORDS.map((w) => <span key={w}>{w}<Flame size={22} aria-hidden="true" /></span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{row}{row}</div>
    </div>
  );
}

/* ---------- 01 Biz haqimizda (oshxona fotolari bilan) ---------- */
export function About() {
  const { products } = useShop();
  const [ref, seen] = useSeen(0.25);
  const regions = regionStats(BRANCHES).length;
  return (
    <section className="about kitchen panel" id="about">
      <div className="about__text">
        <Eyebrow n="01">Biz haqimizda</Eyebrow>
        <h2>Olovda pishgan ta'mni butun O'zbekistonga olib boramiz</h2>
        <p>OLOV FOOD — bu shunchaki fast food emas. Har bir kotlet ochiq olovda pishadi, go'sht har kuni ertalab keladi, souslarimizni o'zimiz tayyorlaymiz. Toshkentdan boshlab, bugun {regions} ta hududda mehmonlarni kutamiz.</p>
        <div className="about__stats">
          <div><b>{CATEGORIES.length}</b><span>taom turi</span></div>
          <div><b>{products.filter((p) => !p.hidden).length}+</b><span>xil taom</span></div>
          <div><b>{regions}</b><span>hududda filial</span></div>
          <div><b>2019</b><span>tashkil topgan yil</span></div>
        </div>
      </div>
      <div className={"kitchen__photos" + (seen ? " is-in" : "")} ref={ref}>
        <figure className="polaroid p1"><Img src="assets/img/1561758033-d89a9ad46330.jpg" alt="Burger va fri" sizes="(max-width: 600px) 60vw, 280px" /><figcaption>Olov Double + fri</figcaption></figure>
        <figure className="polaroid p2"><Img src="assets/img/1513104890138-7c749659a591.jpg" alt="Pitsa" sizes="(max-width: 600px) 60vw, 280px" /><figcaption>Tandirdan yangi</figcaption></figure>
        <figure className="polaroid p3"><Img src="assets/img/1567620832903-9fc6debc209f.jpg" alt="Tovuq qanotchalari" sizes="(max-width: 600px) 60vw, 280px" /><figcaption>Achchiq qanotchalar</figcaption></figure>
      </div>
    </section>
  );
}

/* ---------- 02 Raqamlar ---------- */
function Count({ to, on, suffix = "", dec = 0 }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return undefined; }
    let raf = 0; const t0 = performance.now(), dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return <>{dec ? v.toFixed(dec) : fmt(Math.round(v))}{suffix}</>;
}

export function Numbers() {
  const [ref, seen] = useSeen(0.3);
  const regions = regionStats(BRANCHES).length;
  return (
    <section className="numbers panel" id="numbers" ref={ref}>
      <Eyebrow n="02">Raqamlar</Eyebrow>
      <h2>OLOV FOOD raqamlarda</h2>
      <div className="numbers__grid">
        <div className="ntile t1"><b><Count to={BRANCHES.length} on={seen} /></b><span>filial, {regions} ta hududda</span></div>
        <div className="ntile t2"><b><Count to={3000} on={seen} suffix="+" /></b><span>buyurtma har kuni</span></div>
        <div className="ntile t3"><b><Count to={30} on={seen} /></b><span>daqiqada yetkazamiz</span></div>
        <div className="ntile t4"><b><Count to={RATING.avg} dec={1} on={seen} /></b><span>o'rtacha baho, {fmt(RATING.count)} ta fikr</span></div>
        <div className="ntile t5"><b><Count to={BONUS.rate} on={seen} suffix="%" /></b><span>har buyurtmadan bonus</span></div>
        <div className="ntile t6"><Heart size={26} fill="currentColor" aria-hidden="true" /><b className="ntile__txt">Har bir kotlet qo'lda yasaladi va olovda pishadi</b></div>
      </div>
    </section>
  );
}

/* ---------- 04 Aksiyalar (pastdagi bo'limlarga olib boradi) ---------- */
export function Promos() {
  const { deal } = useShop();
  const cards = [
    seasonOn() && { href: "#winter", tag: "Qishki aksiya", title: "30% gacha chegirma", text: "Yangi yil arafasida sevimli taomlar arzonroq, ustiga promokodlar.", img: "assets/img/1533134242443-d4fd215305ad.jpg", Ic: Snowflake },
    deal && { href: "#deal", tag: "Kun taklifi", title: `${deal.product.name} −${deal.percent}%`, text: "Har kuni boshqa taom arzonlashadi. Yarim tungacha amal qiladi.", img: deal.product.img, Ic: Flame },
    { href: "#combo", tag: "Kombo", title: `Uchtasi birga −${COMBO.discount}%`, text: "Asosiy taom, gazak va ichimlikni o'zingiz tanlab yig'asiz.", img: "assets/img/1561758033-d89a9ad46330.jpg", Ic: Sparkles },
    { href: "#wheel", tag: "Omad g'ildiragi", title: "Kuniga bitta sovg'a", text: "Aylantiring: chegirma, bepul yetkazish yoki bonus tushadi.", img: "assets/img/1551024601-bec78aea704b.jpg", Ic: Gift },
  ].filter(Boolean);
  return (
    <section className="promos panel" id="promos">
      <Eyebrow n="04">Aksiyalar</Eyebrow>
      <h2>Bugungi takliflar</h2>
      <div className="promos__grid">
        {cards.map((c) => (
          <a key={c.href} href={c.href} className="pcard">
            <Img src={c.img} alt="" sizes="(max-width: 700px) 80vw, 300px" />
            <span className="pcard__tag"><c.Ic size={13} aria-hidden="true" />{c.tag}</span>
            <span className="pcard__body"><b>{c.title}</b><small>{c.text}</small></span>
            <span className="pcard__go"><ArrowRight size={18} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- 05 Nega OLOV ---------- */
const WHY = [
  [Beef, "Har kuni yangi go'sht", "Mol go'shti ertalab keladi, kotletlar qo'lda yasaladi. Muzlatilgan mahsulot yo'q."],
  [Flame, "Ochiq olovli grill", "Har bir kotlet haqiqiy olovda pishadi. O'sha dudlangan ta'm shundan."],
  [ShieldCheck, "Halol va toza", "Halol sertifikati, ochiq oshxona va har kuni sanitariya nazorati."],
  [Timer, "30 daqiqada eshigingizda", "Issiq qutilarda yetkazamiz, kuryer yo'lini esa jonli kuzatib turasiz."],
];
export function Why() {
  return (
    <section className="why panel" id="why">
      <Eyebrow n="05">Nega OLOV</Eyebrow>
      <h2>Ta'mi esda qoladigan taomlar</h2>
      <div className="why__grid">
        {WHY.map(([Ic, t, d], k) => (
          <article className="wtile" key={t}>
            <span className="wtile__n">0{k + 1}</span>
            <Ic size={30} aria-hidden="true" />
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 06 Olov Bonus va Telegram bot ---------- */
function Qr({ text }) {
  const [svg] = useState(() => { const q = qrcode(0, "M"); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); });
  return <span className="bqr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
const PERKS = [[Percent, `${BONUS.rate}% keshbek har buyurtmadan`], [Gift, "Kuniga omad g'ildiragi"], [TicketIc, "Shaxsiy promokodlar"], [Bike, "Buyurtmani jonli kuzatish"], [Bell, "Yangi taomlar haqida xabar"], [Heart, "Sevimli taomlar ro'yxati"]];
export function BonusApp() {
  const { bonus } = useShop();
  return (
    <section className="bonusapp panel" id="bonus">
      <div className="bonusapp__text">
        <Eyebrow n="06">Olov Bonus</Eyebrow>
        <h2>Buyurtma bering, bonus yig'ing</h2>
        <p>Saytda yoki Telegram botda buyurtma bering: har safar {BONUS.rate}% bonus hisobingizga tushadi, keyingi buyurtmaning yarmigacha shu bonus bilan to'laysiz.</p>
        <ul className="bonusapp__perks">{PERKS.map(([Ic, t]) => <li key={t}><Ic size={16} aria-hidden="true" />{t}</li>)}</ul>
        <div className="bonusapp__acts">
          <a className="pill pill--dark" href={BOT} target="_blank" rel="noopener"><Send size={18} aria-hidden="true" /> Telegram botni ochish</a>
          <a className="pill" href="#menu">Saytda buyurtma</a>
        </div>
        <div className="bonusapp__qr">
          <Qr text={BOT} />
          <p><b>Kompyuterdan ochdingizmi?</b> Telefon kamerasini QR-kodga tuting — bot telefoningizda ochiladi.</p>
        </div>
        {bonus > 0 && <p className="bonusapp__mine">Hisobingizda: <b>{som(bonus)}</b> bonus</p>}
      </div>
      <div className="phone" aria-hidden="true">
        <div className="phone__screen">
          <div className="phone__bar"><span className="phone__ava"><Flame size={16} /></span><div><b>OLOV FOOD</b><small>bot</small></div></div>
          <div className="phone__chat">
            <div className="msg msg--me">Olov Double + fri + cola</div>
            <div className="msg"><b>Buyurtma OP-482913 qabul qilindi</b><br />Jami: 64 000 so'm</div>
            <div className="msg">Oshxonada tayyorlanmoqda<span className="msg__bar"><i /></span></div>
            <div className="msg">Kuryer yo'lda, 12 daqiqada yetib keladi</div>
            <div className="msg msg--gift"><Gift size={16} /> +3 200 so'm bonus hisobingizga tushdi</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 09 Franshiza ---------- */
const FR_IN = [[GraduationCap, "Jamoani o'qitish"], [Rocket, "Ochilishda yordam"], [Megaphone, "Marketing va reklama"], [FileText, "Texnologik kartalar va standartlar"], [Headphones, "24/7 qo'llab-quvvatlash"], [Bike, "Sayt, bot va yetkazish tizimi"]];
export function Franchise() {
  return (
    <section className="franchise panel" id="franchise">
      <Eyebrow n="09">Franshiza</Eyebrow>
      <h2>OLOV FOOD'ni o'z shahringizda oching</h2>
      <div className="franchise__grid">
        <div className="franchise__card">
          <h3>Nimalar kiradi</h3>
          <ul>{FR_IN.map(([Ic, t]) => <li key={t}><span><Ic size={18} aria-hidden="true" /></span>{t}</li>)}</ul>
        </div>
        <div className="franchise__card franchise__card--money">
          <h3>Moliya</h3>
          <dl>
            <div><dt>Investitsiya</dt><dd>$35 000 dan</dd></div>
            <div><dt>Royalti</dt><dd>5%</dd></div>
            <div><dt>O'zini oqlash</dt><dd>14 oydan</dd></div>
          </dl>
          <p>Ariza qoldiring yoki qo'ng'iroq qiling — taqdimot, moliyaviy model va bo'sh hududlarni yuboramiz.</p>
          <a className="pill pill--fire" href={tel(SETTINGS.phone)}><Phone size={18} aria-hidden="true" /> {SETTINGS.phone}</a>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}

function LeadForm() {
  const [v, setV] = useState({ name: "", phone: "+998 ", city: "", email: "", comment: "" });
  const [st, setSt] = useState("idle"); // idle | sending | ok | error | limit
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (st === "sending") return;
    setSt("sending");
    try { await sendLead(v); setSt("ok"); }
    catch (err) { setSt(err.message === "limit" ? "limit" : "error"); }
  };
  if (st === "ok") {
    return (
      <div className="lead lead--ok" role="status">
        <span className="lead__check"><Check size={30} aria-hidden="true" /></span>
        <h3>Arizangiz qabul qilindi!</h3>
        <p>{v.name.split(" ")[0]}, menejerimiz 1 ish kuni ichida {v.phone} raqamiga qo'ng'iroq qiladi.</p>
        <button type="button" className="pill" onClick={() => { setV({ name: "", phone: "+998 ", city: "", email: "", comment: "" }); setSt("idle"); }}>Yana ariza yuborish</button>
      </div>
    );
  }
  return (
    <form className="lead" onSubmit={submit}>
      <div className="lead__head">
        <h3>Ariza qoldiring</h3>
        <p>Taqdimot, moliyaviy model va bo'sh hududlar ro'yxatini yuboramiz.</p>
      </div>
      <label><span>Ism *</span><input required minLength={2} maxLength={80} autoComplete="name" value={v.name} onChange={set("name")} placeholder="Ismingiz" /></label>
      <label><span>Telefon *</span><input required type="tel" inputMode="tel" autoComplete="tel" minLength={9} maxLength={20} value={v.phone} onChange={set("phone")} /></label>
      <label><span>Shahar</span>
        <select value={v.city} onChange={set("city")}>
          <option value="">Tanlang</option>
          {Object.values(REGION_NAME).sort((a, b) => a.localeCompare(b)).map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label><span>Email</span><input type="email" maxLength={80} autoComplete="email" value={v.email} onChange={set("email")} placeholder="pochta@misol.uz" /></label>
      <label className="lead__wide"><span>Izoh</span><textarea rows={3} maxLength={1000} value={v.comment} onChange={set("comment")} placeholder="Joy bormi, qachon ochmoqchisiz, savollaringiz..." /></label>
      <div className="lead__foot">
        {st === "error" && <p className="lead__err">Yuborib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring yoki qo'ng'iroq qiling.</p>}
        {st === "limit" && <p className="lead__err">Juda ko'p urinish. Bir daqiqadan keyin qayta yuboring.</p>}
        <button className="pill pill--dark" type="submit" disabled={st === "sending"}><Send size={18} aria-hidden="true" /> {st === "sending" ? "Yuborilmoqda..." : "Arizani yuborish"}</button>
      </div>
    </form>
  );
}

/* ---------- 10 Savollar va aloqa ---------- */
export function Faq() {
  const [open, setOpen] = useState(0);
  const QA = [
    ["Yetkazib berish qancha turadi?", `${som(DELIVERY.fee)}. ${som(DELIVERY.freeFrom)} dan ortiq buyurtmada bepul. Eng kam buyurtma — ${som(DELIVERY.minOrder)}.`],
    ["Qancha vaqtda yetkazasiz?", "O'rtacha 30 daqiqada. Buyurtma holatini saytdagi «Kuzatish» bo'limida yoki Telegram botda jonli ko'rasiz."],
    ["Qanday to'lash mumkin?", "Uzcard, Humo, Visa va Mastercard kartalari bilan saytda, yoki kuryerga naqd pul bilan."],
    ["Bonus qanday yig'iladi?", `Har buyurtmadan ${BONUS.rate}% bonus tushadi. Keyingi buyurtmaning ${BONUS.maxShare}% gacha qismini bonus bilan to'lash mumkin.`],
    ["Promokodni qayerga kiritaman?", "Savatni oching, «PROMOKOD» maydoniga kodni yozib «OK» ni bosing. Omad g'ildiragidan tushgan kod savatga o'zi qo'llanadi."],
    ["Ish vaqtidan tashqarida buyurtma bersam-chi?", `Buyurtma «oldindan» qabul qilinadi va filial ochilishi bilan (${SETTINGS.open}) tayyorlanadi.`],
    ["Franshiza qanday olinadi?", "Pastdagi raqamga qo'ng'iroq qiling: taqdimot, shartlar va bo'sh hududlar ro'yxatini yuboramiz."],
  ];
  const main = BRANCHES[0];
  return (
    <section className="faq panel" id="faq">
      <Eyebrow n="10">Savollar va aloqa</Eyebrow>
      <h2>Ko'p beriladigan savollar</h2>
      <div className="faq__grid">
        <div className="faq__list">
          {QA.map(([q, a], k) => (
            <div className={"qa" + (open === k ? " is-open" : "")} key={q}>
              <button className="qa__q" aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>{q}<ChevronDown size={20} aria-hidden="true" /></button>
              <div className="qa__a"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
        <aside className="contact">
          <h3>Biz doim aloqadamiz</h3>
          <p>Savol, taklif yoki shikoyat bo'lsa — yozing yoki qo'ng'iroq qiling.</p>
          <a className="contact__row" href={tel(SETTINGS.phone)}><Phone size={18} aria-hidden="true" /><span><small>Telefon</small>{SETTINGS.phone}</span></a>
          <a className="contact__row" href={BOT} target="_blank" rel="noopener"><Send size={18} aria-hidden="true" /><span><small>Telegram</small>@{TELEGRAM.username}</span></a>
          <a className="contact__row" href="#branches"><MapPin size={18} aria-hidden="true" /><span><small>Bosh filial</small>{main.city}, {main.address}</span></a>
          <div className="contact__row"><Clock size={18} aria-hidden="true" /><span><small>Ish vaqti</small>Har kuni {SETTINGS.open} – {SETTINGS.close}</span></div>
          <div className="contact__rate"><Star size={16} fill="currentColor" aria-hidden="true" /> {RATING.avg} · {fmt(RATING.count)} ta fikr <Check size={16} aria-hidden="true" /></div>
        </aside>
      </div>
    </section>
  );
}
