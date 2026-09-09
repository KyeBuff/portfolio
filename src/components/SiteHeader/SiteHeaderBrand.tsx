import { useScrolledPast } from "./useScrolledPast";

export interface SiteHeaderBrandProps {
  /** CSS selector for the homepage hero section. */
  heroSelector: string;
}

export default function SiteHeaderBrand({ heroSelector }: SiteHeaderBrandProps) {
  const visible = useScrolledPast(heroSelector);

  return visible && (
    <a
      href="/"
      class={`site-header__brand type-display--gradient type-h5 is-visible`}
      aria-label="KB — back to top"
    >
      KB
    </a>
  );
}
