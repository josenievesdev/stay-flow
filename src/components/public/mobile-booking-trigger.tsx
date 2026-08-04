"use client";

import { useEffect, useState } from "react";

interface MobileBookingTriggerProps {
  readonly interactionsReady: boolean;
  readonly onOpen: () => void;
  readonly overlayOpen: boolean;
}

export function MobileBookingTrigger({
  interactionsReady,
  onOpen,
  overlayOpen,
}: MobileBookingTriggerProps) {
  const [suppressedByContent, setSuppressedByContent] = useState(false);

  useEffect(() => {
    const targets = [
      document.querySelector(".home-hero"),
      document.getElementById("final-booking-cta"),
      document.getElementById("public-footer"),
    ].filter((target): target is Element => Boolean(target));
    const visibleTargets = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleTargets.add(entry.target);
          } else {
            visibleTargets.delete(entry.target);
          }
        });
        setSuppressedByContent(visibleTargets.size > 0);
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  if (!interactionsReady || overlayOpen || suppressedByContent) {
    return null;
  }

  return (
    <div className="mobile-booking-bar" data-mobile-booking-trigger="true">
      <button onClick={onOpen} type="button">
        Consultar fechas
      </button>
    </div>
  );
}
