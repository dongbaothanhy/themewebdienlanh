"use client";
import { usePathname } from "next/navigation";
import TopBar from "../TopBar";
import Navbar from "../Navbar";

export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <>
      <TopBar />
      <Navbar />
    </>
  );
}


