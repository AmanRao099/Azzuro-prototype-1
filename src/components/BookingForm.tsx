"use client";

import { useTrip } from "@/components/Trip";
import { addDays, nightsBetween } from "@/lib/dates";
import { site } from "@/lib/site";

/**
 * A plain GET form, so it still works if JavaScript is slow or blocked.
 * JavaScript adds default dates, date limits and campaign tags.
 */
export function BookingForm() {
  const { today, checkIn, checkOut, guests, campaign, setCheckIn, setCheckOut, setGuests } = useTrip();
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;

  return (
    <form id="book" className="booking" action={site.bookingUrl} method="get" data-event="lp_search">
      <div className="field">
        <label htmlFor="checkIn">Check-in</label>
        <input
          id="checkIn"
          name="checkIn"
          type="date"
          required
          min={today || undefined}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="checkOut">Check-out</label>
        <input
          id="checkOut"
          name="checkOut"
          type="date"
          required
          min={checkIn ? addDays(checkIn, 1) : undefined}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="guests">Guests</label>
        <select id="guests" name="guests" value={guests} onChange={(e) => setGuests(e.target.value)}>
          {Array.from({ length: site.maxGuests }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1} {i === 0 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </div>
      {campaign.map(([key, value], i) => (
        <input key={`${key}-${i}`} type="hidden" name={key} value={value} />
      ))}
      <button type="submit" className="button" data-from="hero">
        See prices
      </button>
      <p className="booking-note" aria-live="polite">
        {nights > 0 && `${nights} ${nights === 1 ? "night" : "nights"}. `}
        Price shown is what you pay.
      </p>
    </form>
  );
}
