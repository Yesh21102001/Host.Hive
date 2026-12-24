"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./Home.css";
import "./HomeLanding.css";
import QuoteForm from "./QuoteForm/QuoteForm";
import { FaArrowRight, FaCheckCircle, FaCode, FaShoppingCart, FaMobileAlt, FaSearch, FaStar, FaTimes, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaExternalLinkAlt } from "react-icons/fa";
import { faqs } from "../lib/faqs";
import { PLANS } from "../lib/pricing";
import { STATS, PHONE_DISPLAY, EMAIL, ADDRESS_LINE, HOURS_LINE } from "../lib/site";
import TrackedProjectLink from "./Portfolio/TrackedProjectLink";

const services = [
  { icon: <FaCode />, title: "Website design", desc: "Custom websites that match your brand and turn visitors into enquiries. Fast, clean and built to be found on Google.", href: "/website-development-vizag", tags: ["Business sites", "Landing pages", "Redesigns"] },
  { icon: <FaShoppingCart />, title: "E-commerce stores", desc: "Online shops with product catalogues, inventory, secure checkout and payment gateway integration.", href: "/ecommerce-website-development" },
  { icon: <FaMobileAlt />, title: "Mobile apps", desc: "Android and iOS apps, built natively or cross-platform, tested and tuned before launch.", href: "/mobile-app-development-vizag" },
  { icon: <FaSearch />, title: "SEO & growth", desc: "Search-ready pages, clear structure and measurable growth, so the right customers find you.", href: "/seo-services-vizag" },
];

const process = [
  { step: "01", title: "Discovery", desc: "We learn your business, goals and audience through structured workshops." },
  { step: "02", title: "Strategy", desc: "Wireframes, tech stack and timelines, agreed before we write any code." },
  { step: "03", title: "Design", desc: "High-fidelity designs that capture your brand. We refine them with your feedback." },
  { step: "04", title: "Development", desc: "Clean, scalable code with regular demos, so you are never in the dark." },
  { step: "05", title: "Launch", desc: "Full QA testing, performance tuning and a smooth go-live." },
  { step: "06", title: "Support", desc: "Ongoing maintenance, updates and growth support after launch." },
];

const aboutPoints = [
  { title: "Client-first", desc: "Every decision starts with your customers and your goals." },
  { title: "Transparent", desc: "Clear timelines, written quotes and regular demos." },
  { title: "Supported", desc: "Maintenance and updates long after launch day." },
  { title: "Future-ready", desc: "Modern, scalable tech that grows with you." },
];

const Stars = () => (
  <div className="hm-stars" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, j) => <FaStar key={j} />)}
  </div>
);

const Home = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [projects, setProjects] = useState([]);

  // Close the popup with the Escape key.
  useEffect(() => {
    if (!showPopup) return;
    const onKey = (e) => e.key === "Escape" && setShowPopup(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showPopup]);

  useEffect(() => {
    fetch("/api/projects")
      .then(async (response) => {
        if (!response.ok) throw new Error(`Could not load projects (${response.status}).`);
        return response.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setProjects(data);
        else throw new Error("The projects response was not a list.");
      })
      .catch((error) => console.error("Could not load published projects:", error));
  }, []);

  return (
    <main className="hm">
      {/* ── HERO ───────────────────────────────────── */}
      <section className="hm-hero">
        <div className="container hm-hero__inner">
          <span className="eyebrow">Web design &amp; app development · Visakhapatnam</span>
          <h1>
            Websites and apps that <span className="highlight">grow your business</span>
          </h1>
          <p className="hm-hero__lead">
            Host Hive is Visakhapatnam&apos;s web and app studio. We turn ideas into fast, professional
            digital experiences that customers trust.
          </p>
          <div className="hm-hero__actions">
            <button type="button" className="btn btn-primary" onClick={() => setShowPopup(true)}>
              Get started <FaArrowRight />
            </button>
            <Link href="/portfolio" className="btn btn-outline">View our work</Link>
          </div>
          <ul className="hm-hero__points">
            <li><FaCheckCircle /> Reply within 24 hours</li>
            <li><FaCheckCircle /> Transparent pricing</li>
            <li><FaCheckCircle /> Support after launch</li>
          </ul>
        </div>

        <div className="container">
          <dl className="hm-stats">
            {STATS.map((s) => (
              <div key={s.label} className="hm-stat">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── SERVICES (bento) ───────────────────────── */}
      <section className="section section--alt" id="services">
        <div className="container">
          <div className="hm-head">
            <div>
              <span className="eyebrow">What we do</span>
              <h2>Services built for <span className="highlight">growth</span></h2>
            </div>
            <p>Everything you need to build, launch and grow your digital presence, from one team.</p>
          </div>

          <div className="hm-bento">
            {services.map((s, i) => (
              <Link key={s.title} href={s.href} className={`hm-tile ${i === 0 ? "hm-tile--lead theme-dark" : ""}`}>
                <span className="hm-tile__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {s.tags && (
                  <ul className="hm-tile__tags">
                    {s.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
                <span className="hm-tile__more">Learn more <FaArrowRight /></span>
              </Link>
            ))}
            <Link href="/pricing" className="hm-tile hm-tile--cta">
              <span className="hm-tile__kicker">Clear, upfront costs</span>
              <h3>See our pricing plans</h3>
              <span className="hm-tile__more">View pricing <FaArrowRight /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT ──────────────────────────────────── */}
      <section className="section" id="about">
        <div className="container hm-about">
          <div className="hm-about__copy">
            <span className="eyebrow">Who we are</span>
            <h2>Crafting digital excellence <span className="highlight">since 2024</span></h2>
            <p>
              We are a team of designers, developers and strategists based in Visakhapatnam. We build digital
              products that do more than look good. They perform, convert and grow with your business.
            </p>
            <Link href="/contact" className="btn btn-primary">Talk to our team <FaArrowRight /></Link>
          </div>

          <div className="hm-about__media">
            <Image
              src="/images/about-team.jpg"
              alt="A Host Hive team member reviewing a client project"
              width={1200}
              height={801}
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <ul className="hm-values">
            {aboutPoints.map((p) => (
              <li key={p.title}>
                <FaCheckCircle />
                <strong>{p.title}</strong>
                <span>{p.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── PROCESS (timeline) ─────────────────────── */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">How we work</span>
            <h2>A proven <span className="highlight">six-step process</span></h2>
            <p>A clear path from first call to launch, with no surprises along the way.</p>
          </div>

          <ol className="hm-timeline">
            {process.map((p) => (
              <li key={p.step} className="hm-timeline__item">
                <span className="hm-timeline__dot">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── PRICING PREVIEW ────────────────────────── */}
      <section className="section" id="plans">
        <div className="container">
          <div className="hm-head">
            <div>
              <span className="eyebrow">Plans &amp; pricing</span>
              <h2>Clear prices, <span className="highlight">no surprises</span></h2>
            </div>
            <p>Starting prices and typical timelines. Every project gets a written quote before work begins.</p>
          </div>

          <div className="hm-plans">
            {PLANS.slice(0, 3).map((plan) => (
              <article key={plan.name} className={`hm-plan ${plan.featured ? "hm-plan--featured theme-dark" : ""}`}>
                {plan.featured && <span className="hm-plan__badge">Most popular</span>}
                <h3>{plan.name}</h3>
                <p className="hm-plan__audience">{plan.audience}</p>
                <div className={`hm-plan__price ${plan.startingPrice ? "" : "hm-plan__price--custom"}`}>
                  <strong>{plan.priceLabel}</strong>
                  <span>{plan.priceNote}</span>
                </div>
                <p className="hm-plan__timeline"><FaClock /> {plan.timeline}</p>
                <ul>
                  {plan.features.map((f) => <li key={f}><FaCheckCircle /> {f}</li>)}
                </ul>
                <button type="button" className={`btn ${plan.featured ? "btn-primary" : "btn-outline"} btn-block`} onClick={() => setShowPopup(true)}>
                  Get a quote <FaArrowRight />
                </button>
              </article>
            ))}
          </div>

          <p className="hm-plans__more">
            Need ongoing updates after launch? <Link href="/pricing">See the Care Plan and full pricing <FaArrowRight /></Link>
          </p>
        </div>
      </section>

      {/* ── CLIENT STORIES (one per portfolio project) ── */}
      <section className="section section--alt">
        <div className="container">
          <div className="hm-head">
            <div>
              <span className="eyebrow">Client stories</span>
              <h2>Trusted by <span className="highlight">real businesses</span></h2>
            </div>
            <Link href="/portfolio" className="btn btn-outline">See the full portfolio <FaArrowRight /></Link>
          </div>

          <div className="hm-quotes">
            {projects.slice(0, 3).map((p, i) => {
              const lead = i === 0;
              return (
                <figure key={p.id} className={`hm-quote ${lead ? "hm-quote--lead theme-dark" : ""}`}>
                  <span className="hm-quote__cat">{p.category}</span>
                  {p.review ? (
                    <>
                      <Stars />
                      <blockquote>&ldquo;{p.review.quote}&rdquo;</blockquote>
                    </>
                  ) : (
                    <p className="hm-quote__text">{p.description}</p>
                  )}
                  {p.result && <span className="hm-quote__result">{p.result}</span>}
                  <figcaption>
                    <span className="hm-quote__thumb">
                      <Image src={p.image} alt="" fill unoptimized sizes="64px" style={{ objectFit: "cover", objectPosition: "top left" }} />
                    </span>
                    <span>
                      <strong>{p.review ? p.review.name : p.title}</strong>
                      <small>{p.review ? `${p.review.role} · ${p.title}` : p.subtitle}</small>
                    </span>
                    {p.link && (
                      <TrackedProjectLink projectId={p.id} href={p.link} className="hm-quote__link" ariaLabel={`Visit ${p.title}`}>
                        <FaExternalLinkAlt />
                      </TrackedProjectLink>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────── */}
      <section className="section">
        <div className="container hm-faq">
          <div className="section-head section-head--center">
            <span className="eyebrow">Common questions</span>
            <h2>Questions, <span className="highlight">answered</span></h2>
          </div>
          <div className="faq__list">
            {faqs.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA + CONTACT (merged) ─────────────────── */}
      <section className="theme-dark hm-contact" id="contact">
        <div className="container hm-contact__grid">
          <div className="hm-contact__copy">
            <span className="eyebrow">Get in touch</span>
            <h2>Ready to build something <span className="highlight">incredible?</span></h2>
            <p>Tell us about your project. We will reply within 24 hours with a plan you can trust.</p>
            <ul className="contact-list">
              <li><span className="contact-list__icon"><FaPhoneAlt /></span><a href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`}>{PHONE_DISPLAY}</a></li>
              <li><span className="contact-list__icon"><FaEnvelope /></span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><span className="contact-list__icon"><FaMapMarkerAlt /></span><span>{ADDRESS_LINE}</span></li>
              <li><span className="contact-list__icon"><FaClock /></span><span>{HOURS_LINE}</span></li>
            </ul>
          </div>

          {/* The form card resets to light tokens so inputs stay readable */}
          <div className="card form-card hm-contact__form">
            <h3>Send us a message</h3>
            <p>Fill in your details and we will be in touch shortly.</p>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* ── POPUP ──────────────────────────────────── */}
      {showPopup && (
        <div className="popup-overlay" role="presentation" onClick={() => setShowPopup(false)}>
          <div
            className="popup card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="popup__close" aria-label="Close" onClick={() => setShowPopup(false)}>
              <FaTimes />
            </button>
            <h3 id="popup-title">Start your project</h3>
            <p>Fill in your details and we will get back to you within 24 hours.</p>
            <QuoteForm onSent={() => setShowPopup(false)} />
          </div>
        </div>
      )}
    </main>
  );
};

export default Home;
