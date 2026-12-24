"use client";

export default function TrackedProjectLink({ projectId, href, className, children, ariaLabel }) {
  async function trackClick() {
    try {
      const response = await fetch(`/api/projects/${encodeURIComponent(projectId)}/click`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) console.error(`Project click was not recorded (${response.status}).`);
    } catch (error) {
      console.error("Could not record project click:", error);
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={trackClick}
    >
      {children}
    </a>
  );
}
