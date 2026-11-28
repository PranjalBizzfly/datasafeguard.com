import { countryByCode } from "./countries";

/** Shared by the contact form (while typing / on submit) and POST /api/contact (server re-check). */
export type ContactValues = { name: string; email: string; country: string; phone: string; company: string; plan: string; message: string };
export type ContactField = keyof ContactValues;
export const CONTACT_FIELDS: ContactField[] = ["name", "email", "country", "phone", "company", "plan", "message"];
export const PLAN_OPTIONS = [
  { value: "enterprise", label: "Enterprise" },
  { value: "business", label: "Business" },
  { value: "pro", label: "Pro" },
  { value: "other", label: "Something Else" },
] as const;

const NAME = /^[\p{L}][\p{L} '.]*$/u;
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/;

export function validateField(field: ContactField, raw: string, all?: Partial<ContactValues>): string {
  const v = (raw ?? "").trim();
  switch (field) {
    case "name":
      if (!v) return "Please enter your name.";
      if (!NAME.test(v)) return "Use letters, spaces, apostrophes and full stops only.";
      if (v.length < 2) return "Name must be at least 2 characters.";
      if (v.length > 60) return "Name must be 60 characters or fewer.";
      return "";
    case "email":
      if (!v) return "Please enter your email address.";
      if (v.length > 254 || !EMAIL.test(v)) return "Please enter a valid email address, like name@company.com.";
      return "";
    case "country":
      return countryByCode(v) ? "" : "Please choose a country code.";
    case "phone": {
      if (!v) return "Please enter your phone number.";
      if (!/^\d+$/.test(v)) return "Use digits only.";
      const c = countryByCode((all?.country ?? "").trim());
      const min = c?.min ?? 6, max = c?.max ?? 15;
      if (v.length < min || v.length > max) {
        const need = min === max ? `${min}` : `${min} to ${max}`;
        return `${c ? `${c.name} numbers have` : "Phone numbers have"} ${need} digits. You entered ${v.length}.`;
      }
      return "";
    }
    case "company":
      if (!v) return "Please enter your company name.";
      if (v.length < 2) return "Company name must be at least 2 characters.";
      if (v.length > 100) return "Company name must be 100 characters or fewer.";
      return "";
    case "plan":
      return PLAN_OPTIONS.some((p) => p.value === v) ? "" : "Please choose an option.";
    case "message":
      if (!v) return "Please tell us how we can help.";
      if (v.length < 10) return "Please write at least 10 characters.";
      if (v.length > 2000) return "Please keep your message under 2,000 characters.";
      return "";
  }
}

export function validateAll(values: Partial<ContactValues>): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const f of CONTACT_FIELDS) {
    const e = validateField(f, String(values[f] ?? ""), values);
    if (e) errors[f] = e;
  }
  return errors;
}
