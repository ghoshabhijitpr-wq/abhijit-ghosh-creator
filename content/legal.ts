import { site, disclaimer } from "./site";

/** Starting drafts. Have them reviewed by a professional before you sell. */
export const legal: Record<string, { title: string; intro: string; sections: [string, string][] }> = {
  privacy: {
    title: "Privacy Policy",
    intro: "What this website collects, why, and what you can ask for.",
    sections: [
      ["What we collect", "When you send an enquiry, we receive the details you type into the form. When you subscribe, we receive your email address. When you buy a product, the payment provider shares your contact details and payment status with us. We never receive or store your full card details."],
      ["How we use it", "We use your details to reply to you, deliver what you bought, send updates you asked for and keep the records the law requires. We don't sell your information."],
      ["Who processes it", "We rely on service providers for hosting, email delivery, payments and, where enabled, website analytics. They process information only to provide those services."],
      ["Saved in your browser", "The free checklist, planner and tracker save your entries in your own browser. They are not sent to us. Clearing your browser data removes them."],
      ["Your choices", `You can unsubscribe at any time. To see, correct or delete the information we hold about you, write to ${site.email}.`],
    ],
  },
  terms: {
    title: "Terms and Conditions",
    intro: "The rules for using this website and the products sold on it.",
    sections: [
      ["Using the website", "You may read, share links to and learn from the content here. Please don't copy, resell or republish it without written permission."],
      ["Digital products", "A purchase gives you a personal, non-transferable licence. You may not share, resell or publicly post the files or course access."],
      ["Prices and payment", "Prices are in Indian rupees. Payments are handled by a third-party payment provider under its own terms."],
      ["No guaranteed results", "Products and content are educational. Results depend on your own situation, effort and decisions, and none are promised."],
      ["Third-party links", "Some pages link to other websites. We aren't responsible for their content or practices. Affiliate links and sponsorships are disclosed."],
      ["Governing law", "These terms are governed by the laws of India."],
    ],
  },
  refunds: {
    title: "Refund Policy",
    intro: "How refunds work for digital products.",
    sections: [
      ["Digital delivery", "Files and course access are delivered electronically soon after payment. Because they can't be returned, purchases are generally final once accessed."],
      ["When we will refund you", "If a file is faulty, is not as described, never arrives, or you were charged twice, write to us within 7 days of purchase. We'll fix the problem or refund you."],
      ["How to ask", `Email ${site.email} with your payment ID and a short description. Approved refunds go back to the original payment method. The time it takes to appear depends on your bank.`],
    ],
  },
  disclaimer: {
    title: "Educational Disclaimer",
    intro: disclaimer,
    sections: [
      ["Not personal advice", `${site.name} is not acting as your financial adviser. Nothing here considers your income, goals, obligations or tolerance for risk.`],
      ["Before you decide", "Investments carry risk, including loss of the money you put in. Do your own research and speak to a suitably registered or qualified professional before acting."],
      ["Accuracy", "We try to keep information correct and current, but rules, rates and products change. Check important details with the original source."],
      ["Sponsorships", "When content is sponsored or includes affiliate links, we say so clearly."],
    ],
  },
};
