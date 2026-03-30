"use client";

import { gsap } from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const navigationItems = [
  {
    href: "/",
    label: "首页",
    description: "查看胜率和输赢概览",
  },
  {
    href: "/statistics",
    label: "统计",
    description: "录入每场对局结果",
  },
];

export default function NavigationMenu() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const currentItem =
    navigationItems.find((item) => item.href === pathname) ?? navigationItems[0];

  const closeMenu = useCallback(() => {
    if (!open) {
      return;
    }

    if (reducedMotion || !panelRef.current) {
      setOpen(false);
      return;
    }

    gsap.to(panelRef.current, {
      opacity: 0,
      y: -10,
      scale: 0.96,
      duration: 0.14,
      ease: "power2.in",
      onComplete: () => setOpen(false),
    });
  }, [open, reducedMotion]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        closeMenu();
      }
    }

    window.addEventListener("mousedown", handlePointerDown);

    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [closeMenu, open, reducedMotion]);

  useEffect(() => {
    if (!open || reducedMotion || !panelRef.current) {
      return;
    }

    const links = panelRef.current.querySelectorAll<HTMLElement>("[data-menu-item]");
    const panelTween = gsap.fromTo(
      panelRef.current,
      {
        opacity: 0,
        y: -10,
        scale: 0.96,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.18,
        ease: "power2.out",
      },
    );
    const linksTween = gsap.fromTo(
      links,
      {
        opacity: 0,
        y: -6,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.16,
        ease: "power1.out",
        stagger: 0.03,
        delay: 0.02,
      },
    );

    return () => {
      panelTween.kill();
      linksTween.kill();
    };
  }, [open, reducedMotion]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => {
          if (open) {
            closeMenu();
            return;
          }

          setOpen(true);
        }}
        className="filter-chip flex min-w-36 items-center justify-between gap-3 rounded-full px-4 py-3 text-left"
      >
        <span>
          <span className="block text-[11px] uppercase tracking-[0.28em] text-mahjong-muted">
            页面
          </span>
          <span className="mt-1 block font-medium text-mahjong-text">
            {currentItem.label}
          </span>
        </span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className={`h-4 w-4 text-mahjong-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <div
          ref={panelRef}
          role="menu"
          className="absolute right-0 top-full z-30 mt-2 w-64 rounded-[28px] border border-mahjong-line bg-white/98 p-2 shadow-[0_24px_52px_rgba(109,142,118,0.18)] backdrop-blur"
        >
          {navigationItems.map((item) => {
            const active = item.href === pathname;

            return (
              <Link
                key={item.href}
                href={item.href}
                data-menu-item
                onClick={() => setOpen(false)}
                className={`block rounded-[22px] px-4 py-3 ${
                  active
                    ? "bg-mahjong-primary-soft text-mahjong-primary-strong"
                    : "text-mahjong-text hover:bg-mahjong-primary-tint"
                }`}
              >
                <span className="block text-sm font-semibold">{item.label}</span>
                <span
                  className={`mt-1 block text-xs ${
                    active ? "text-mahjong-primary-strong/80" : "text-mahjong-muted"
                  }`}
                >
                  {item.description}
                </span>
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
