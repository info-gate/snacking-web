import Link from "next/link";
import Image from "next/image";
import { BRAND, FOOTER_LINKS } from "@/lib/brand";
import { assetPath } from "@/lib/paths";

export function Footer() {
  return (
    <footer className="bg-ink text-white pt-14 pb-8">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-8 mb-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <Image src={assetPath("/images/logo.png")} alt="간식왕" width={40} height={40} className="h-10 w-auto bg-white p-1 rounded-lg" />
              <div className="font-display font-black text-xl">{BRAND.name}</div>
            </div>
            <p className="font-display italic text-lg md:text-xl leading-tight text-white/90 max-w-md">
              &quot;행사에 즐거움을 더하는<br />
              <span className="text-brand-yellow">달콤한 간식 파트너.</span>&quot;
            </p>
            <p className="mt-3 text-[13px] text-white/60">
              이동식 간식 이벤트 전문 · {BRAND.region}
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <div className="eyebrow text-brand-yellow mb-3">SERVICES</div>
            <ul className="space-y-2 text-[13px] text-white/70">
              {FOOTER_LINKS.services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow text-brand-yellow mb-3">EXPLORE</div>
            <ul className="space-y-2 text-[13px] text-white/70">
              {FOOTER_LINKS.explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow text-brand-yellow mb-3">CONTACT</div>
            <ul className="space-y-2 text-[13px] text-white/70">
              {FOOTER_LINKS.contact.map((l) =>
                "external" in l && l.external ? (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white">{l.label}</Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-col md:flex-row justify-between gap-2 text-[11px] text-white/40 font-mono">
          <div>© 2026 SNACKING · #간식왕 #경남간식왕</div>
          <div>Powered by Wowpia</div>
        </div>
      </div>
    </footer>
  );
}
