"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Loader2, Calendar, User } from "lucide-react";

interface Blog { id: string; title: string; slug: string; excerpt: string; featuredImage: string; author: string; createdAt: string; }

function fmtDate(d: string) { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }); }

export default function BlogListPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blogs?limit=20").then((r) => r.json()).then((d) => { setBlogs(d.data || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-6">
            <BookOpen size={14} className="text-[#6DD8C0]" />
            <span className="text-[#6DD8C0] text-sm font-medium">Our Blog</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Insights & <span className="bg-gradient-to-r from-[#3DC4A8] to-[#6DD8C0] bg-clip-text text-transparent">Updates</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Stay updated with the latest industry insights, company news, and expert tips from our team.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex justify-center py-12"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen size={48} className="mx-auto mb-4 text-gray-300" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">No posts yet</h2>
              <p className="text-gray-500">Check back soon for new articles and updates.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <Link key={blog.id} href={`/blog/${blog.slug}`}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover hover:border-[#3DC4A8]/40">
                  {blog.featuredImage && (
                    <div className="aspect-video bg-gray-100 overflow-hidden">
                      <img src={blog.featuredImage} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  {!blog.featuredImage && (
                    <div className="aspect-video bg-gradient-to-br from-[#e6f5f2] to-[#d0ece5] flex items-center justify-center">
                      <BookOpen size={32} className="text-[#1B8F7E]/40" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {fmtDate(blog.createdAt)}</span>
                      <span className="flex items-center gap-1"><User size={12} /> {blog.author}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#1B8F7E] transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    {blog.excerpt && <p className="text-gray-500 text-sm line-clamp-3 mb-4">{blog.excerpt}</p>}
                    <span className="inline-flex items-center gap-1 text-[#1B8F7E] text-sm font-semibold group-hover:gap-2 transition-all">
                      Read More <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
