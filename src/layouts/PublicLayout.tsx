import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function PublicLayout() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBar scrolled={scrolled} />
        <Navbar />
      </div>
      <main className="flex-1 pt-[112px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
