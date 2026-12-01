import { notFound } from "next/navigation";
import { INFO } from "@/lib/info";
import { Title } from "@/components/Poster";

export function generateStaticParams() {
  return Object.keys(INFO).map((slug) => ({ slug }));
}

export default async function Info({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = INFO[slug];
  if (!page) notFound();
  return (
    <div>
      <Title>{page.title}</Title>
      <div className="px-4 md:px-8 max-w-2xl space-y-3 text-sm leading-relaxed">{page.body.map((p, i) => <p key={i}>{p}</p>)}</div>
    </div>
  );
}
