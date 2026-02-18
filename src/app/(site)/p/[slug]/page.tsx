"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

interface PageData { title: string; content: string; metaTitle: string; metaDesc: string; }

export default function DynamicPage() {
  const { slug } = useParams();
  const [page, setPage] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    // Use public-friendly endpoint - fetch all and filter
    fetch(`/api/blogs?slug=_check_pages_`).catch(() => null);
    // For now, use admin endpoint (pages need a public API in production)
    fetch(`/api/admin/pages?page=1&limit=100`).then((r) => {
      if (!r.ok) { setNotFound(true); setLoading(false); return null; }
      return r.json();
    }).then((d) => {
      if (!d) return;
      const pg = (d.data || []).find((p: { slug: string; status: string }) => p.slug === slug && p.status === "published");
      if (pg) setPage(pg);
      else setNotFound(true);
      setLoading(false);
    }).catch(() => { setNotFound(true); setLoading(false); });
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>;

  if (notFound || !page) return (
    <section className="gradient-hero pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Page Not Found</h1>
        <Link href="/" className="inline-flex items-center gap-2 gradient-primary text-white px-6 py-3 rounded-xl font-semibold"><ArrowLeft size={16} /> Go Home</Link>
      </div>
    </section>
  );

  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white">{page.title}</h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-a:text-[#1B8F7E]"
          dangerouslySetInnerHTML={{ __html: page.content }} />
      </section>
    </>
  );
}
