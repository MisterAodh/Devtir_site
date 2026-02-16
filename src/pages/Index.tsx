import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TileGrid from "@/components/TileGrid";
import Footer from "@/components/Footer";

const Index = () => {
  const [panelHeight, setPanelHeight] = useState("calc(100svh - 7.5rem)");

  useEffect(() => {
    const updatePanelHeight = () => {
      const headerHeight = document.getElementById("site-header")?.offsetHeight ?? 0;
      const footerHeight = document.getElementById("site-footer")?.offsetHeight ?? 0;
      const nextHeight = Math.max(window.innerHeight - headerHeight - footerHeight, 1);
      setPanelHeight(`${nextHeight}px`);
    };

    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            updatePanelHeight();
          })
        : null;

    if (observer && header) observer.observe(header);
    if (observer && footer) observer.observe(footer);

    updatePanelHeight();
    window.addEventListener("resize", updatePanelHeight);

    return () => {
      window.removeEventListener("resize", updatePanelHeight);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <section className="bg-black" style={{ height: panelHeight }}>
        <TileGrid fitToContainer />
      </section>
      <Footer />
    </div>
  );
};

export default Index;
