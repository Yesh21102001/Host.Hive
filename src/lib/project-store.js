

export async function getPublicProjects() {
  const backendUrl = process.env.BACKEND_URL || "https://hosthive-backend-9uze.onrender.com";

  try {
    const response = await fetch(`${backendUrl.replace(/\/$/, "")}/api/projects`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Backend returned ${response.status}.`);
    const projects = await response.json();
    if (!Array.isArray(projects)) throw new Error("Backend returned an invalid project list.");
    return projects;
  } catch (error) {
    console.error("Could not load projects from the backend:", error);
    return [];
  }
}

