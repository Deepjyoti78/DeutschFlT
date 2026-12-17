import type { Metadata } from 'next';
import { LegalPageShell, LegalSection } from '@/components/layout/LegalPageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy | DeutschFIT',
  description:
    'Privacy Policy explaining how DeutschFIT (utktech.shop) collects, uses, and protects learner enquiry and booking information.',
  alternates: {
    canonical: 'https://www.utktech.shop/privacy-policy',
  },
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'overview',
    number: '01',
    title: 'Overview',
    paragraphs: [
      'DeutschFIT (accessible at https://www.utktech.shop), founded by Utkal Das, respects your privacy and is committed to handling your personal information responsibly and transparently.',
      'This Privacy Policy describes what information you share when you submit an enquiry or booking request on our website and how that information is used.',
    ],
  },
  {
    id: 'information-collected',
    number: '02',
    title: 'Information You Provide',
    paragraphs: [
      'When you use the booking modal or contact form on DeutschFIT, we may ask for the following details:',
    ],
    bullets: [
      'Your full name',
      'Your email address',
      'Your phone or WhatsApp number (for mini lesson and course coordination)',
      'Your target CEFR German level, study background, and learning goals',
    ],
  },
  {
    id: 'how-we-use',
    number: '03',
    title: 'How We Use Your Information',
    paragraphs: [
      'Information submitted to DeutschFIT is used solely to communicate with you about German language coaching and to coordinate your learning experience:',
    ],
    bullets: [
      'Scheduling your complimentary 25-minute mini lesson or placement conversation',
      'Responding to enquiries about group batches, 1-on-1 coaching, and exam preparation',
      'Sharing session links, curriculum guidance, and enrollment confirmations',
    ],
  },
  {
    id: 'data-sharing',
    number: '04',
    title: 'Data Sharing & Security',
    paragraphs: [
      'We do not sell, rent, or trade your personal contact details to marketers or third-party data brokers.',
      'Your details are accessed only as needed to deliver coaching communications or through trusted infrastructure providers (such as website hosting and email/messaging services you choose to correspond on).',
    ],
  },
  {
    id: 'your-rights',
    number: '05',
    title: 'Your Rights & Contact',
    paragraphs: [
      'You may request access to, correction of, or deletion of any personal details you have shared with DeutschFIT at any time by reaching out directly:',
    ],
    bullets: [
      'Email: utkaldasdeutchland@gmail.com',
      'Phone / WhatsApp: +91 60008 70481',
      'Website: https://www.utktech.shop',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="LEGAL & POLICIES"
      title="Privacy"
      italicWord="Policy."
      subtitle="How DeutschFIT collects, uses, and safeguards the contact and learning details you share with us."
      lastUpdated="December 17, 2026"
      sections={PRIVACY_SECTIONS}
      alternateLink={{
        label: 'Read Terms & Conditions',
        href: '/terms-and-conditions',
      }}
    />
  );
}
