import type { NextConfig } from "next";

/**
 * snacking (간식왕) — 이동식 간식 이벤트 케이터링
 * 로컬: http://localhost:7030/
 * 정적 배포: https://info-gate.github.io/snacking-web/ (GitHub Pages)
 * 최종 서버: https://snacking.wowpia.kr/ (Cloudflare Tunnel → localhost:7030)
 */

const isGhPages = process.env.DEPLOY_TARGET === "gh-pages";

const nextConfig: NextConfig = {
  // GitHub Pages 배포는 static export
  ...(isGhPages && {
    output: "export",
    basePath: "/snacking-web",
    assetPrefix: "/snacking-web/",
    trailingSlash: true,
  }),

  // Expose basePath at runtime for asset URL prefixing
  env: {
    NEXT_PUBLIC_BASE_PATH: isGhPages ? "/snacking-web" : "",
  },

  images: {
    // Static export 시 최적화 불가
    unoptimized: isGhPages,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "snacking.wowpia.kr" },
      { protocol: "https", hostname: "blog.naver.com" },
      { protocol: "https", hostname: "postfiles.pstatic.net" },
    ],
    formats: ["image/avif", "image/webp"],
  },

  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
