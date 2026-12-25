import { SubscribeForm } from "@/components/Forms";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";
import { meta } from "@/lib/meta";

export const metadata = meta("Free Resources", "Free checklists, planners, trackers and guides for money, productivity, AI and online income.", "/resources");

export default function Resources() {
  return (
    <>
      <PageHeader title="Start Learning. Start Growing." intro="Free tools and guides you can use right away. No sign-up, and what you type stays in your browser." />
      <section className="bg-white py-16 lg:py-24"><div className="wrap"><h2 className="sr-only">All free resources</h2><ResourceList /></div></section>
      <section id="subscribe" className="band bg-burgundy text-soft">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-end lg:gap-24">
          <div><h2 className="h-lg">Get the next one by email</h2><p className="mt-5 max-w-[46ch] text-lg text-soft/85">New resources, new videos and the occasional useful lesson.</p></div>
          <SubscribeForm />
        </div>
      </section>
    </>
  );
}
