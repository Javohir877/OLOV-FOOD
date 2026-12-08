import { useEffect, useRef, useState } from "react";
import { ShoppingBag, MapPin, Phone } from "lucide-react";
import { noEmoji } from "../../shared/format.js";
import { useShop } from "../shop.jsx";
import { SETTINGS, seasonOn } from "../../shared/data.js";
import { Garland } from "./Winter.jsx";
import { sound } from "../../shared/sound.js";

/* OLOV FOOD belgisi — olov tili */
export function BrandIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 58 C16 56 10 44 14 32 C16 26 20 22 22 18 C23 26 27 28 29 25 C27 16 32 8 40 4 C38 14 46 20 47 30 C50 26 49 22 52 20 C58 30 56 54 32 58Z" fill="#FFF3E3" />
      <path d="M32 54 C24 52 21 45 23 39 C25 34 28 32 29 28 C31 33 33 34 34 31 C34 26 37 22 41 20 C40 27 44 31 44 37 C45 35 46 33 47 32 C50 40 46 53 32 54Z" fill="#FFC229" />
      <path d="M32 50 C28 49 27 45 28 42 C29 39 31 38 32 35 C33 38 35 39 35 37 C37 40 37 48 32 50Z" fill="#FF7A1A" />
    </svg>
  );
}

/* Qishda belgining ustida Qorbobo qalpoqchasi */
function SantaHat() {
  return (
    <svg className="brand__hat" viewBox="0 0 40 32" aria-hidden="true">
      <path d="M5 24 C8 12 16 4 27 5 C33 6 36 11 35 17 L31 15 C30 11 27 10 24 11 C19 13 17 19 16 24Z" fill="#D7261E" />
      <rect x="2" y="21" width="21" height="8" rx="4" fill="#fff" />
      <circle cx="34" cy="19" r="4.5" fill="#fff" />
    </svg>
  );
}

const LINKS = [["#menu", "Menyu"], ["#combo", "Kombo"], ["#wheel", "Omad"], ["#branches", "Filiallar"], ["#track", "Kuzatish"]];

export default function Header() {
  const { totals, openTicket, bumpKey, open } = useShop();
  const [navOpen, setNavOpen] = useState(false);
  const btn = useRef(null);


  // Ovoz effektlari doim yoniq: tugma olib tashlandi. Avval o'chirib qo'yganlarda ham qayta yoqiladi
  useEffect(() => { if (!sound.on) sound.set(true); }, []);

  // Savatga qo'shilganda tugma "sakraydi"
  useEffect(() => {
    if (!bumpKey || !btn.current) return;
    btn.current.classList.remove("bump");
    void btn.current.offsetWidth;
    btn.current.classList.add("bump");
  }, [bumpKey]);

  return (
    <>
      <div className="topbar">
        <span><i className={"dot" + (open ? "" : " dot--off")} /> {open ? "Hozir ochiq" : "Hozir yopiq"} · {SETTINGS.open}–{SETTINGS.close}</span>
        {seasonOn() ? <a className="topbar__mid topbar__season" href="#winter">Qishki chegirmalar 30% gacha<span className="hide-sm"> · YANGIYIL kodi bilan yana −25%</span></a>
          : SETTINGS.announce && <span className="topbar__mid">{noEmoji(SETTINGS.announce)}</span>}
        <a href={"tel:" + SETTINGS.phone.replace(/\s/g, "")}><Phone size={13} aria-hidden="true" /> {SETTINGS.phone}</a>
      </div>

      <header className="nav">
        <a href="#" className="brand" aria-label="OLOV FOOD">
          <span className="brand__sticker"><BrandIcon />{seasonOn() && <SantaHat />}</span>
          <span className="brand__name">OLOV<em>FOOD</em></span>
        </a>

        <nav className={"nav__links" + (navOpen ? " is-open" : "")}>
          {LINKS.map(([href, label]) => <a key={href} href={href} onClick={() => setNavOpen(false)}>{label}</a>)}
        </nav>

        <div className="nav__actions">
          <a href="#track" className="chip-btn chip-btn--ghost nav__track"><MapPin size={17} aria-hidden="true" /> Buyurtmam qayerda?</a>
          <button className="chip-btn" ref={btn} onClick={openTicket} aria-label="Savat">
            <ShoppingBag size={18} aria-hidden="true" /><span className="hide-sm">Savat</span><b>{totals.count}</b>
          </button>
          <button className={"hamburger" + (navOpen ? " is-open" : "")} onClick={() => setNavOpen(!navOpen)} aria-label="Menyu"><span /><span /></button>
        </div>
      </header>
      <Garland />
    </>
  );
}
