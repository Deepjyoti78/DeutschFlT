import type { Metadata } from 'next';
import { LegalPageShell, LegalSection } from '@/components/layout/LegalPageShell';

export const metadata: Metadata = {
  title: 'Terms & Conditions | DeutschFIT',
  description:
    'Terms and Conditions governing the use of DeutschFIT (utktech.shop), German language coaching sessions, course enrollments, and study materials.',
  alternates: {
    canonical: 'https://www.utktech.shop/terms-and-conditions',
  },
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      'Welcome to DeutschFIT, accessible at https://www.utktech.shop, founded and operated by Utkal Das. By accessing this website, booking a complimentary mini lesson, submitting an enquiry, or enrolling in any German language coaching module, you agree to comply with and be bound by these Terms & Conditions.',
      'If you do not agree with any part of these terms, please refrain from using the website or enrolling in our coaching services.',
    ],
  },
  {
    id: 'services-scope',
    number: '02',
    title: 'Scope of Coaching Services',
    paragraphs: [
      'DeutschFIT provides online German language training, structured CEFR-aligned modules (A1.1 through C2.2), speaking practice, and exam-oriented coaching for learners worldwide.',
    ],
    bullets: [
      'Free Mini Lessons are complimentary 25-minute introductory 1-on-1 consultations intended for level orientation and learning roadmap planning.',
      'Course modules cover structured curriculum lessons, guided speaking sessions, and exam format practice (such as Goethe-Institut, ÖSD, and TestDaF preparation).',
      'DeutschFIT is an independent educational coaching platform and is not officially affiliated with, endorsed by, or acting on behalf of the Goethe-Institut, ÖSD, TestDaF-Institut, or any university.',
    ],
  },
  {
    id: 'enrollment-booking',
    number: '03',
    title: 'Enrollment, Enquiries & Scheduling',
    paragraphs: [
      'Submitting an enrollment request or contact form on this website initiates a personal review and scheduling confirmation with Coach Utkal Das. No automated charges are processed directly through the website enquiry forms.',
    ],
    bullets: [
      'You agree to provide accurate contact and proficiency details so we can recommend the appropriate CEFR level.',
      'Session timings for 1-on-1 coaching or small-group batches are confirmed in writing (via email or WhatsApp) before course commencement.',
      'If you need to reschedule a 1-on-1 coaching session, please notify us with reasonable advance notice so an alternative slot can be arranged.',
    ],
  },
  {
    id: 'fees-payments',
    number: '04',
    title: 'Course Fees, Payments & Cancellations',
    paragraphs: [
      'Module pricing listed on the website (currently displayed in EUR for standard level modules A1.1 to C2.2) serves as our reference fee structure. Exact fee schedules, applicable currency conversion, and accepted payment methods are confirmed directly in writing prior to enrollment.',
    ],
    bullets: [
      'Access to paid live cohorts or 1-on-1 coaching begins once enrollment details and agreed payment have been confirmed.',
      'Any specific refund, deferral, or batch-transfer eligibility for a cohort or private coaching package is communicated clearly in writing at the time of booking confirmation.',
      'DeutschFIT reserves the right to revise course fees or module structures for future enrollments without affecting already confirmed bookings.',
    ],
  },
  {
    id: 'certificates-outcomes',
    number: '05',
    title: 'Completion Documentation & Learning Outcomes',
    paragraphs: [
      'Where applicable, DeutschFIT issues a Course Completion Certificate documenting the modules completed and study hours attended within our program.',
    ],
    bullets: [
      'A DeutschFIT Course Completion Certificate reflects internal course participation and is not an official government-recognized or accredited language proficiency certificate.',
      'Official German proficiency certifications must be earned by registering for and passing examinations administered directly by accredited testing institutions.',
      'Language progress and exam results vary by learner and depend on consistent attendance, independent study, and active participation; specific exam grades, employment, or visa outcomes are not guaranteed.',
    ],
  },
  {
    id: 'intellectual-property',
    number: '06',
    title: 'Intellectual Property & Study Materials',
    paragraphs: [
      'All instructional materials provided by DeutschFIT — including lesson slides, grammar guides, vocabulary sheets, exercises, and website copy, design, and branding — remain the intellectual property of DeutschFIT and Utkal Das.',
    ],
    bullets: [
      'Enrolled students are granted a personal, non-exclusive, non-transferable license to use provided materials strictly for their own German language study.',
      'You may not record live classes without prior consent, nor copy, redistribute, publish, or resell DeutschFIT course materials to third parties.',
    ],
  },
  {
    id: 'conduct',
    number: '07',
    title: 'Learner Conduct & Acceptable Use',
    paragraphs: [
      'We maintain a supportive, respectful learning environment across all 1-on-1 and group coaching sessions.',
    ],
    bullets: [
      'Participants are expected to engage respectfully with instructors and fellow learners during live sessions.',
      'Users may not misuse website forms for spam, automated submissions, or attempts to disrupt site security or availability.',
      'DeutschFIT reserves the right to suspend or terminate access to coaching sessions in the event of serious misconduct or breach of these terms.',
    ],
  },
  {
    id: 'liability',
    number: '08',
    title: 'Availability & Limitation of Liability',
    paragraphs: [
      'While we strive to keep https://www.utktech.shop accessible and live sessions running smoothly, temporary interruptions caused by internet service providers, third-party video conferencing platforms, or scheduled maintenance may occasionally occur.',
      'To the fullest extent permitted by applicable law, DeutschFIT and Utkal Das shall not be liable for any indirect, incidental, or consequential damages arising from your use of the website or inability to access online sessions due to external technical factors.',
    ],
  },
  {
    id: 'changes-contact',
    number: '09',
    title: 'Updates & Contact Information',
    paragraphs: [
      'We may update these Terms & Conditions periodically to reflect updates to our coaching programs or legal requirements. Any revisions will be posted on this page with an updated effective date.',
      'For any questions regarding these Terms & Conditions, enrollment policies, or course details, please contact us directly:',
    ],
    bullets: [
      'Website: https://www.utktech.shop',
      'Email: utkaldasdeutchland@gmail.com',
      'Phone / WhatsApp: +91 60008 70481',
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      eyebrow="LEGAL & POLICIES"
      title="Terms &"
      italicWord="Conditions."
      subtitle="Clear, transparent terms governing your use of DeutschFIT, live German coaching sessions, course enrollments, and study materials."
      lastUpdated="December 17, 2026"
      sections={TERMS_SECTIONS}
      alternateLink={{
        label: 'Read Privacy Policy',
        href: '/privacy-policy',
      }}
    />
  );
}
