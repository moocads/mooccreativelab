"use client";

import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// The chat code (AI SDK, recorder) only loads after the first click.
const MomoPanel = dynamic(() => import("./momo-panel").then((mod) => mod.MomoPanel), { ssr: false });

/** Fixed bottom-right entry point to Momo on every page. */
export function MomoLauncher() {
  const t = useTranslations("Momo");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => {
            setMounted(true);
            setOpen(true);
          }}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-3 font-bold text-white shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-offset-4 sm:right-6 sm:bottom-6"
        >
          <MessageCircle size={20} aria-hidden="true" />
          <span>{t("open")}</span>
        </button>
      )}
      {mounted && <MomoPanel open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
