/**
 * GitHub Pages 배포 시 basePath (`/snacking-web`) 를 정적 자산 URL 앞에 붙인다.
 * - next/image 는 basePath 자동 처리 X (unoptimized + static export 조합에서 이슈)
 * - <link rel="icon"> 은 metadata.icons 대신 <head><link> 직접 렌더 시 자동 처리 X
 * - 이 헬퍼로 명시적으로 prefix 를 붙여 GitHub Pages와 로컬 개발 모두 대응
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return `${BASE_PATH}/${path}`;
  return `${BASE_PATH}${path}`;
}
