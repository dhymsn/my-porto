"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY =
        window.scrollY || document.documentElement.scrollTop || 0;
      setVisible(currentScrollY > 120);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    document.documentElement.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      title="Back to top"
      data-hover="true"
      className={`group mt-1 w-10 h-10 rounded-full bg-[#ffffff]/95 hover:bg-black text-black hover:text-black border border-white/15 hover:border-white shadow-lg backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}