"use client";

import { useEffect, useState } from "react";
import {
  Home,
  User,
  Users,
  Newspaper,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { allNavAnchors } from "@/lib/siteData";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const NAV_ITEMS: NavItem[] = [
  { href: "#beranda", label: "Beranda", icon: Home },
  { href: "#profil", label: "Profil", icon: User },
  { href: "#ekstrakurikuler", label: "Kesiswaan", icon: Users },
  { href: "#berita", label: "Informasi", icon: Newspaper },
  { href: "#kontak", label: "Kontak", icon: Phone },
];

export default function BottomNav() {
  const [activeId, setActiveId] = useState("beranda");

  useEffect(() => {
    const sections = allNavAnchors
      .map((href) => document.getElementById(href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-88px 0px -55% 0px", threshold: [0, 0.15, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="bottom-nav" role="navigation" aria-label="Navigasi utama mobile">
      {NAV_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={`bottom-nav-item ${activeId === item.href.slice(1) ? "active" : ""} flex-1 min-w-0`}
          aria-current={activeId === item.href.slice(1) ? "page" : undefined}
        >
          <item.icon className="h-5 w-5 mx-auto" aria-hidden="true" />
          <span className="text-[10px] font-medium truncate">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}