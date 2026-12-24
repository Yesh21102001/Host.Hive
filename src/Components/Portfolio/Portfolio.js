"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import TrackedProjectLink from "./TrackedProjectLink";
import "./Portfolio.css";

function DotMark() {
  return (
    <svg className="pf-mark" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 54 }, (_, i) => {
        const radius = Math.sqrt(i + 1) * 6.1;
        const angle = i * 2.39996;
        return <circle key={i} cx={50 + radius * Math.cos(angle)} cy={50 + radius * Math.sin(angle)} r="2.8" />;
      })}
    </svg>
  );
}

function Project({ project }) {
  const { id, title, category, subtitle, description, image, alt, link, year, result, review } = project;
  const initials = title.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("");
  const content = (
    <>
      <span className="pf-shot">
        <Image src={image} alt={alt || title} fill unoptimized />
      </span>
      <span className="pf-labels">
        <span className="pf-tag">{category || "Website"}</span>
        <span className="pf-monogram" aria-hidden="true">{initials}</span>
      </span>
      <span className="pf-title">{title}{link && <FiArrowUpRight aria-hidden="true" />}</span>
    </>
  );
  return (
    <article className="pf-project">
      <h2>
        {link ? (
          <TrackedProjectLink projectId={id} href={link} ariaLabel={`Visit ${title} in a new tab`}>
            {content}
          </TrackedProjectLink>
        ) : content}
      </h2>
      <p>{description || subtitle}</p>
      {(year || result) && <p className="pf-result">{[year, result].filter(Boolean).join(" · ")}</p>}
      {review && (
        <figure>
          <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
          <figcaption>{[review.name, review.role].filter(Boolean).join(" · ")}</figcaption>
        </figure>
      )}
    </article>
  );
}

export default function Portfolio({ projects }) {
  const [filter, setFilter] = useState(null);
  const categories = new Map();
  for (const { category } of projects) {
    if (category) categories.set(category, (categories.get(category) || 0) + 1);
  }
  const visible = filter ? projects.filter(project => project.category === filter) : projects;

  return (
    <main className="pf-work">
      <div className="pf-wrap">
        <h1>Browse by category</h1>
        <div className="pf-top">
          <div className="pf-total">
            <DotMark />
            <div><strong>{projects.length}</strong> {projects.length === 1 ? "project" : "projects"}</div>
          </div>
          {categories.size > 0 && (
            <div className="pf-filters" role="group" aria-label="Filter projects">
              {[[null, projects.length], ...categories].map(([category, count]) => (
                <button key={category ?? ""} aria-pressed={category === filter} onClick={() => setFilter(category)}>
                  {category || "All projects"} <span>{count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="pf-grid" aria-live="polite">
          {visible.map(project => <Project key={project.id} project={project} />)}
          {!projects.length && <p>No projects available right now.</p>}
        </div>
        <div className="pf-links">
          <Link href="/contact">Start a project <FiArrowUpRight /></Link>
          <Link href="/pricing">See pricing <FiArrowUpRight /></Link>
        </div>
      </div>
    </main>
  );
}
