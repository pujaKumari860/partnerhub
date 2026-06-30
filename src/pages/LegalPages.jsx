import { Link } from 'react-router-dom';
import { FiHome, FiAlertTriangle } from 'react-icons/fi';
import Button from '../components/ui/Button';

const legalSections = (type) => type === 'privacy' ? [
  { title: '1. Information We Collect', body: 'We collect information you provide directly, such as your name, email, location, and profile details, as well as usage data to improve our services.' },
  { title: '2. How We Use Your Information', body: 'We use your information to provide and improve PartnerHub, facilitate connections between users, send notifications, and ensure platform safety.' },
  { title: '3. Information Sharing', body: 'We do not sell your personal data. We may share information with service providers who help us operate the platform, or as required by law.' },
  { title: '4. Data Security', body: 'We implement industry-standard security measures to protect your data, including encryption and access controls.' },
  { title: '5. Your Rights', body: 'You may access, update, or delete your personal information at any time through your account settings.' },
  { title: '6. Cookies', body: 'We use cookies to remember your preferences, such as theme selection, and to analyze platform usage.' },
  { title: '7. Changes to This Policy', body: 'We may update this policy periodically. We will notify users of significant changes via email or in-app notification.' },
] : [
  { title: '1. Acceptance of Terms', body: 'By accessing or using PartnerHub, you agree to be bound by these Terms & Conditions and our Privacy Policy.' },
  { title: '2. User Accounts', body: 'You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your account credentials.' },
  { title: '3. User Conduct', body: 'Users must not engage in harassment, fraud, or any illegal activity. PartnerHub reserves the right to suspend accounts that violate these terms.' },
  { title: '4. Content Ownership', body: 'You retain ownership of content you post, but grant PartnerHub a license to display and distribute it within the platform.' },
  { title: '5. Limitation of Liability', body: 'PartnerHub is a platform for connecting users and is not responsible for the actions, conduct, or outcomes of in-person meetings arranged through the service.' },
  { title: '6. Termination', body: 'We reserve the right to terminate or suspend accounts that violate our community guidelines or terms of service.' },
  { title: '7. Governing Law', body: 'These terms are governed by the laws of India, and any disputes will be resolved in the courts of Bengaluru, Karnataka.' },
];

function LegalPage({ title, type }) {
  const sections = legalSections(type);
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-extrabold mb-2">{title}</h1>
      <p className="mb-10 text-sm" style={{ color: 'var(--text-tertiary)' }}>Last updated: January 2024</p>
      <div className="space-y-8">
        {sections.map((s) => (
          <div key={s.title}>
            <h3 className="font-bold text-lg mb-2">{s.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return <LegalPage title="Privacy Policy" type="privacy" />;
}

export function Terms() {
  return <LegalPage title="Terms & Conditions" type="terms" />;
}

export function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'var(--brand-light)' }}>
        <FiAlertTriangle size={32} style={{ color: 'var(--brand)' }} />
      </div>
      <h1 className="text-6xl font-extrabold mb-3 gradient-text">404</h1>
      <h2 className="text-xl font-bold mb-2">Page not found</h2>
      <p className="max-w-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to="/">
        <Button icon={FiHome}>Back to Home</Button>
      </Link>
    </div>
  );
}
