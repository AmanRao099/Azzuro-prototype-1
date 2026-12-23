"use client";

import Image from "next/image";
import { useState } from "react";
import { SeePrices, useTrip } from "@/components/Trip";
import femaleRoom from "@/assets/female-room.jpg";
import mixedRoom from "@/assets/pod-room.jpg";
import ensuiteRoom from "@/assets/ensuite-room.jpg";
import privateRoom from "@/assets/private-room.jpg";

/** "listed" is how the room is named in the live list on the booking page. */
const options = [
  {
    want: "Lowest price",
    title: "Mixed pod room",
    text: "A curtained pod in a room for 4, 6 or 8, with bathrooms shared down the hall.",
    listed: "Mixed POD Shared Bathroom",
    image: mixedRoom,
    group: false,
  },
  {
    want: "Bathroom in the room",
    title: "En-suite pod room",
    text: "The same curtained pods, with a bathroom inside the room.",
    listed: "Mixed POD En-suite Bathroom",
    image: ensuiteRoom,
    group: false,
  },
  {
    want: "Women only",
    title: "Female-only pod room",
    text: "Shared only with other women, up to 12, with a bathroom inside the room.",
    listed: "Female POD En-suite Bathroom",
    image: femaleRoom,
    group: false,
  },
  {
    want: "A room to ourselves",
    title: "Private room",
    text: "The whole room for your group of up to 4, 6 or 8, towels included.",
    listed: "Private Room",
    image: privateRoom,
    group: true,
  },
];

export function RoomPicker() {
  const [index, setIndex] = useState(0);
  const { guests } = useTrip();
  const room = options[index];

  return (
    <div className="picker">
      <fieldset className="chips">
        <legend>What matters most to you?</legend>
        {options.map((o, i) => (
          <button
            key={o.want}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            data-event="lp_room"
            data-from={o.listed}
          >
            {o.want}
          </button>
        ))}
      </fieldset>
      <div className="room" aria-live="polite">
        <Image key={room.title} className="answer-in" src={room.image} alt={room.title} quality={55} sizes="(min-width: 900px) 660px, 100vw" />
        <div>
          <h3>{room.title}</h3>
          <p>{room.text}</p>
          <p>
            On the next page, choose <strong>{room.listed}</strong>.
            {room.group && guests === "1" && (
              <>
                {" "}
                Booking for a group? <a className="link" href="#book">Set your guest number</a> first.
              </>
            )}
          </p>
          <SeePrices from={`room-${room.listed}`} />
        </div>
      </div>
    </div>
  );
}
