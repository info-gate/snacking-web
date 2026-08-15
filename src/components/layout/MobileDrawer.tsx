"use client";

import Link from "next/link";
import { X, FileText, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

const DRAWER_LINKS = [
  { href: "/menu", label: "간식 메뉴" },
  { href: "/rental", label: "장비 대여" },
  { href: "/packages", label: "패키지" },
  { href: "/events", label: "가능 행사" },
  { href: "/calculator", label: "견적 계산기" },
  { href: "/gallery", label: "갤러리" },
  { href: "/reviews", label: "후기" },
  { href: "/about", label: "소개" },
  { href: "/faq", label: "자주 묻는 질문" },
];

interface Props {
  open: boolean;
  onClose: () => void;
  currentPath: string;
}

export function MobileDrawer({ open, onClose, currentPath }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 bg-black/40 z-[55] lg:hidden transition-opacity",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 w-72 bg-ink text-white z-[60] lg:hidden shadow-2xl flex flex-col transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-5 flex items-center justify-between border-b border-white/10">
          <div className="font-display font-bold text-lg">메뉴</div>
          <button onClick={onClose} aria-label="닫기" className="p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-1 text-[15px]">
          {DRAWER_LINKS.map((item) => {
            const active = currentPath === item.href || currentPath.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "py-3 px-3 rounded-lg transition-colors",
                  active ? "bg-white/10" : "hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={BRAND.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-3 rounded-lg hover:bg-white/5"
            onClick={onClose}
          >
            Naver 블로그
          </a>
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/quote"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-brand-yellow text-ink font-semibold rounded-full"
          >
            <FileText className="w-4 h-4" />
            무료 견적 요청
          </Link>
          <a
            href={`tel:${BRAND.phoneNoHyphen}`}
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 border border-white/40 text-white font-semibold rounded-full"
          >
            <Phone className="w-4 h-4" />
            {BRAND.phone}
          </a>
        </div>
      </div>
    </>
  );
}
