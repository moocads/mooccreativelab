import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Content" },
  access: { read: () => true },
  fields: [{ name: "alt", type: "text", required: true }],
  upload: {
    // Image resizing needs sharp, which does not run on Cloudflare Workers.
    crop: false,
    focalPoint: false,
  },
};
