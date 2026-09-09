import { useScrolledPast } from "./useScrolledPast";

export interface SiteHeaderBrandProps {
  /** CSS selector for the homepage hero section. */
  heroSelector: string;
}

export default function SiteHeaderBrand({ heroSelector }: SiteHeaderBrandProps) {
  const visible = useScrolledPast(heroSelector);

  return (
    <a
      href="/"
      class={`site-header__brand type-h5${visible ? " is-visible" : ""}`}
      aria-label="KB — back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      KB
    </a>
  );
}
