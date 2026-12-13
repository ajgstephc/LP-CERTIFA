"use client";

import { useEffect } from "react";

const ICON_OPEN = "M4 7h16M4 12h16M4 17h16";
const ICON_CLOSE = "M6 6l12 12M18 6L6 18";

// Branche le bouton hamburger (#menu-btn) sur le menu mobile (#mobile-menu).
export default function MobileMenu() {
  useEffect(() => {
    const button = document.getElementById("menu-btn");
    const menu = document.getElementById("mobile-menu");
    const icon = document.getElementById("menu-icon");
    if (!button || !menu) return;

    const setOpen = (open: boolean) => {
      menu.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      icon?.setAttribute("d", open ? ICON_CLOSE : ICON_OPEN);
    };

    const onToggle = () => setOpen(menu.hidden);
    const onLink = () => setOpen(false);
    const links = Array.from(menu.querySelectorAll("a"));

    button.addEventListener("click", onToggle);
    links.forEach((a) => a.addEventListener("click", onLink));
    return () => {
      button.removeEventListener("click", onToggle);
      links.forEach((a) => a.removeEventListener("click", onLink));
    };
  }, []);

  return null;
}
