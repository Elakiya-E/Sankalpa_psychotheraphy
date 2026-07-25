import Link from 'next/link';
import { ArrowLeft, Phone, Clock, Globe } from 'lucide-react';

const CRISIS_RESOURCES = [
  {
    name: "AASRA – Suicide Prevention and Emotional Support",
    description:
      "AASRA provides emotional support to individuals experiencing severe distress or suicidal thoughts. It is widely used as a depression helpline India relies on during crisis situations.",
    phone: "+91-22-2754-6669",
    availability: "24/7",
    languages: "हिंदी, English",
  },
  {
    name: "Vandrevala Foundation Mental Health Helpline",
    description:
      "The Vandrevala Foundation offers round-the-clock support for anxiety, depression, panic attacks, and suicidal thoughts. Support is available through phone calls and WhatsApp messages, with referrals provided when necessary.",
    phone: "+91-99996-66555",
    availability: "24/7",
    languages: "English, हिंदी, ગુજરાતી, বাংলা, ಕನ್ನಡ, தமிழ், తెలుగు, മലയാളം, ଓଡ଼ିଆ, मराठी, ತುಳು",
  },
  {
    name: "Tele-MANAS – National Tele Mental Health Programme",
    description:
      "Tele-MANAS is a government-run mental health helpline available across India. It operates through state-level centres, many coordinated by institutions such as NIMHANS. Counsellors provide basic psychological support, assess the level of distress, and offer referrals to nearby mental health services when required.",
    phone: "14416 or 1800-891-4416",
    availability: "24/7, 7 days a week",
    languages: "অসমীয়া, বাংলা, English, ગુજરાતી, हिंदी, ಕನ್ನಡ, മലയാളം, मराठी, नेपाली, ਪੰਜਾਬੀ, سنڌي/सिन्धी, தமிழ், తెలుగు, اردو",
  },
  {
    name: "1 Life – Crisis Support and Suicide Prevention",
    description:
      "1 Life is a non-profit organisation focused on suicide prevention. It provides support through trained mental health professionals and tele-counsellors using a non-judgmental approach. The helpline encourages individuals to seek medical or psychiatric support when required.",
    phone: "78930 78930",
    availability: "24/7, 7 days a week",
    languages: "हिंदी, English, తెలుగు, தமிழ், ಕನ್ನಡ, മലയാളം, ગુજરાતી, मराठी, ਪੰਜਾਬੀ, سنڌي, भोजपुरी, বাংলা",
  },
  {
    name: "Sneha Foundation",
    description:
      "Sneha Foundation offers emotional support to individuals dealing with anxiety, depression, loneliness, grief, or suicidal thoughts. The service focuses on listening and emotional reassurance.",
    phone: "044-2464-0050",
    availability: "10:00 am to 10:00 pm",
    languages: undefined,
  },
  {
    name: "Sumaitri",
    description:
      "Sumaitri is a crisis intervention centre for individuals experiencing depression, distress, or suicidal thoughts. It provides confidential and free emotional support through trained volunteers.",
    phone: "011-2338-9090 or +91-9315767849",
    availability: "12:30 pm to 5:00 pm, 7 days a week",
    languages: "हिंदी, English",
  },
  {
    name: "Arpita Suicide Prevention Centre",
    description:
      "Arpita Suicide Prevention Centre provides crisis counselling and suicide prevention services, particularly for individuals in eastern India.",
    phone: "+91-80-2365-5557, +91-80-2365-6667",
    availability: "7:00 am to 9:00 pm, 7 days a week",
    languages:
      "English, हिंदी, اردو, ಕನ್ನಡ, தமிழ், తెలుగు, മലയാളം, कोंकणी, অসমীয়া, ગુજરાતી, বাংলা",
  },
];

export const metadata = {
  title: "Crisis Resources | Sankalpa Counseling",
  description:
    "A list of crisis helplines and mental health support services available in India, 24/7.",
};

export default function CrisisResourcesPage() {
  return (
    <section className="section resource-library-section">
      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Back link */}
        <Link
          href="/blog"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--eucalyptus-green)',
            textDecoration: 'none',
            fontSize: '0.95rem',
            marginBottom: '2rem',
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={16} /> Back to Blog &amp; Resources
        </Link>

        {/* Hero */}
        <div className="journal-section-intro" style={{ marginBottom: '2.5rem' }}>
          <span className="blog-hero-label">Crisis Support</span>
          <h1 style={{ marginTop: '0.5rem', marginBottom: '0.75rem' }}>Crisis Resources</h1>
          <p style={{ color: '#6B7280', fontSize: '1rem', maxWidth: '680px', lineHeight: 1.7 }}>
            If you are in immediate distress or crisis, please reach out to one of the organisations below. All helplines listed are free and confidential.
          </p>
        </div>

        {/* Resource Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {CRISIS_RESOURCES.map((resource, i) => (
            <div
              key={i}
              style={{
                background: 'var(--surface-sage, #f6f7f4)',
                border: '1px solid rgba(168,181,162,0.3)',
                borderLeft: '4px solid var(--eucalyptus-green, #7D9182)',
                borderRadius: 'var(--radius-md, 12px)',
                padding: '1.5rem 1.75rem',
              }}
            >
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{resource.name}</h3>
              <p style={{ color: '#6B7280', fontSize: '0.95rem', marginBottom: '1rem', lineHeight: 1.6 }}>
                {resource.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.9rem' }}>
                <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Phone size={15} color="#7D9182" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <strong>Phone:</strong>&nbsp;{resource.phone}
                </span>
                <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Clock size={15} color="#7D9182" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <strong>Availability:</strong>&nbsp;{resource.availability}
                </span>
                {resource.languages && (
                  <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <Globe size={15} color="#7D9182" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <strong>Languages:</strong>&nbsp;{resource.languages}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p
          style={{
            marginTop: '2.5rem',
            color: '#9CA3AF',
            fontSize: '0.875rem',
            textAlign: 'center',
            lineHeight: 1.6,
          }}
        >
          If you are in immediate danger, please contact your local emergency services (112 in India).
        </p>
      </div>
    </section>
  );
}
