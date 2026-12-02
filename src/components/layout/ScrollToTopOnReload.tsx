"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToTopOnReload() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    // Store the browser's original scroll restoration setting.
    const previousScrollRestoration = window.history.scrollRestoration;

    // Disable automatic browser scroll restoration.
    window.history.scrollRestoration = "manual";

    // Start the homepage from the Hero section.
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    // Restore the original browser setting during cleanup.
    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, [pathname]);

  return null;
}
