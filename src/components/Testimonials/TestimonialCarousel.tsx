import { useState } from 'preact/hooks';
import type { Testimonial } from '../../data/site';

export interface TestimonialCarouselProps {
  heading: string;
  items: Testimonial[];
}

/** Wraps @mentions in a span so they can be styled. */
function withMentions(text: string) {
  return text.split(/(@\w+)/).map((part) => (part.startsWith('@') ? <span class="testimonials__mention">{part}</span> : part));
}

/** Manual carousel: it never moves on its own, so nothing needs pausing. */
export default function TestimonialCarousel({ heading, items }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = items.length;
  const go = (i: number) => setIndex((i + count) % count);

  return (
    <>
      <div class="testimonials__head">
        <h2 id="testimonials-title" class="type-h2">{heading}</h2>
        <div class="testimonials__arrows">
          <button type="button" class="testimonials__arrow" aria-label="Previous testimonial" onClick={() => go(index - 1)}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" class="testimonials__arrow" aria-label="Next testimonial" onClick={() => go(index + 1)}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div class="testimonials__card rise">
        <div aria-live="polite" class="testimonials__viewport">
          {items.map((item, i) => (
            <figure role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`} hidden={i !== index} class="testimonials__slide">
              <svg aria-hidden="true" width="56" height="44" viewBox="0 0 56 44" class="testimonials__mark">
                <path d="M0 44V26C0 11 8 2 22 0l3 7C16 10 12 16 12 23h12v21H0Zm31 0V26C31 11 39 2 53 0l3 7c-9 3-13 9-13 16h12v21H31Z" />
              </svg>
              <blockquote>{withMentions(item.quote)}</blockquote>
              <figcaption>{item.attribution}</figcaption>
            </figure>
          ))}
        </div>
        <div class="testimonials__dots">
          {items.map((_, i) => (
            <button
              type="button"
              class={`testimonials__dot${i === index ? ' is-current' : ''}`}
              aria-label={`Show testimonial ${i + 1} of ${count}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
