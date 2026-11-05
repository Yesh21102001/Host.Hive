import Link from "next/link";
import Image from "next/image";
import "../Home.css";
import "./Portfolio.css";
import { FaArrowRight, FaExternalLinkAlt, FaPlus, FaStar } from "react-icons/fa";
import { PROJECTS } from "../../lib/projects";

const Portfolio = () => {
  return (
    <main>
      {/* ── CASE STUDIES ───────────────────────────── */}
      <section className="section pf-cases" aria-labelledby="pf-title">
        <div className="container">
          {/* Hidden visually, kept for search engines and screen readers */}
          <h1 id="pf-title" className="pf-sr-only">Host Hive portfolio: website and e-commerce projects</h1>
          {PROJECTS.map((p, i) => (
            <article key={p.id} className={`pf-case ${i % 2 ? "pf-case--flip" : ""}`}>
              <div className="pf-case__media">
                <div className="pf-browser">
                  <div className="pf-browser__bar">
                    <i /><i /><i />
                    {p.link && <span>{p.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>}
                  </div>
                  <div className="pf-browser__screen">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      style={{ objectFit: "cover", objectPosition: "top" }}
                    />
                  </div>
                </div>
              </div>

              <div className="pf-case__body">
                <span className="pf-case__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pf-case__cat">{p.category}</span>
                <h2>{p.title}</h2>
                <p className="pf-case__subtitle">{p.subtitle}</p>
                <p className="pf-case__text">{p.description}</p>

                {(p.year || p.result) && (
                  <dl className="pf-case__facts">
                    {p.year && <div><dt>Year</dt><dd>{p.year}</dd></div>}
                    {p.result && <div><dt>Outcome</dt><dd>{p.result}</dd></div>}
                  </dl>
                )}

                {p.review && (
                  <figure className="pf-case__review">
                    <div className="pf-case__stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, j) => <FaStar key={j} />)}
                    </div>
                    <blockquote>&ldquo;{p.review.quote}&rdquo;</blockquote>
                    <figcaption><strong>{p.review.name}</strong> · {p.review.role}</figcaption>
                  </figure>
                )}

                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline pf-case__link">
                    Visit live site <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </article>
          ))}

          {/* Invitation card: the visitor's project could be next */}
          <Link href="/contact" className="pf-next">
            <span className="pf-next__icon"><FaPlus /></span>
            <span className="pf-next__copy">
              <strong>Your project could be next</strong>
              <span>Website, online store, app or platform. Tell us what you need and get a written quote within 24 hours.</span>
            </span>
            <span className="pf-next__go">Start a project <FaArrowRight /></span>
          </Link>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section className="theme-dark pf-cta">
        <div className="container pf-cta__inner">
          <span className="eyebrow">Let&apos;s work together</span>
          <h2>Have a project in mind? <span className="highlight">Let&apos;s talk.</span></h2>
          <p>Tell us what you need. We reply within 24 hours with a clear plan and a written quote.</p>
          <div className="pf-cta__actions">
            <Link href="/contact" className="btn btn-primary">Start your project <FaArrowRight /></Link>
            <Link href="/pricing" className="btn btn-outline">See pricing</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Portfolio;
