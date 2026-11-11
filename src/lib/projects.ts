import "server-only";
import config from "@payload-config";
import { getPayload } from "payload";
import { projects as fallbackProjects, type Project } from "@/data/projects";
import type { Media, Project as ProjectDoc } from "@/payload-types";

function toProject(doc: ProjectDoc): Project {
  const image = typeof doc.image === "object" ? (doc.image as Media | null) : null;
  return {
    slug: doc.slug,
    number: doc.number,
    client: doc.client,
    category: doc.category,
    service: doc.service,
    year: doc.year,
    url: doc.url,
    image: image?.url ?? "",
    accent: doc.accent,
    summary: doc.summary,
    challenge: doc.challenge,
    approach: (doc.approach ?? []).map((row) => row.item),
    deliverables: (doc.deliverables ?? []).map((row) => row.item),
  };
}

/**
 * Published case studies from Payload, in sortOrder.
 * Falls back to the static list in src/data/projects.ts until the CMS has been seeded,
 * so the site never renders an empty Works section.
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "projects",
      where: { _status: { equals: "published" } },
      sort: "sortOrder",
      depth: 1,
      limit: 100,
    });
    if (result.docs.length > 0) return result.docs.map(toProject);
  } catch (error) {
    console.error(JSON.stringify({ level: "error", msg: "getProjects failed, using fallback", error: String(error) }));
  }
  return fallbackProjects;
}

export async function getProjectBySlug(slug: string) {
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], projects, index };
}
