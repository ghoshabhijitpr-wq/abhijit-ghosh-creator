/**
 * Genuine feedback only. Leave these empty until you have real entries and
 * written permission to publish them.
 */
export type Testimonial = { quote: string; name: string; context: string; type: "customer" | "course" | "product" | "brand" };
export const testimonials: Testimonial[] = [];

/** e.g. { value: "1,000", label: "YouTube subscribers", asOf: "March 2027" } */
export const milestones: { value: string; label: string; asOf: string }[] = [];
