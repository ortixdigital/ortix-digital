import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { siteConfig } from "@/lib/siteConfig";

export const logoAvailable = existsSync(join(process.cwd(), "public", siteConfig.logoPath));

export function Brand() {
  return (
    <Link className="brand" href="/">
      {logoAvailable ? (
        <Image src={siteConfig.displayLogoPath} alt={`${siteConfig.siteName} home`} width={108} height={54} sizes="108px" unoptimized />
      ) : <span>{siteConfig.siteName}</span>}
    </Link>
  );
}
