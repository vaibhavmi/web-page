'use client';

import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { getBlogPost, getTopicBySlug } from '@/data/blog-data';
import Link from 'next/link';

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  const topic = getTopicBySlug(post.topic);

  return (
    <main className="min-h-screen">
      <Navigation />

      <article className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="mb-12">
            <Link
              href="/blogs"
              className="text-cyan-400 hover:text-cyan-300 font-mono text-sm mb-4 inline-block"
            >
              ← Back to all posts
            </Link>

            {/* Topic Badge */}
            {topic && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{topic.icon}</span>
                <span className="text-cyan-400 font-mono text-sm">{topic.name}</span>
              </div>
            )}

            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-gray-400 font-mono text-sm">
              <span>{post.author}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>
          </header>

          {/* Content */}
          <div
            className="prose prose-invert prose-cyan max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              lineHeight: '1.8',
            }}
          />

          <style jsx>{`
            :global(.prose h2) {
              color: #00d9ff;
              font-size: 1.75rem;
              font-weight: 700;
              margin-top: 2rem;
              margin-bottom: 1rem;
            }
            :global(.prose p) {
              color: #d1d5db;
              margin-bottom: 1rem;
            }
            :global(.prose ul) {
              color: #d1d5db;
              margin-left: 1.5rem;
              list-style-type: none;
            }
            :global(.prose li) {
              margin-bottom: 0.5rem;
              padding-left: 1.5rem;
              position: relative;
            }
            :global(.prose li::before) {
              content: '▹';
              color: #00d9ff;
              position: absolute;
              left: 0;
            }
          `}</style>
        </div>
      </article>

      <Footer />
    </main>
  );
}
