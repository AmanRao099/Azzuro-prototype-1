"use client";

import { useEffect, useState } from "react";
import { SeePrices, TripSummary } from "@/components/Trip";
import { site } from "@/lib/site";

/** Mobile only. Appears once the booking form has scrolled away, and hides beside the closing button. */
export function StickyBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const form = document.getElementById("book");
    const closing = document.getElementById("closing");
    if (!form || !closing) return;
    let pastForm = false;
    let atClosing = false;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === form) pastForm = !e.isIntersecting && e.boundingClientRect.top < 0;
        else atClosing = e.isIntersecting;
      }
      setShown(pastForm && !atClosing);
    });
    observer.observe(form);
    observer.observe(closing);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky" data-shown={shown}>
      <div>
        <p>
          From <strong>${site.fromPrice}</strong> a night
        </p>
        <TripSummary compact />
      </div>
      <SeePrices from="sticky" />
    </div>
  );
}
