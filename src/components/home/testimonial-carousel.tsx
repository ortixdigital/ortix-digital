"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Testimonial } from "@/lib/schema";

export function TestimonialCarousel({ reviews, googleProfile }: {
  reviews: readonly Testimonial[];
  googleProfile?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = reviews.length;
  const canBrowse = count > 1;

  function move(direction: number) {
    setActiveIndex(index => (index + direction + count) % count);
  }

  if (!count) return null;

  return <>
    <div
      className="signal-testimonial-grid"
      id="testimonial-cards"
      onTouchStart={event => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={event => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || !canBrowse) return;
        const touch = event.changedTouches[0];
        const x = touch.clientX - start.x;
        const y = touch.clientY - start.y;
        if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
      }}
    >
      {reviews.map(({ id, name, quote, company, role, image }, index) => {
        const offset = (index - activeIndex + count) % count;
        const position = offset === 0 ? "active" : offset === 1 ? "next" : offset === count - 1 ? "previous" : "hidden";
        return <figure className="signal-testimonial" data-position={position} aria-hidden={offset !== 0} key={id}>
          <blockquote><span aria-hidden="true">“</span><p>{quote}</p></blockquote>
          <figcaption>
            {image?.startsWith("/") && <Image src={image} alt="" width={48} height={48} sizes="48px" />}
            <strong>{name}</strong>
            <span>{[role, company].filter(value => value && !value.includes("TODO_REPLACE")).join(", ")}</span>
          </figcaption>
        </figure>;
      })}
    </div>
    {(canBrowse || googleProfile) && <div className="signal-testimonial-controls">
      {canBrowse && <button type="button" aria-label="Previous testimonial" aria-controls="testimonial-cards" onClick={() => move(-1)}><ArrowLeft size={22} aria-hidden="true" /></button>}
      {googleProfile && <a href={googleProfile}>View Google Reviews</a>}
      {canBrowse && <button type="button" aria-label="Next testimonial" aria-controls="testimonial-cards" onClick={() => move(1)}><ArrowRight size={22} aria-hidden="true" /></button>}
    </div>}
    {canBrowse && <p className="sr-only" role="status">Testimonial {activeIndex + 1} of {count} by {reviews[activeIndex].name}</p>}
  </>;
}
