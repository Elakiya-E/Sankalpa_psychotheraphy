"use client";

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, BookOpen, Heart, FileText, CheckCircle } from 'lucide-react';
import { useToast } from '@/components/Toast';

// Create an icon map
const iconMap: Record<string, any> = {
    BookOpen,
    Heart,
    FileText,
    CheckCircle,
};

interface Resource {
    icon: string;
    title: string;
    desc: string;
    buttonText: string;
    comingSoon: boolean;
    isPrompts?: boolean;
    isCrisis?: boolean;
    downloadLink?: string;
}

interface ClientBlogPageProps {
    resources: Resource[];
    prompts: string[]; // kept for compatibility but not used directly here
}

export default function ClientBlogPage({ resources }: ClientBlogPageProps) {
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);
    const { showToast } = useToast();

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newsletterEmail) return;
        setIsNewsletterSubmitting(true);
        try {
            const res = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: newsletterEmail }),
            });
            if (res.ok) {
                showToast('Thank you for subscribing to our newsletter!', 'success');
                setNewsletterEmail('');
            } else {
                const data = await res.json();
                showToast(data.error || 'Failed to subscribe. Please try again.', 'error');
            }
        } catch (error) {
            showToast('An error occurred. Please try again.', 'error');
        } finally {
            setIsNewsletterSubmitting(false);
        }
    };

    return (
        <>
            {/* Resource Library */}
            <section className="section resource-library-section">
                <div className="container">
                    <div className="journal-section-intro text-center">
                        <span className="blog-hero-label">Wellness Library</span>
                        <h2>Resource Library</h2>
                        <p style={{ color: '#6B7280', fontSize: '1rem', marginTop: '0.5rem' }}>
                            Practical tools, grounding sheets, and guides designed for your healing journey.
                        </p>
                    </div>

                    <div className="resource-grid">
                        {resources.map((res, idx) => {
                            const Icon = iconMap[res.icon] || BookOpen;
                            return (
                                <div key={idx} className="resource-editorial-card" style={{ position: 'relative' }}>
                                    {res.comingSoon && <span className="resource-type" style={{ color: 'var(--warm-terracotta)' }}>Coming Soon</span>}
                                    <div className="resource-icon-wrap" style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: 'var(--radius-md)',
                                        backgroundColor: 'rgba(168, 181, 162, 0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '1rem',
                                    }}>
                                        <Icon size={24} color="#7D9182" />
                                    </div>
                                    <h3>{res.title}</h3>
                                    <p className="resource-desc">{res.desc}</p>
                                    {res.isPrompts ? (
                                        <Link
                                            href="/resources/self-reflection-prompts"
                                            className="resource-action-link"
                                            style={{
                                                border: 'none',
                                                background: 'none',
                                                cursor: 'pointer',
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: '1rem',
                                                color: 'var(--eucalyptus-green)',
                                                fontWeight: 500,
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.4rem',
                                            }}
                                        >
                                            View Prompts <ArrowRight size={14} />
                                        </Link>
                                    ) : res.isCrisis ? (
                                        <Link
                                            href="/resources/crisis-resources"
                                            className="resource-action-link"
                                            style={{
                                                border: 'none',
                                                background: 'none',
                                                cursor: 'pointer',
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: '1rem',
                                                color: 'var(--eucalyptus-green)',
                                                fontWeight: 500,
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.4rem',
                                            }}
                                        >
                                            View Resources <ArrowRight size={14} />
                                        </Link>
                                    ) : (
                                        res.comingSoon ? (
                                            <span className="resource-action-link" style={{ opacity: 0.5, pointerEvents: 'none' }}>
                                                {res.buttonText} <ArrowRight size={14} />
                                            </span>
                                        ) : (
                                            <a
                                                href={res.downloadLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="resource-action-link"
                                                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                                                download
                                            >
                                                {res.buttonText} <ArrowRight size={14} />
                                            </a>
                                        )
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="section newsletter-editorial-section">
                <div className="container">
                    <div className="newsletter-editorial-card">
                        <h2>Stay Connected</h2>
                        <p>
                            Receive occasional reflections, resources, and wellness updates from Sankalpa Counseling directly in your inbox.
                        </p>
                        <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                            <div className="newsletter-form-row">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    required
                                    aria-label="Email address"
                                    value={newsletterEmail}
                                    onChange={(e) => setNewsletterEmail(e.target.value)}
                                    disabled={isNewsletterSubmitting}
                                />
                                <button type="submit" className="btn btn-primary" disabled={isNewsletterSubmitting}>
                                    {isNewsletterSubmitting ? 'Submitting...' : 'Subscribe'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
