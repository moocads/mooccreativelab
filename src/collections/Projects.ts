import type { CollectionConfig } from "payload";

const isLoggedIn = ({ req }: { req: { user?: unknown } }) => Boolean(req.user);

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: "Project", plural: "Projects (Works)" },
  admin: {
    useAsTitle: "client",
    group: "Content",
    defaultColumns: ["number", "client", "category", "year", "_status"],
    description: "Case studies shown on the home page and /works. Lower sort order shows first.",
  },
  defaultSort: "sortOrder",
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: "published" } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { type: "row", fields: [
      { name: "client", type: "text", required: true },
      { name: "slug", type: "text", required: true, unique: true, index: true, admin: { description: "URL: /works/<slug>. Lowercase, hyphens only." } },
    ] },
    { type: "row", fields: [
      { name: "number", type: "text", required: true, admin: { description: "Display number, e.g. 01" } },
      { name: "sortOrder", type: "number", required: true, defaultValue: 10 },
      { name: "year", type: "text", required: true },
    ] },
    { type: "row", fields: [
      { name: "category", type: "text", required: true },
      { name: "service", type: "text", required: true },
    ] },
    { name: "url", type: "text", required: true, label: "Live site URL" },
    { name: "image", type: "upload", relationTo: "media", required: true, label: "Homepage screenshot" },
    {
      name: "accent",
      type: "select",
      required: true,
      defaultValue: "blue",
      options: [
        { label: "Blue", value: "blue" },
        { label: "Green", value: "green" },
        { label: "Cream", value: "cream" },
        { label: "Red", value: "red" },
      ],
    },
    { name: "summary", type: "textarea", required: true },
    { name: "challenge", type: "textarea", required: true },
    { name: "approach", type: "array", minRows: 1, maxRows: 6, fields: [{ name: "item", type: "text", required: true }] },
    { name: "deliverables", type: "array", minRows: 1, fields: [{ name: "item", type: "text", required: true }] },
  ],
};
