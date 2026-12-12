import { useEffect } from "react";
import { ShopProvider, useShop, isDocked } from "./shop.jsx";
import Header from "./components/Header.jsx";
import { Stage, Marquee, About, Numbers, Promos, Why, BonusApp, Franchise, Faq } from "./components/Home.jsx";
import Combo from "./components/Combo.jsx";
import Deal from "./components/Deal.jsx";
import Menu from "./components/Menu.jsx";
import Wheel from "./components/Wheel.jsx";
import { Reviews, Branches, Track, Footer, Cartbar } from "./components/Sections.jsx";
import { DishSheet, TrackerSheet, Toasts, Confetti } from "./components/Sheets.jsx";
import { Checkout, PaySheet } from "./components/Checkout.jsx";
import { flushTelegram } from "../shared/telegram.js";
import LiveOrder from "./components/LiveOrder.jsx";
import WinterSale from "./components/Winter.jsx";

function Shell() {
  const { setTicketOpen, setDishId, setPay, pay, setTracker, setCheckoutOpen, dishId, tracker, checkoutOpen } = useShop();

  // Escape — eng ustdagi oynani yopadi
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (tracker) setTracker(null);
      else if (pay && pay.mode !== "processing") setPay(null);
      else if (dishId) setDishId(null);
      else if (checkoutOpen) setCheckoutOpen(false);
      else setTicketOpen(false);
    };
    const onResize = () => { if (isDocked()) setTicketOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  });

  // Avval yuborilmay qolgan buyurtma xabarlari bo'lsa — Telegram'ga qayta yuboramiz
  useEffect(() => {
    flushTelegram();
    window.addEventListener("online", flushTelegram);
    return () => window.removeEventListener("online", flushTelegram);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Stage />
        <Marquee />
        <WinterSale />
        <About />
        <Numbers />
        <Menu />
        <Promos />
        <Deal />
        <Combo />
        <Wheel />
        <Why />
        <BonusApp />
        <Reviews />
        <Branches />
        <Franchise />
        <Faq />
        <Track />
      </main>
      <Footer />
      <Cartbar />
      <LiveOrder />
      <DishSheet />
      <Checkout />
      <PaySheet />
      <TrackerSheet />
      <Toasts />
      <Confetti />
    </>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Shell />
    </ShopProvider>
  );
}
