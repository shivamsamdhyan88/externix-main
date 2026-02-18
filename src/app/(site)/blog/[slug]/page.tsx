"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Loader2 } from "lucide-react";

interface Blog { title: string; content: string; author: string; featuredImage: string; metaTitle: string; metaDesc: string; createdAt: string; }

function fmtDate(d: string) { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }); }

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/blogs?slug=${slug}`).then((r) => {
      if (!r.ok) { setNotFound(true); setLoading(false); return null; }
      return r.json();
    }).then((d) => { if (d) { setBlog(d); setLoading(false); } }).catch(() => { setNotFound(true); setLoading(false); });
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>;

  if (notFound || !blog) return (
    <section className="gradient-hero pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Post Not Found</h1>
        <Link href="/blog" className="inline-flex items-center gap-2 gradient-primary text-white px-6 py-3 rounded-xl font-semibold"><ArrowLeft size={16} /> Back to Blog</Link>
      </div>
    </section>
  );

  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-gray-300 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{blog.title}</h1>
          <div className="flex items-center gap-4 text-gray-300 text-sm">
            <span className="flex items-center gap-1.5"><User size={14} /> {blog.author}</span>
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {fmtDate(blog.createdAt)}</span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          {blog.featuredImage && (
            <img src={blog.featuredImage} alt={blog.title} className="w-full rounded-2xl mb-8 shadow-lg" />
          )}
          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-a:text-[#1B8F7E] prose-strong:text-gray-900 prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: blog.content }} />
        </div>
      </section>
    </>
  );
}
