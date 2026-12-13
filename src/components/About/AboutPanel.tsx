import { useEffect, useRef, useState } from 'preact/hooks';
import type { Job } from '../../data/site';

export interface AboutPanelProps {
  heading: string;
  paragraphs: string[];
  skills: string[];
  jobs: Job[];
  timelineHeading: string;
  timelineHint: string;
  backLabel: string;
}

/**
 * About section: an overview on the left, a timeline of roles on the right.
 * Selecting a role swaps the left column for that role's details.
 */
export default function AboutPanel({ heading, paragraphs, skills, jobs, timelineHeading, timelineHint, backLabel }: AboutPanelProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const panelHeading = useRef<HTMLHeadingElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const focusAfter = useRef<'panel' | number | null>(null);

  // Move focus once the new content has rendered: to the role's heading, or back to its button.
  useEffect(() => {
    const target = focusAfter.current;
    focusAfter.current = null;
    if (target === 'panel') panelHeading.current?.focus();
    else if (typeof target === 'number') buttons.current[target]?.focus();
  }, [selected]);

  const select = (i: number) => {
    if (selected === i) {
      setSelected(null);
      return;
    }
    focusAfter.current = 'panel';
    setSelected(i);
  };

  const clear = () => {
    focusAfter.current = selected;
    setSelected(null);
  };

  const job = selected === null ? null : jobs[selected];

  return (
    <div class="about__grid">
      <div>
        <h2 id="about-title" class="type-h2 about__title">{heading}</h2>
        <div id="job-panel">
          {job ? (
            <div class="about__job">
              <p class="pill">{job.dates}</p>
              <h3 ref={panelHeading} tabIndex={-1} class="about__job-title">{job.title}</h3>
              <p class="about__job-org">{job.org}</p>
              <ul class="about__job-points">
                {job.points.map((point) => (
                  <li>{point}</li>
                ))}
              </ul>
              <button type="button" class="btn btn--ghost about__back" onClick={clear}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
                {backLabel}
              </button>
            </div>
          ) : (
            <div>
              {paragraphs.map((p, i) => (
                <p class={i === 0 ? 'about__lead' : 'about__para'}>{p}</p>
              ))}
              <ul class="about__skills" aria-label="Core stack">
                {skills.map((skill) => (
                  <li>{skill}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 class="about__timeline-title">{timelineHeading}</h3>
        <p class="about__hint">{timelineHint}</p>
        <ol class="about__timeline">
          {jobs.map((item, i) => {
            const open = selected === i;
            return (
              <li class="about__row">
                <button
                  type="button"
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  class={`about__role${open ? ' is-open' : ''}`}
                  aria-expanded={open}
                  aria-controls="job-panel"
                  onClick={() => select(i)}
                >
                  <span class="about__years">{item.years}</span>
                  <span class="about__role-text">
                    <span>
                      <strong>{item.title}</strong>, {item.org}
                    </span>
                    {open && <span class="about__summary">{item.summary}</span>}
                  </span>
                  <svg aria-hidden="true" class="about__chevron" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
