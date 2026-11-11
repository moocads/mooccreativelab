import type { CollectionConfig } from "payload";

const isLoggedIn = ({ req }: { req: { user?: unknown } }) => Boolean(req.user);

export const Inquiries: CollectionConfig = {
  slug: "inquiries",
  admin: {
    useAsTitle: "name",
    group: "Leads",
    defaultColumns: ["name", "company", "service", "status", "createdAt"],
    description: "Submissions from the /inquiry form.",
  },
  defaultSort: "-createdAt",
  access: {
    // Anyone can submit the public form; only logged-in staff can read or change leads.
    create: () => true,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: "status", type: "select", defaultValue: "new", options: ["new", "contacted", "won", "lost"].map((value) => ({ label: value, value })), admin: { position: "sidebar" } },
    { type: "row", fields: [
      { name: "name", type: "text", required: true, maxLength: 200 },
      { name: "email", type: "email", required: true },
      { name: "role", type: "text", maxLength: 200 },
    ] },
    { type: "row", fields: [
      { name: "company", type: "text", maxLength: 200 },
      { name: "website", type: "text", maxLength: 500 },
      { name: "industry", type: "text", maxLength: 200 },
    ] },
    { type: "row", fields: [
      { name: "service", type: "text", maxLength: 200 },
      { name: "style", type: "text", maxLength: 200 },
    ] },
    { type: "row", fields: [
      { name: "budget", type: "text", maxLength: 200 },
      { name: "timeline", type: "text", maxLength: 200 },
    ] },
    { name: "references", type: "textarea", maxLength: 4000 },
    { name: "context", type: "textarea", maxLength: 8000 },
  ],
};
