/**
 * Every fact shown on the page lives here, so marketing can update it in one place.
 * Source: azzurrohotels.com, checked 23 Dec 2026.
 */
export const site = {
  fromPrice: 37,
  rating: "4.8",
  reviewCount: 156,
  address: "22 Allen Street, Pyrmont NSW 2009",
  phone: "+61 440 133 104",
  phoneHref: "tel:+61440133104",
  email: "frontdesk@azzurrohotels.com",
  /** Live room list. Accepts ?checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD&guests=N */
  bookingUrl: "https://www.azzurrohotels.com/properties/darling-harbour",
  termsUrl: "https://www.azzurrohotels.com/terms-and-conditions",
  privacyUrl: "https://www.azzurrohotels.com/privacy-and-cookies",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Azzurro+Pod+Hotel+Darling+Harbour+22+Allen+Street+Pyrmont",
  maxGuests: 8,
  /** Last day (Sydney time) the Christmas theme shows. After this the page returns to normal by itself. */
  christmasUntil: "2026-12-26",
} as const;

export function whatsapp(message: string) {
  return `https://wa.me/61417008030?text=${encodeURIComponent(`Hi Azzurro! ${message}`)}`;
}

export const walks = [
  { minutes: 4, place: "Darling Harbour", distance: "280 m" },
  { minutes: 11, place: "ICC Sydney", distance: "800 m" },
  { minutes: 14, place: "Town Hall station", distance: "1.0 km" },
  { minutes: 14, place: "SEA LIFE Aquarium", distance: "1.1 km" },
];

/** Word-for-word excerpts from the Google reviews published on azzurrohotels.com. */
export const reviews = [
  {
    topic: "First hostel stay",
    quote:
      "First time trying this hostel as a backpacker, and I must say the place is so good for its price.",
    name: "Myz Lariosa",
  },
  {
    topic: "Cleanliness",
    quote: "The rooms and beds are very clean.",
    name: "Gabriel Salesa",
  },
  {
    topic: "Getting help",
    quote:
      "I made a mistake during my reservation and the customer service were very helpful, kind and understanding!",
    name: "Emilia Rosenstein",
  },
];
