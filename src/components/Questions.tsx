"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { SeePrices } from "@/components/Trip";
import { christmasQuestion, questions, searchQuestions } from "@/lib/questions";
import { whatsapp } from "@/lib/site";

const withChristmas = [christmasQuestion, ...questions];

export function Questions({ christmas }: { christmas: boolean }) {
  const all = christmas ? withChristmas : questions;
  const featured = all.filter((q) => q.featured);
  const [query, setQuery] = useState("");
  const [chosenId, setChosenId] = useState(featured[0].id);
  const [showAll, setShowAll] = useState(false);
  const answer = useRef<HTMLDivElement>(null);

  const searching = query.trim().length > 2;
  const matches = searching ? searchQuestions(query, all) : [];
  const shown = searching ? matches : showAll ? all : featured;
  const active = shown.find((q) => q.id === chosenId) ?? shown[0];

  function choose(id: string) {
    setChosenId(id);
    // On phones the answer sits below the buttons, so bring it into view once it has rendered.
    requestAnimationFrame(() => answer.current?.scrollIntoView({ block: "nearest" }));
  }

  return (
    <div className="ask">
      <div className="ask-pick">
        <label htmlFor="ask">Type a question, or tap one</label>
        <input
          id="ask"
          type="search"
          autoComplete="off"
          enterKeyHint="search"
          maxLength={160}
          placeholder="e.g. Can I store my bags?"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setChosenId("");
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        />
        <div className="chips" role="group" aria-label="Questions">
          {shown.map((q) => (
            <button
              key={q.id}
              type="button"
              aria-pressed={q.id === active?.id}
              onClick={() => choose(q.id)}
              data-event="lp_question"
              data-from={q.id}
            >
              {q.label}
            </button>
          ))}
          {!searching && !showAll && (
            <button type="button" className="more" onClick={() => setShowAll(true)}>
              More questions
            </button>
          )}
        </div>
      </div>

      <div ref={answer} className="answer" aria-live="polite">
        {active ? (
          <div key={active.id} className="answer-in">
            {active.image && (
              <Image
                src={active.image.src}
                alt={active.image.alt}
                quality={55}
                sizes="(min-width: 900px) 560px, 100vw"
              />
            )}
            <div className="answer-text">
              <h3>{active.answer}</h3>
              <p>{active.detail}</p>
              {active.review && (
                <blockquote>
                  &ldquo;{active.review.quote}&rdquo; <cite>{active.review.name}, Google review</cite>
                </blockquote>
              )}
              <div className="actions">
                <SeePrices from={`question-${active.id}`} />
                <a
                  className="link"
                  href={whatsapp(`I have a question before I book Darling Harbour: ${searching ? query.trim() : active.label}`)}
                  data-event="lp_whatsapp"
                >
                  Ask a person
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="answer-in answer-text">
            <h3>Our team can answer that one.</h3>
            <p>Send it on WhatsApp. A real person replies, 24 hours a day.</p>
            <div className="actions">
              <a
                className="button"
                href={whatsapp(`I have a question before I book Darling Harbour: ${query.trim()}`)}
                data-event="lp_whatsapp"
              >
                Send my question
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
