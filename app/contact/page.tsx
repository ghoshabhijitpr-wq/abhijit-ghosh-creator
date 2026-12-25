import Link from "next/link";
import { EnquiryForm } from "@/components/Forms";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";
import { meta } from "@/lib/meta";

export const metadata = meta("Contact", "Ask a question, get help with a resource or start a business enquiry.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHeader title="Get in touch" intro="Learners and brands have separate routes, so your message reaches the right place." />
      <section className="bg-white">
        <div className="wrap grid lg:grid-cols-[1.45fr_1fr]">
          <div className="py-16 lg:py-24 lg:pr-20">
            <h2 className="text-[clamp(1.8rem,3.4vw,3rem)]">General enquiries</h2>
            <p className="mt-4 mb-10 max-w-[50ch] text-lg text-ink/80">Questions, help with a resource and educational enquiries.</p>
            <EnquiryForm kind="general" button="Send message" />
          </div>
          <aside className="-mx-5 bg-coal px-5 py-16 text-soft sm:mx-0 sm:px-12 lg:my-24 lg:self-start">
            <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)]">Business enquiries</h2>
            <p className="mt-4 text-soft/80">Sponsorships, brand collaborations, product reviews and commercial partnerships.</p>
            <Link href="/collaborate#enquiry" className="btn btn-primary mt-8">Start a business enquiry</Link>
            <p className="mt-10 border-t border-soft/18 pt-6"><a href={`mailto:${site.email}`} className="link font-semibold break-all">{site.email}</a></p>
          </aside>
        </div>
      </section>
    </>
  );
}
