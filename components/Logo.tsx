import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({
  inverted = false,
  variant = "wordmark",
}: {
  inverted?: boolean;
  variant?: "wordmark" | "badge";
}) {
  void inverted;
  const isBadge = variant === "badge";

  return (
    <Link href="/" className="group inline-flex items-center" aria-label={`${site.name} home`}>
      <Image
        src={isBadge ? "/images/vehicles/badgeLogo.png" : "/images/cartaxiph-wordmark.png"}
        alt={isBadge ? `${site.name} emblem` : `${site.name} — 24/7 Reliable Safety`}
        width={isBadge ? 220 : 260}
        height={isBadge ? 136 : 64}
        priority={!isBadge}
        className={
          isBadge
            ? "h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            : "h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
        }
      />
    </Link>
  );
}
