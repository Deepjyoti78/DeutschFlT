'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EnrollmentModal } from '@/components/ui/EnrollmentModal';
import { Container } from '@/components/ui/Container';

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  italicWord: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  alternateLink: {
    label: string;
    href: string;
  };
}

export const LegalPageShell: React.FC<LegalPageShellProps> = ({
  eyebrow,
  title,
  italicWord,
  subtitle,
  lastUpdated,
  sections,
  alternateLink,
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F5F2] text-body selection:bg-maroon/20 selection:text-maroon-dark">
      <Navbar onOpenBooking={() => setModalOpen(true)} />

      <main className="flex-1 pt-28 sm:pt-36 pb-20 lg:pb-24">
        <Container size="narrow">
          {/* Top Breadcrumb & Back Action */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-forest-heading hover:text-maroon transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to DeutschFIT Home</span>
            </Link>

            <Link
              href={alternateLink.href}
              className="text-xs sm:text-sm font-medium text-terracotta hover:text-maroon underline underline-offset-4 transition-colors"
            >
              {alternateLink.label} →
            </Link>
          </div>

          {/* Editorial Header */}
          <header className="mb-10 sm:mb-12 pb-8 border-b border-[#E8DFD8]">
            <div className="inline-flex items-center gap-2 mb-3 text-xs font-bold tracking-widest uppercase text-terracotta">
              <span className="w-6 h-[1.5px] bg-maroon inline-block rounded-full" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl md:text-[46px] leading-[1.15] text-forest-heading tracking-tight mb-4 font-normal">
              {title}{' '}
              <span className="italic text-maroon font-normal">{italicWord}</span>
            </h1>

            <p className="text-sm sm:text-base text-body leading-relaxed max-w-2xl mb-4">
              {subtitle}
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EFE9] border border-[#E8DFD8] text-xs font-medium text-muted">
              <span>Last Updated:</span>
              <span className="text-forest-heading font-semibold">{lastUpdated}</span>
            </div>
          </header>

          {/* Quick Jump Index */}
          <nav
            aria-label="Document sections"
            className="mb-10 p-5 sm:p-6 rounded-2xl bg-[#F5EFE9] border border-[#E8DFD8]"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-terracotta mb-3">
              Contents
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-xs sm:text-sm text-forest-heading/85 hover:text-maroon transition-colors flex items-baseline gap-2 py-0.5"
                >
                  <span className="font-semibold text-maroon shrink-0">{section.number}.</span>
                  <span>{section.title}</span>
                </a>
              ))}
            </div>
          </nav>

          {/* Legal Clauses */}
          <div className="space-y-6">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-[24px] bg-[#FAF5F0] border border-[#E8DFD8] p-6 sm:p-8"
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#F8ECE9] text-maroon text-xs font-bold shrink-0">
                    {section.number}
                  </span>
                  <h2 className="font-editorial text-xl sm:text-2xl text-forest-heading font-normal">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-3 text-sm sm:text-[15px] text-body leading-relaxed pl-0 sm:pl-10">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-maroon mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </main>

      <Footer />

      <EnrollmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialLevel="A1.1"
        isMiniLesson={true}
      />
    </div>
  );
};
