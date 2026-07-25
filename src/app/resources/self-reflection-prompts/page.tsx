import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const SELF_REFLECTION_PROMPTS = [
  "What makes me feel excited to get up in the morning?",
  "If I had all the money and time in the world, what would I be doing?",
  "What am I afraid of?",
  "What do I need to stop doing and start doing?",
  "What do I need to let go of from the past?",
  "Do I love myself? What do I need to do to unconditionally love myself?",
  "What does \"success\" mean to me?",
  "What do I really want in life? Not what my family, friends, or society think I should want… What do I want?",
  "What are my top three strengths? What are three things I can improve on?",
  "I am proud of myself for ___.",
  "What do I have now that I dreamed of having years ago?",
  "Am I holding onto something that is hurting me more than helping?",
  "When someone gives me a compliment, do I say \"thank you\" or refuse it? If I refuse it, where did I learn that from?",
  "Do I believe I am beautiful and worthy of love? If not, where did I learn that from?",
  "If someone tries to give me money or buy me a meal, do I accept or refuse? If I have trouble accepting money, where did that come from?",
  "What do I believe to be true about myself? Is it hurting or helping me?",
  "A cluttered or messy environment can represent a cluttered mind. What is one thing I can do right now to make my environment cleaner/more organized?",
  "What is one thing I can do today to get closer to my goal?",
  "Who or what is stopping me from doing what I want to do? Do I need them in my life? How can I change my environment or my mindset to move past them and their influence?",
  "What do I want my life to look like in five or ten years?",
];

export default function SelfReflectionPromptsPage() {
  return (
    <section className="section resource-library-section">
      <div className="container">
        <div className="journal-section-intro text-center" style={{ marginBottom: '2rem' }}>
          <span className="blog-hero-label">Self‑Reflection Prompts</span>
          <h2>Self‑Reflection Journal Prompts</h2>
          <p style={{ color: '#6B7280', fontSize: '1rem', maxWidth: '800px', margin: '0 auto' }}>
            Take a few quiet moments to reflect on these questions. There are no right or wrong answers—these prompts are designed to encourage self‑awareness and personal growth.
          </p>
        </div>
        <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
          {SELF_REFLECTION_PROMPTS.map((p, i) => (
            <li key={i} style={{ marginBottom: '0.5rem', color: '#374151' }}>{p}</li>
          ))}
        </ul>
        <Link
          href="/resources/self-reflection-prompts.pdf"
          download
          className="btn btn-primary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          Download PDF <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
