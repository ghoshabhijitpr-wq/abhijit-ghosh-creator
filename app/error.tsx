"use client";
import { PageHeader } from "@/components/PageHeader";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <PageHeader title="Something didn't load" intro="Try again. If it keeps happening, come back in a few minutes."><button className="btn btn-primary" onClick={reset}>Try again</button></PageHeader>;
}
