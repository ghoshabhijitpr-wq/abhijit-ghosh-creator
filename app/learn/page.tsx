import { LearnGrid } from "@/components/LearnGrid";
import { PageHeader } from "@/components/PageHeader";
import { meta } from "@/lib/meta";

export const metadata = meta("Learning Hub", "Personal finance, AI, online income, discipline, personal growth and digital skills, explained plainly.", "/learn");

export default function Learn() {
  return (
    <>
      <PageHeader title="The Learning Hub" intro="Start with whatever would make the biggest difference this month. You can come back for the rest." />
      <section className="bg-paper py-16 lg:py-24"><div className="wrap"><h2 className="sr-only">Subjects</h2><LearnGrid /></div></section>
    </>
  );
}
