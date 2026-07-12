'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { blogTopics, getBlogsByTopic } from '@/data/blog-data';
import Link from 'next/link';

export default function BlogsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-5xl font-bold mb-4 gradient-text">Blog</h1>
            <p className="text-gray-400 text-lg">
              Insights on backend engineering, distributed systems, and software architecture
            </p>
          </div>

          {/* Topics Grid */}
          <div className="space-y-16">
            {blogTopics.map((topic) => {
              const posts = getBlogsByTopic(topic.slug);

              return (
                <div key={topic.slug} className="card-animate">
                  {/* Topic Header */}
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-4xl">{topic.icon}</span>
                      <h2 className="text-3xl font-bold text-white">{topic.name}</h2>
                    </div>
                    <p className="text-gray-400 ml-14">{topic.description}</p>
                  </div>

                  {/* Posts in this topic */}
                  <div className="grid md:grid-cols-2 gap-6 ml-14">
                    {posts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blogs/${post.slug}`}
                        className="card group"
                      >
                        <div className="mb-3">
                          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                            {post.title}
                          </h3>
                          <p className="text-gray-400 text-sm font-mono">{post.date}</p>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="mt-4 text-cyan-400 text-sm font-mono group-hover:translate-x-2 transition-transform inline-block">
                          Read more →
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
