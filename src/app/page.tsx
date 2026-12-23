import { BedIcon, FanIcon, ForkKnifeIcon, LockKeyIcon, PlugIcon, StarIcon, TreeEvergreenIcon, WhatsappLogoIcon, WifiHighIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { Suspense } from "react";
import { Analytics } from "@/components/Analytics";
import { BookingForm } from "@/components/BookingForm";
import { Questions } from "@/components/Questions";
import { RoomPicker } from "@/components/RoomPicker";
import { StickyBar } from "@/components/StickyBar";
import { SeePrices, TripProvider, TripSummary } from "@/components/Trip";
import { sydneyToday } from "@/lib/dates";
import { reviews, site, walks, whatsapp } from "@/lib/site";
import diningRoom from "@/assets/dining-room.webp";
import dinnerTray from "@/assets/dinner-tray.webp";
import hero from "@/assets/hero.webp";

const included = [
  { Icon: ForkKnifeIcon, text: "Dinner every night" },
  { Icon: BedIcon, text: "Linen and curtain" },
  { Icon: PlugIcon, text: "Power point" },
  { Icon: LockKeyIcon, text: "Locker" },
  { Icon: WifiHighIcon, text: "Free Wi-Fi" },
  { Icon: FanIcon, text: "Air con and heating" },
];

const [leadReview, ...otherReviews] = reviews;

/** Rebuild the static page hourly, so the Christmas theme ends on time without a new release. */
export const revalidate = 3600;

export default function Page() {
  const christmas = sydneyToday() <= site.christmasUntil;

  return (
    <TripProvider>
      <section className="hero">
        <Image
          className="hero-photo"
          src={hero}
          alt="Curtained pod beds in a room at Azzurro Darling Harbour"
          fill
          preload
          fetchPriority="high"
          quality={55}
          sizes="100vw"
        />
        {christmas && <div className="snow" aria-hidden />}
        <header className="header wrap">
          <span className="logo">
            Azzurro<i>.</i>
          </span>
          <a className="chat" href="#questions">
            Questions?
          </a>
        </header>
        <div className="hero-copy wrap">
          <a className="rating" href="#reviews">
            <StarIcon size={18} weight="fill" aria-hidden />
            <strong>{site.rating}</strong> from {site.reviewCount} Google reviews
          </a>
          <h1>
            {christmas ? "Christmas by Darling Harbour." : "Your own pod by Darling Harbour."}{" "}
            <em>Dinner&rsquo;s on us.</em>
          </h1>
          <p className="lead">
            {christmas ? "Your own pod from " : "From "}
            <strong>${site.fromPrice} a night</strong>, a 4 minute walk from the harbour.
          </p>
        </div>
      </section>

      <main>
        <div className="wrap booking-wrap">
          <BookingForm />
        </div>

        <section id="questions" className="wrap">
          <h2>What would you like to know?</h2>
          <p className="sub">Straight answers before you book.</p>
          {/* Suspense boundaries hydrate separately, which avoids one long task on slow phones */}
          <Suspense>
            <Questions christmas={christmas} />
          </Suspense>
        </section>

        <section className="paper">
          <div className="wrap dinner">
            <div className="dinner-text">
              {christmas && <TreeEvergreenIcon className="tree" size={40} weight="duotone" aria-hidden />}
              <h2>{christmas ? "Christmas dinner, with company" : "Come home to dinner"}</h2>
              <p className="sub">
                {christmas
                  ? "Our chef cooks on Christmas Eve and Christmas Day too, free with every room. Far from family? Pull up a chair."
                  : "Our chef cooks every night, and it\u2019s included with every room. One less meal to buy, and an easy way to meet people."}
              </p>
            </div>
            <Image className="reveal" src={dinnerTray} alt="Tray of penne in tomato sauce topped with cheese and herbs" quality={55} sizes="(min-width: 900px) 640px, 100vw" />
            <Image className="reveal" src={diningRoom} alt="The dining room at Allen Street" quality={55} sizes="(min-width: 900px) 560px, 60vw" />
          </div>
        </section>

        <section className="wrap">
          <h2>Find your room</h2>
          <Suspense>
            <RoomPicker />
          </Suspense>
          <h3 className="included-title">Every bed includes</h3>
          <ul className="included">
            {included.map(({ Icon, text }) => (
              <li key={text}>
                <Icon size={24} aria-hidden /> {text}
              </li>
            ))}
          </ul>
        </section>

        <section id="reviews" className="paper">
          <div className="wrap reviews">
            <figure>
              <blockquote>&ldquo;{leadReview.quote}&rdquo;</blockquote>
              <figcaption>{leadReview.name}, Google review</figcaption>
            </figure>
            <div>
              {otherReviews.map((r) => (
                <figure key={r.name}>
                  <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption>{r.name}, Google review</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap">
          <h2>Walk to the harbour and the city</h2>
          <p className="sub">
            {site.address}.{" "}
            <a className="link" href={site.mapsUrl} target="_blank" rel="noopener">
              Open&nbsp;the&nbsp;map
            </a>
          </p>
          <ul className="walks">
            {walks.map((w) => (
              <li key={w.place}>
                <strong>
                  {w.minutes} <span>min</span>
                </strong>
                {w.place}
              </li>
            ))}
          </ul>
        </section>

        <section id="closing" className="paper">
          <div className="wrap closing">
          <h2>{christmas ? "Spend Christmas in Sydney" : "Ready when you are"}</h2>
          <p className="trip">
            <TripSummary />
          </p>
          <div className="actions">
            <SeePrices from="closing" />
            <a
              className="button secondary"
              href={whatsapp("I'd like to check something before I book Darling Harbour.")}
              data-event="lp_whatsapp"
            >
              <WhatsappLogoIcon size={20} aria-hidden /> Ask a person
            </a>
          </div>
          <p className="terms">
            Before you pay: bookings are non-refundable, and guests must be 18 or older with photo ID.{" "}
            <a className="link" href={site.termsUrl}>
              Read the terms
            </a>
          </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span className="logo">
            Azzurro<i>.</i>
          </span>
          <p>Pod Hotel Darling Harbour, {site.address}</p>
          <nav aria-label="Contact and legal">
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.privacyUrl}>Privacy</a>
          </nav>
        </div>
      </footer>

      <StickyBar />
      <Analytics />
    </TripProvider>
  );
}
