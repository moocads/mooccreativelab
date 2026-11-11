/**
 * One-off: import the four case studies from src/data/projects.ts into Payload,
 * uploading each screenshot from /public into the Media collection (R2).
 * Safe to re-run: projects that already exist (by slug) are skipped.
 *
 *   npm run seed              # local D1/R2 (wrangler dev state)
 *   NODE_ENV=production npm run seed   # remote D1/R2 — run once after first deploy
 */
import fs from "fs";
import path from "path";
import config from "@payload-config";
import { getPayload } from "payload";
import { projects } from "../src/data/projects";

const payload = await getPayload({ config });

for (const [index, project] of projects.entries()) {
  const existing = await payload.find({ collection: "projects", where: { slug: { equals: project.slug } }, limit: 1 });
  if (existing.docs.length) {
    payload.logger.info(`skip ${project.slug} (exists)`);
    continue;
  }

  const filePath = path.join(process.cwd(), "public", project.image);
  const media = await payload.create({
    collection: "media",
    data: { alt: `${project.client} website homepage` },
    file: {
      data: fs.readFileSync(filePath),
      mimetype: "image/png",
      name: `${project.slug}-homepage.png`,
      size: fs.statSync(filePath).size,
    },
  });

  await payload.create({
    collection: "projects",
    data: {
      client: project.client,
      slug: project.slug,
      number: project.number,
      sortOrder: (index + 1) * 10,
      year: project.year,
      category: project.category,
      service: project.service,
      url: project.url,
      image: media.id,
      accent: project.accent,
      summary: project.summary,
      challenge: project.challenge,
      approach: project.approach.map((item) => ({ item })),
      deliverables: project.deliverables.map((item) => ({ item })),
      _status: "published",
    },
  });
  payload.logger.info(`created ${project.slug}`);
}

process.exit(0);
