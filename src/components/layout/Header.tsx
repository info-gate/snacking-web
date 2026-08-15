"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu } from "lucide-react";
import { BRAND, NAV } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { assetPath } from "@/lib/paths";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileDrawer } from "./MobileDrawer";

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-md border-b border-line">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 h-14 md:h-16 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image src={assetPath("/images/logo.png")} alt="간식왕" width={36} height={36} className="h-8 md:h-9 w-auto" priority />
            <div className="font-display font-black text-lg md:text-xl text-brand-red leading-none">
              {BRAND.name}
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-ink">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn("hover:text-brand-red transition-colors", active && "text-brand-red")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/quote"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-white bg-brand-red rounded-full hover:bg-brand-red-dark transition-colors"
            >
              무료 견적 <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-1.5 text-ink"
              aria-label="메뉴 열기"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} currentPath={pathname} />
    </>
  );
}
