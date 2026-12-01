import "server-only";
import { projects as staticProjects, type Project } from "@/data/projects";

/**
 * Case studies for the home page and /works.
 * Phase 1: static data from src/data/projects.ts.
 * Phase 5: read from Strapi (Portfolio) via strapiFetch, keeping the Project type as the contract.
 */
export async function getProjects(): Promise<Project[]> {
  return staticProjects;
}

export async function getProjectBySlug(slug: string) {
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], projects, index };
}
