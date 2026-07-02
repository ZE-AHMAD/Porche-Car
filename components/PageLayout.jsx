"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export default function PageLayout({ children, footerSubtitle }) {
  return (
    <main className="bg-[#030303] text-white">
      <Navbar />
      {children}
      <Footer subtitle={footerSubtitle} />
    </main>
  );
}
