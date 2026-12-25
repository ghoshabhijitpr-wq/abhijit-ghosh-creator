import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <PageHeader title="This page isn't here" intro="The link may be old, or the address may have a typo.">
      <div className="flex flex-wrap gap-3"><Link href="/" className="btn btn-primary">Go to the homepage</Link><Link href="/learn" className="btn btn-ghost">Open the Learning Hub</Link></div>
    </PageHeader>
  );
}
