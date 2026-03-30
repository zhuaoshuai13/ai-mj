"use client";

import { gsap } from "gsap";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
} from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export type CustomSelectOption<T extends string> = {
  value: T;
  label: string;
  description?: string;
};

type CustomSelectProps<T extends string> = {
  label?: string;
  name?: string;
  value: T | "";
  options: CustomSelectOption<T>[];
  placeholder: string;
  onChange: (value: T | "") => void;
  appearance?: "field" | "pill";
  emptyText?: string;
};

function Chevron({ open }: { open: boolean }) {
  return (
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
  );
}

export default function CustomSelect<T extends string>({
  label,
  name,
  value,
  options,
  placeholder,
  onChange,
  appearance = "field",
  emptyText = "暂无可选项",
}: CustomSelectProps<T>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const currentOption = options.find((option) => option.value === value);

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
      if (!rootRef.current?.contains(event.target as Node)) {
        closeMenu();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu, open, reducedMotion]);

  useEffect(() => {
    if (!open || reducedMotion || !panelRef.current) {
      return;
    }

    const optionElements = panelRef.current.querySelectorAll<HTMLElement>(
      "[data-dropdown-item]",
    );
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
    const itemsTween =
      optionElements.length > 0
        ? gsap.fromTo(
            optionElements,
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
          )
        : null;

    return () => {
      panelTween.kill();
      itemsTween?.kill();
    };
  }, [open, reducedMotion]);

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const nextFocused = event.relatedTarget as Node | null;

    if (nextFocused && event.currentTarget.contains(nextFocused)) {
      return;
    }

    closeMenu();
  }

  const triggerClassName =
    appearance === "pill"
      ? "filter-chip flex w-full items-center justify-between gap-3 rounded-full px-4 py-3 text-left"
      : "field-shell flex w-full items-center justify-between gap-3 rounded-[24px] px-4 py-3 text-left";

  return (
    <div ref={rootRef} onBlur={handleBlur} className="relative">
      {name ? <input type="hidden" name={name} value={value} /> : null}
      {label ? <span className="field-label">{label}</span> : null}

      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={menuId}
        onClick={() => {
          if (open) {
            closeMenu();
            return;
          }

          setOpen(true);
        }}
        className={triggerClassName}
      >
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-mahjong-text">
            {currentOption?.label ?? placeholder}
          </span>
          {appearance === "field" ? (
            <span className="mt-1 block truncate text-xs text-mahjong-muted">
              {currentOption?.description ?? "点击展开选择项"}
            </span>
          ) : null}
        </span>
        <Chevron open={open} />
      </button>

      {open ? (
        <div
          id={menuId}
          ref={panelRef}
          role="listbox"
          className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden rounded-[28px] border border-mahjong-line bg-white/98 p-2 shadow-[0_24px_52px_rgba(109,142,118,0.18)] backdrop-blur"
        >
          {options.length > 0 ? (
            options.map((option) => {
              const active = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  data-dropdown-item
                  onClick={() => {
                    onChange(option.value);
                    closeMenu();
                  }}
                  className={`block w-full rounded-[22px] px-4 py-3 text-left ${
                    active
                      ? "bg-mahjong-primary-soft text-mahjong-primary-strong"
                      : "text-mahjong-text hover:bg-mahjong-primary-tint"
                  }`}
                >
                  <span className="block text-sm font-semibold">
                    {option.label}
                  </span>
                  {option.description ? (
                    <span className="mt-1 block text-xs text-mahjong-muted">
                      {option.description}
                    </span>
                  ) : null}
                </button>
              );
            })
          ) : (
            <div
              data-dropdown-item
              className="rounded-[22px] bg-mahjong-primary-tint px-4 py-3 text-sm text-mahjong-muted"
            >
              {emptyText}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
