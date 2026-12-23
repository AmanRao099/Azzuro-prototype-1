import type { StaticImageData } from "next/image";
import bathroom from "@/assets/bathroom.jpg";
import diningRoom from "@/assets/dining-room.webp";
import dinner from "@/assets/dinner-pasta.jpg";
import femaleRoom from "@/assets/female-room.jpg";
import insidePod from "@/assets/inside-pod.jpg";
import lockers from "@/assets/lockers.jpg";

export type Question = {
  id: string;
  /** Short label on the button */
  label: string;
  /** Headline of the answer: the answer itself, not the question again */
  answer: string;
  detail: string;
  /** Extra words guests might type */
  keywords: string;
  image?: { src: StaticImageData; alt: string };
  /** Word-for-word excerpt from a published Google review */
  review?: { quote: string; name: string };
  /** Shown before anyone searches */
  featured?: boolean;
};

/** Shown first while the Christmas theme is on. */
export const christmasQuestion: Question = {
  id: "christmas",
  label: "Is dinner on at Christmas?",
  answer: "Yes, Christmas Eve and Christmas Day too.",
  detail: "It's free with every room, like every other night. Just tell us by 4pm that you're eating.",
  keywords: "christmas xmas eve day holiday holidays festive dinner lunch open",
  image: { src: dinner, alt: "Bowl of penne with tomato sauce" },
  featured: true,
};

export const questions: Question[] = [
  {
    id: "privacy",
    label: "Will I have privacy?",
    answer: "Yes. Every pod has a curtain.",
    detail: "You share the room, but your bed is closed off, with its own power point and a locker.",
    keywords: "private curtain pod pods capsule share dorm strangers sleep",
    image: { src: insidePod, alt: "Inside a pod, with bedding and a side curtain" },
    featured: true,
  },
  {
    id: "safety",
    label: "Are my things safe?",
    answer: "Each pod comes with a locker.",
    detail: "Common areas have CCTV, and you get your own access code that is only for you.",
    keywords: "safe safety security secure lockers theft steal valuables passport laptop cctv camera key code",
    image: { src: lockers, alt: "Pod room with a bank of white lockers" },
    featured: true,
  },
  {
    id: "clean",
    label: "Is it clean?",
    answer: "It's cleaned every day.",
    detail: "Fresh linen is included with your bed.",
    keywords: "clean cleaning hygiene dirty sheets linen bathroom shower toilet",
    image: { src: bathroom, alt: "White tiled bathroom with a glass shower screen" },
    review: { quote: "The rooms and beds are very clean.", name: "Gabriel Salesa" },
    featured: true,
  },
  {
    id: "solo",
    label: "I'm travelling alone",
    answer: "You'll be in good company.",
    detail: "Dinner at the shared table is an easy way to meet people. Want quiet? Close your curtain.",
    keywords: "solo alone single myself friends social meet people first time",
    image: { src: diningRoom, alt: "Dining room with shared tables" },
    featured: true,
  },
  {
    id: "cost",
    label: "Any extra costs?",
    answer: "The price you see is the price you pay.",
    detail: "GST is included and nothing is added at checkout. Optional extras during your stay, such as laundry, cost more.",
    keywords: "hidden fees extra charge tax gst price cost total money pay laundry washing deposit",
    featured: true,
  },
  {
    id: "change",
    label: "What if my plans change?",
    answer: "Bookings are non-refundable, so check first.",
    detail:
      "You pay in full when you book, and we don't refund cancellations, no-shows or early departures. Your rights under Australian Consumer Law still apply. Unsure about dates? Message us before you pay.",
    keywords: "cancel cancellation refund change dates plans flexible reschedule money back leave early no show",
    featured: true,
  },
  {
    id: "dinner",
    label: "Is dinner really free?",
    answer: "Yes, every night, with every room.",
    detail: "Tell us by 4pm if you're eating so our chef cooks enough. Your dinner time comes with your check-in details.",
    keywords: "dinner food free meal eat chef included hungry menu",
    image: { src: dinner, alt: "Bowl of penne with tomato sauce" },
    review: { quote: "Their chef makes great pasta!", name: "Nicole DelaPunta" },
  },
  {
    id: "checkin",
    label: "Who checks me in?",
    answer: "Our reception team, on a screen at the property.",
    detail: "They're remote, and they answer on WhatsApp 24 hours a day.",
    keywords: "reception staff front desk check in checkin help person support contact 24 hours night",
    review: { quote: "Sofia at the reception screen is kind and helpful!", name: "Eden Gaberial" },
  },
  {
    id: "times",
    label: "Can I arrive early or late?",
    answer: "Check-in starts at 3pm. Check-out is by 10am.",
    detail: "Early? Leave your bags with us and go exploring. Late? Message us on WhatsApp so we know when to expect you.",
    keywords: "early late arrive arrival time check in checkin out checkout flight midnight",
  },
  {
    id: "bags",
    label: "Can I store my bags?",
    answer: "Yes, we have luggage storage.",
    detail: "If you arrive before the 3pm check-in, leave your bags with us and go exploring.",
    keywords: "luggage bag bags baggage suitcase storage store leave",
  },
  {
    id: "parking",
    label: "Is there parking?",
    answer: "Not on site.",
    detail: "Paid parking is available nearby.",
    keywords: "parking park car drive driving garage",
    review: { quote: "no parking but plenty of paid parking close by", name: "Lloyd Francis T" },
  },
  {
    id: "women",
    label: "Is there a women-only room?",
    answer: "Yes, with its own bathroom.",
    detail: "It sleeps up to 12 women in curtained pods. Choose the Female POD room on the next page.",
    keywords: "female women woman girls ladies only gender safe",
    image: { src: femaleRoom, alt: "Female-only pod room with curtained bunks" },
  },
  {
    id: "towel",
    label: "Should I bring a towel?",
    answer: "Private rooms include them.",
    detail: "In shared pod rooms you can borrow one for a $7 refundable deposit, or bring your own.",
    keywords: "towel towels bring pack",
  },
  {
    id: "bunk",
    label: "Can I get a bottom bunk?",
    answer: "You can ask for one.",
    detail: "Tell us when you book or at check-in. We'll do our best, but we can't guarantee it.",
    keywords: "bottom bunk lower top ladder",
  },
  {
    id: "group",
    label: "Can my group stay together?",
    answer: "Yes, in a private room for up to 4, 6 or 8.",
    detail: "Set your guest number to see them. More than 8 people? Message us and we'll plan the rooms.",
    keywords: "group friends family together private room whole couple partner boyfriend girlfriend share two",
  },
  {
    id: "id",
    label: "What do I need to bring?",
    answer: "Photo ID and a credit card.",
    detail: "Bring a passport or Australian driver licence, and a valid credit card. All guests must be 18 or older.",
    keywords: "id passport licence license age 18 old kids children credit card document bring need",
  },
  {
    id: "facilities",
    label: "Wi-Fi, kitchen, air con?",
    answer: "Yes to all three.",
    detail: "Wi-Fi is free, there's a shared kitchen, and rooms have air conditioning and heating.",
    keywords: "wifi wi-fi internet kitchen cook air conditioning heating aircon facilities amenities",
  },
  {
    id: "alcohol",
    label: "Can I bring drinks?",
    answer: "No alcohol on the premises.",
    detail: "You can't bring or drink alcohol at the property.",
    keywords: "alcohol beer wine drink drinks party",
  },
];

const STOP = new Set("a an and any are at be can do does for get have how i if im in is it me my of on or the there to was we what whats when where will with you your".split(" "));

const words = (text: string) => text.toLowerCase().replace(/[^a-z0-9 -]/g, "").split(/[\s-]+/).filter(Boolean);

/** Small local search: no server and no AI, so an answer is always one we wrote. */
export function searchQuestions(query: string, from: Question[]): Question[] {
  const terms = words(query).filter((w) => w.length > 1 && !STOP.has(w));
  if (terms.length === 0) return [];
  return from
    .map((question) => {
      const known = words(`${question.label} ${question.keywords}`);
      const score = terms.reduce((sum, term) => {
        if (known.includes(term)) return sum + 2;
        return known.some((k) => (term.length > 2 && k.startsWith(term)) || (k.length > 3 && term.startsWith(k))) ? sum + 1 : sum;
      }, 0);
      return { question, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((r) => r.question);
}
