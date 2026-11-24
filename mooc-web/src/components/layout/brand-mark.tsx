import Image from "next/image";
import Link from "next/link";

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" aria-label="Mooc Creative Lab home" className="inline-flex shrink-0 items-center">
      <Image
        src="/assets/brand/mooc-creative-lab-logo.svg"
        alt="Mooc Creative Lab"
        width={205}
        height={66}
        priority
        className={inverse ? "h-auto w-40 brightness-0 invert" : "h-auto w-40 lg:w-[190px]"}
      />
    </Link>
  );
}
