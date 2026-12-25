/** One definition per form, used for the inputs in the browser and the checks on the server. */
export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "select" | "textarea";
  required?: boolean;
  max?: number;
  options?: string[];
  autoComplete?: string;
  hint?: string;
  wide?: boolean;
};

const name: Field = { name: "name", label: "Your name", required: true, max: 100, autoComplete: "name" };
const email: Field = { name: "email", label: "Email", type: "email", required: true, max: 200, autoComplete: "email" };

export const forms = {
  business: {
    subject: "Partnership enquiry",
    fields: [
      { name: "company", label: "Brand or company name", required: true, max: 120, autoComplete: "organization" },
      { ...name, label: "Contact person" },
      { ...email, label: "Business email" },
      { name: "website", label: "Website", max: 200, autoComplete: "url" },
      { name: "product", label: "Product or service", required: true, max: 200 },
      {
        name: "collaboration", label: "Collaboration type", type: "select", required: true,
        options: ["Sponsored YouTube video", "Dedicated product review", "Brand integration", "Product demonstration", "Technology or AI review", "Financial product collaboration", "Affiliate partnership", "Long-term partnership", "Something else"],
      },
      { name: "budget", label: "Campaign budget (optional)", max: 100, wide: true, hint: "A range is fine." },
      { name: "message", label: "Project description", type: "textarea", required: true, max: 4000, wide: true, hint: "Goals, timing and anything the audience should know." },
    ] as Field[],
  },
  general: {
    subject: "General enquiry",
    fields: [
      name,
      email,
      { name: "topic", label: "What is this about?", type: "select", required: true, wide: true, options: ["A question", "Help with a resource", "An educational enquiry", "Feedback"] },
      { name: "message", label: "Message", type: "textarea", required: true, max: 4000, wide: true },
    ] as Field[],
  },
};
export type FormKind = keyof typeof forms;

const EMAIL = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]{2,}$/;
export const isEmail = (v: string) => v.length <= 200 && EMAIL.test(v);

export function validate(fields: Field[], data: Record<string, unknown>) {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const raw = data[f.name];
    const v = typeof raw === "string" ? raw.trim() : "";
    values[f.name] = v;
    if (!v) {
      if (f.required) errors[f.name] = f.type === "select" ? "Choose an option." : "This field is required.";
    } else if (f.type === "email" && !isEmail(v)) errors[f.name] = "Enter a full email address, like name@example.com.";
    else if (f.options && !f.options.includes(v)) errors[f.name] = "Choose an option from the list.";
    else if (f.max && v.length > f.max) errors[f.name] = `Keep this under ${f.max} characters.`;
  }
  return { values, errors, ok: Object.keys(errors).length === 0 };
}
