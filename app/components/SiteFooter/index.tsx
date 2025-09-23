"use client";
import { usePathname } from "next/navigation";
import Footer from "../Footer";
import WhatsAppButton from "../WhatsAppButton";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <>
      <Footer />
      <WhatsAppButton />
    </>
  );
}


