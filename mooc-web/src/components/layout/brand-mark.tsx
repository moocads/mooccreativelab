import Image from "next/image";
import { Link } from "@/i18n/navigation";

export function BrandMark({ label, inverse = false }: { label: string; inverse?: boolean }) {
  return (
    <Link href="/" aria-label={label} className="inline-flex shrink-0 items-center">
      <Image
        src="/assets/brand/mooc-creative-lab-logo.svg"
        alt=""
        width={205}
        height={66}
        preload={!inverse}
        loading={inverse ? "lazy" : "eager"}
        className={inverse ? "h-auto w-40 brightness-0 invert" : "h-auto w-40"}
      />
    </Link>
  );
}
