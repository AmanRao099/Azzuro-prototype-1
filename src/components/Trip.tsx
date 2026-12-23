"use client";

import { createContext, startTransition, useContext, useEffect, useState } from "react";
import { addDays, shortDate, sydneyToday } from "@/lib/dates";
import { site } from "@/lib/site";

const CAMPAIGN_PARAM = /^(utm_\w+|gclid|gbraid|wbraid|fbclid|ttclid|msclkid)$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function useTripState() {
  const [today, setToday] = useState("");
  const [checkIn, setCheckInRaw] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [campaign, setCampaign] = useState<[string, string][]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const now = sydneyToday();
    const askedIn = params.get("checkIn") ?? "";
    const askedOut = params.get("checkOut") ?? "";
    const askedGuests = Number(params.get("guests"));
    const start = ISO_DATE.test(askedIn) && askedIn >= now ? askedIn : addDays(now, 1);

    // A transition lets the page stay responsive while the sections further down hydrate.
    startTransition(() => {
      setToday(now);
      setCheckInRaw(start);
      setCheckOut(ISO_DATE.test(askedOut) && askedOut > start ? askedOut : addDays(start, 2));
      if (Number.isInteger(askedGuests) && askedGuests >= 1 && askedGuests <= site.maxGuests) {
        setGuests(String(askedGuests));
      }
      setCampaign([...params].filter(([key]) => CAMPAIGN_PARAM.test(key)));
    });
  }, []);

  function setCheckIn(value: string) {
    setCheckInRaw(value);
    if (value && (!checkOut || checkOut <= value)) setCheckOut(addDays(value, 1));
  }

  return { today, checkIn, checkOut, guests, campaign, setCheckIn, setCheckOut, setGuests };
}

const TripContext = createContext<ReturnType<typeof useTripState> | null>(null);

/** Holds the chosen dates and guests, so every button on the page books the same stay. */
export function TripProvider({ children }: { children: React.ReactNode }) {
  return <TripContext.Provider value={useTripState()}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const trip = useContext(TripContext);
  if (!trip) throw new Error("useTrip must be used inside TripProvider");
  return trip;
}

/** Submits the booking form in the hero from anywhere on the page. */
export function SeePrices({ from }: { from: string }) {
  return (
    <button type="submit" form="book" className="button" data-from={from}>
      See prices
    </button>
  );
}

export function TripSummary({ compact = false }: { compact?: boolean }) {
  const { checkIn, checkOut, guests } = useTrip();
  if (!checkIn || !checkOut) return <a href="#book">Choose your dates</a>;
  return (
    <a href="#book">
      {shortDate(checkIn, !compact)} to {shortDate(checkOut, !compact)}, {guests} {guests === "1" ? "guest" : "guests"}
      <span className="sr"> (change)</span>
    </a>
  );
}
