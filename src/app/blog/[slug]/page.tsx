import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    ArrowLeft,
    Calendar,
    Clock,
} from 'lucide-react';
import { formatPublishDate } from '@/lib/blog';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

interface BlogPostPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    try {
        const posts = await prisma.blog.findMany({
            where: { status: 'PUBLISHED' },
            select: { slug: true }
        });
        return posts.map((post) => ({
            slug: post.slug,
        }));
    } catch {
        return [];
    }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;

    let post = null;
    try {
        post = await prisma.blog.findUnique({
            where: { slug }
        });
    } catch (e) {
        // Fallback to null
    }

    if (!post || post.status !== 'PUBLISHED') {
        notFound();
    }

    const title = post.title;
    const publishedAt = post.publishedAt.toISOString().split('T')[0];
    const readingTime = post.readingTime;
    const mainImage = post.mainImage;
    const excerpt = post.excerpt;
    const content = post.content;
    const category = post.categories[0] || 'Wellness';

    return (
        <>
            <section className="blog-post-hero">
                <div className="container">
                    <Link href="/blog" className="blog-back-link">
                        <ArrowLeft size={16} /> Back to Journal
                    </Link>
                    <span className="blog-category-tag">{category}</span>
                    <h1>{title}</h1>
                    <div className="blog-meta">
                        <span><Calendar size={14} /> {formatPublishDate(publishedAt)}</span>
                        <span><Clock size={14} /> {readingTime} min read</span>
                    </div>
                </div>
            </section>
            <section className="section section-bg-white">
                <div className="container blog-post-container">
                    {mainImage && (
                        <div className="blog-post-featured-image">
                            <img src={mainImage} alt={title} />
                        </div>
                    )}
                    <div className="blog-post-content">
                        <p className="blog-post-lead">{excerpt}</p>
                        <div 
                          className="blog-post-paragraph"
                          style={{ whiteSpace: 'pre-wrap', marginTop: '1.5rem', lineHeight: '1.75' }}
                          dangerouslySetInnerHTML={{ __html: content }}
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
