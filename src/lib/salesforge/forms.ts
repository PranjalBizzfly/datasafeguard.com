/**
 * Salesforge forms list: every lead form on this site that is sent to a Salesforge inbound webhook.
 * Adding a form later = add one entry here, then make its submit handler call sendLeadToSalesforge(<id>, values, tracking).
 *
 * Not sent: none. The site has exactly one lead form today (the contact form at /contact, also reached from every
 * "Contact Sales" button). There are no pop-up, landing-page, newsletter or third-party embedded forms
 * (the search box is not a lead form).
 *
 * Plain .ts imports only (no "@/" aliases), so the test-lead command and tests can run it with plain Node.
 */
export type ProductRule =
  | { fixed: string }
  | { field: string; options: string[]; labels?: Record<string, string> }
  | { fromPage: true };

export type SalesforgeForm = {
  name: string;
  /** Our lead key → their form field name. Standard lead keys only (first_name + last_name may replace name). */
  fields: Partial<Record<"name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes", string>>;
  /** Their field names passed through as extra keys. */
  extras?: string[];
  product?: ProductRule;
  /** Left out = default listener. Otherwise one upper-case word, e.g. "BOOKING". */
  route?: string;
};

export const SALESFORGE_FORMS: Record<string, SalesforgeForm> = {
  contact: {
    name: "Contact sales",
    // The route handler builds `phone` as +<dial code><number> from the form's country picker and phone box.
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company"],
    // "Interested In" dropdown. Values are plan ids; labels are the plain names Salesforge matches to its catalog.
    // "other" (Something Else) is not a product, so no product is sent for it.
    product: {
      field: "plan",
      options: ["enterprise", "business", "pro"],
      labels: { enterprise: "Enterprise", business: "Business", pro: "Pro" },
    },
  },
};
