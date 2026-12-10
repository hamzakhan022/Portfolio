import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type CSSProperties } from 'react';
import { BrowserFrame } from '@/components/BrowserFrame';
import { CountUp } from '@/components/CountUp';
import { SectionHead } from '@/components/SectionHead';
import { StatusBadge } from '@/components/StatusBadge';
import { experience, hero, principles, proof, stackMarquee } from '@/content/home';
import { automation, caseStudies, moreWork } from '@/content/projects';
import { site } from '@/content/site';
import { testimonials } from '@/content/testimonials';

export function Hero() {
  const { story } = hero;
  const storyShot = caseStudies.find((c) => c.slug === story.slug)?.screenshots.hero;
  const afterPct = `${Math.round((story.after / story.before) * 100)}%`;
  const words = hero.headline.before.trim().split(/\s+/);
  const delay = (i: number) => ({ '--i': i }) as CSSProperties;
  return (
    <section className="hero" aria-labelledby="hero-title" data-spotlight>
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob" />
        <span className="hero__spot" />
      </div>
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 className="hero__title" id="hero-title">
            {words.map((w, i) => (
              <Fragment key={`${w}-${i}`}>
                <span className="w" style={delay(i + 1)}>
                  {w}
                </span>{' '}
              </Fragment>
            ))}
            <span className="w" style={delay(words.length + 1)}>
              <em>
                {hero.headline.emphasis}
                <svg className="scribble" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength={1} d="M3 13 C 40 6, 80 5, 120 9 S 175 15, 197 7" />
                </svg>
              </em>
              {hero.headline.after}
            </span>
          </h1>
          <p className="hero__sub rise" style={delay(words.length + 2)}>
            {hero.subline}
          </p>
          <div className="hero__actions rise" style={delay(words.length + 3)}>
            <a className="btn btn--glow" href="#work">
              See the work <span aria-hidden="true">↓</span>
            </a>
            <a className="arrow-link" href="#contact">
              Get in touch <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="status hero__status rise" style={delay(words.length + 4)}>
            <span className="dot dot--pulse" aria-hidden="true" />
            {site.availability}
          </p>
        </div>

        <div className="ticket-stage rise" style={delay(4)}>
          {storyShot ? (
            <div className="ticket-stage__shot" data-tilt="6" aria-hidden="true">
              <Image src={storyShot.src} alt="" fill sizes="(min-width: 960px) 440px, 80vw" priority quality={80} />
            </div>
          ) : null}
          <figure className="ticket" aria-labelledby="ticket-caption" data-tilt="14">
            <span className="ticket__glare" aria-hidden="true" />
            <div className="ticket__head ticket__layer">
              <span className="label">{story.label}</span>
              <span className="label ticket__project">{story.project}</span>
            </div>
            <dl className="ticket__rows">
              <div className="ticket__row ticket__layer">
                <dt className="label">Before</dt>
                <dd>
                  <span className="ticket__track" aria-hidden="true">
                    <span className="ticket__bar ticket__bar--before" />
                  </span>
                  <span className="ticket__num ticket__num--before">
                    {story.before} {story.unit}
                  </span>
                </dd>
              </div>
              <div className="ticket__row ticket__layer">
                <dt className="label">After</dt>
                <dd>
                  <span className="ticket__track" aria-hidden="true">
                    <span className="ticket__bar ticket__bar--after" style={{ '--w': afterPct } as CSSProperties} />
                  </span>
                  <span className="ticket__num ticket__num--after">
                    {story.after} {story.unit}
                  </span>
                </dd>
              </div>
            </dl>
            <figcaption className="ticket__caption ticket__layer" id="ticket-caption">
              {story.caption}
            </figcaption>
            <Link className="arrow-link ticket__link ticket__layer" href={`/work/${story.slug}`}>
              How I built it <span aria-hidden="true">→</span>
            </Link>
          </figure>
          <span className="ticket-stage__shadow" aria-hidden="true" />
        </div>
      </div>
      <div className="container">
        <HeroStats />
      </div>
    </section>
  );
}

/** Infinite strip of the tools I build with. Decorative: the same list is in each project's stack line. */
export function StackMarquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {stackMarquee.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label="Tools I build with">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

function HeroStats() {
  return (
    <ul className="hero-stats rise" aria-label="Results in numbers" style={{ '--i': 9 } as CSSProperties}>
      {proof.map((item) => (
        <li className="hero-stats__item" key={item.label}>
          <span className="hero-stats__num">
            {item.countTo !== undefined ? (
              <CountUp to={item.countTo} prefix={item.prefix} suffix={item.suffix} />
            ) : (
              item.display
            )}
          </span>
          <span className="hero-stats__label">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function SelectedWork() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          index="01"
          label="Selected work"
          id="work-title"
          title="Four business platforms I built end to end."
          intro="Each one has a case study: the problem, the hard parts and the numbers."
        />
        <ul className="cases">
          {caseStudies.map((c, i) => (
            <li className="case-card reveal" key={c.slug} style={{ '--i': i % 2 } as CSSProperties}>
              <div className="tilt" data-tilt="8">
                <BrowserFrame
                  shot={c.screenshots.hero}
                  urlLabel={c.urlLabel}
                  sizes="(min-width: 1340px) 640px, (min-width: 900px) 50vw, 100vw"
                  priority={i < 2}
                />
                <span className="tilt__glare" aria-hidden="true" />
              </div>
              <div className="case-card__meta">
                <StatusBadge status={c.status} />
                <span className="label case-card__kind">{c.kind}</span>
              </div>
              <h3 className="case-card__title">
                <Link href={`/work/${c.slug}`}>{c.name}</Link>
              </h3>
              <p className="case-card__result">{c.result}</p>
              <p className="stack-line">{c.facts.stack.join(' · ')}</p>
              <span className="arrow-link" aria-hidden="true">
                Read case study <span aria-hidden="true">→</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Automation() {
  return (
    <section className="section" id="automation" aria-labelledby="automation-title">
      <div className="container">
        <SectionHead
          index="02"
          label="AI & automation"
          id="automation-title"
          title="Bots and AI tools that take repetitive work off people’s desks."
        />
        <ul className="auto-grid">
          {automation.map((a, i) => (
            <li className="auto-card reveal" key={a.name} data-tilt="5" style={{ '--i': i } as CSSProperties}>
              <span className="tilt__glare" aria-hidden="true" />
              {a.image ? (
                <BrowserFrame shot={a.image} urlLabel={a.name} sizes="(min-width: 1340px) 420px, (min-width: 900px) 33vw, 100vw" />
              ) : (
                <div className="mail-flow" role="img" aria-label="Incoming supplier emails are sorted: invoices go to AutoEntry, statements and queries stay in the inbox">
                  <p className="mail-flow__head label" aria-hidden="true">
                    Inbox · today
                  </p>
                  <ul aria-hidden="true">
                    <li>
                      <span>Invoice INV-2291.pdf</span>
                      <b className="mail-flow__go">→ AutoEntry</b>
                    </li>
                    <li>
                      <span>Statement Nov.pdf</span>
                      <b>kept</b>
                    </li>
                    <li>
                      <span>Invoice 88412.pdf</span>
                      <b className="mail-flow__go">→ AutoEntry</b>
                    </li>
                    <li>
                      <span>Re: delivery query</span>
                      <b>kept</b>
                    </li>
                  </ul>
                </div>
              )}
              <p className="label">{a.status}</p>
              <h3 className="auto-card__name">{a.name}</h3>
              <p className="auto-card__summary">{a.summary}</p>
              <div className="auto-card__figure">
                <span className="auto-card__num">
                  {a.figure.countTo !== undefined ? (
                    <CountUp to={a.figure.countTo} suffix={a.figure.suffix} />
                  ) : (
                    a.figure.value
                  )}
                </span>
                <span className="auto-card__figlabel">{a.figure.label}</span>
              </div>
              <ul className="auto-card__details">
                {a.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="stack-line">{a.stack.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MoreWork() {
  return (
    <section className="section" id="more" aria-labelledby="more-title">
      <div className="container">
        <SectionHead index="03" label="More work" id="more-title" title="Other things I’ve shipped." />
        <ul className="ledger">
          {moreWork.map((m) => (
            <li className="ledger__row reveal" key={m.name}>
              <p className="ledger__when">{m.when}</p>
              <div className="ledger__main">
                <h3 className="ledger__title">{m.name}</h3>
                {m.heading ? <p className="lesson">{m.heading}</p> : null}
                <div className="ledger__body" style={{ marginTop: 'var(--space-3)' }}>
                  {m.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="ledger__aside">
                {m.image ? (
                  <BrowserFrame shot={m.image} urlLabel={m.name} sizes="(min-width: 1340px) 300px, (min-width: 900px) 25vw, 100vw" />
                ) : null}
                <p className="stack-line">{m.stack.join(' · ')}</p>
                {m.link ? (
                  <p>
                    <a className="arrow-link" href={m.link.href} target="_blank" rel="noopener noreferrer">
                      {m.link.label} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </p>
                ) : null}
                {m.note ? <p className="muted">{m.note}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowIWork() {
  return (
    <section className="band" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <SectionHead index="04" label="How I work" id="approach-title" title="Four rules I build by." />
        <ol className="principles">
          {principles.map((p, i) => (
            <li className="principle reveal" key={p.title} style={{ '--i': i } as CSSProperties}>
              <p className="principle__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="principle__title">{p.title}</h3>
              <p className="principle__body">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead index="05" label="Experience" id="experience-title" title="Experience and education." />
        <ol className="ledger">
          {experience.map((e) => (
            <li className="ledger__row reveal" key={e.org}>
              <p className="ledger__when">{e.when}</p>
              <div className="ledger__main ledger__main--wide">
                <h3 className="ledger__title">{e.org}</h3>
                <p className="ledger__sub">{e.role}</p>
                {e.body ? (
                  <p className="ledger__body" style={{ marginTop: 'var(--space-3)' }}>
                    {e.body}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Hidden until content/testimonials.ts has real LinkedIn recommendations. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="section" id="recommendations" aria-labelledby="recommendations-title">
      <div className="container">
        <SectionHead label="Recommendations" id="recommendations-title" title="What people I’ve worked with say." />
        <ul className="quotes">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="quote">
                <blockquote>
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{t.name}</strong>, {t.role}
                  {t.relationship ? <span className="muted"> · {t.relationship}</span> : null}
                  <br />
                  <a href={t.source} target="_blank" rel="noopener noreferrer">
                    View on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const rows: { label: string; value: string; href: string; download?: string; external?: boolean }[] = [
    { label: 'LinkedIn', value: 'muhammad-ameer-hamza', href: site.linkedin, external: true },
    { label: 'GitHub', value: 'hamzakhan022', href: site.github, external: true },
    { label: 'CV', value: 'Download CV (PDF)', href: site.cv, download: site.cvDownloadName },
  ];
  if (site.calendly) rows.push({ label: 'Call', value: 'Book a 30-minute call', href: site.calendly, external: true });

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title" data-spotlight>
      <div className="container">
        <div className="grid section__head">
          <p className="label" aria-hidden="true">
            06 / Contact
          </p>
          <div className="section__heading">
            <h2 className="contact__title" id="contact-title">
              Hiring, or have a process that should run itself? Let’s talk.
            </h2>
            <a
              className="contact__email"
              href={`mailto:${site.email}`}
              style={{ '--chars': site.email.length } as CSSProperties}
            >
              {site.email.split('@')[0]}
              <wbr />@{site.email.split('@')[1]}
            </a>
            <p className="contact__note">
              Based in {site.location}, {site.workSetup}.
            </p>
            <ul className="contact__links">
              {rows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(r.download ? { download: r.download } : {})}
                  >
                    <span className="label">{r.label}</span>
                    <span className="contact__value">
                      {r.value}
                      {r.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                    </span>
                    <span aria-hidden="true">{r.download ? '↓' : '↗'}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
