import { useScrolledPast } from "./useScrolledPast";

export interface SiteHeaderCtaProps {
  /** CSS selector for the hire-me CTA banner. */
  hireMeCtaSelector: string;
  /** In-page section id (without '#') this CTA scrolls to. */
  contactHref: string;
}

export default function SiteHeaderCta({ hireMeCtaSelector, contactHref }: SiteHeaderCtaProps) {
  const visible = useScrolledPast(hireMeCtaSelector);

  return visible && (
    <a
      href={`#${contactHref}`}
      class={`site-header__cta type-button is-visible`}
    >
      Contact me
    </a>
  );
}
