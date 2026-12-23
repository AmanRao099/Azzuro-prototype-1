"use client";

import { useTrip } from "@/components/Trip";
import { openCalendar } from "@/lib/calendar";
import { nightsBetween, shortDate } from "@/lib/dates";
import { site } from "@/lib/site";

/**
 * A plain GET form, so it still works if JavaScript is slow or blocked.
 * JavaScript adds default dates, the calendar and campaign tags.
 */
export function BookingForm() {
  const { checkIn, checkOut, guests, campaign, setGuests } = useTrip();
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;

  return (
    <form id="book" className="booking" action={site.bookingUrl} method="get" data-event="lp_search">
      <DateField id="checkIn" label="Check-in" />
      <DateField id="checkOut" label="Check-out" />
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

/** The browser's own date field until JavaScript is ready, then a button that opens our calendar. */
function DateField({ id, label }: { id: "checkIn" | "checkOut"; label: string }) {
  const trip = useTrip();
  const value = trip[id];

  if (!trip.today) {
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <input id={id} name={id} type="date" required />
      </div>
    );
  }
  return (
    <div className="field">
      <label htmlFor={`${id}Button`}>{label}</label>
      <input id={id} name={id} type="hidden" value={value} />
      <button
        id={`${id}Button`}
        type="button"
        className="date"
        aria-haspopup="dialog"
        aria-label={`${label}, ${shortDate(value)}`}
        onClick={(e) =>
          openCalendar({
            form: e.currentTarget.form!,
            trigger: e.currentTarget,
            picking: id === "checkIn" ? "in" : "out",
            from: trip.checkIn,
            to: trip.checkOut,
            today: trip.today,
            onChange: trip.setDates,
          })
        }
      >
        {shortDate(value)}
      </button>
    </div>
  );
}
