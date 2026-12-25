import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/Store";
import { products } from "@/content/products";
import { meta } from "@/lib/meta";

export const metadata = meta("Digital Products", "Courses, guides, templates and e-books on money, AI, discipline and earning online.", "/products");

export default function Products() {
  return (
    <>
      <PageHeader title="Knowledge Worth Investing In." intro="Practical resources designed to help you learn faster, make informed decisions and build valuable skills." />
      <section className="bg-coal pt-14 pb-28 text-soft"><div className="wrap"><h2 className="sr-only">All products</h2><ProductGrid products={products} filter /></div></section>
    </>
  );
}
