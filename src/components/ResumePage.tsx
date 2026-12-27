import { useState } from 'react';
import { Mail, Phone, Printer } from 'lucide-react';

interface ResumePageProps {
  onPrint: () => void;
}

const LINKEDIN_URL =
  'https://www.linkedin.com/in/hemanthvasanth-hemanthvasanth-a2802a346/';
const GITHUB_URL = 'https://github.com/hemanthvasanth11-max';

function LinkedInIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17V10.67H6.22V17H8.34ZM7.28 9.75C8.02 9.75 8.48 9.26 8.48 8.65C8.47 8.03 8.02 7.55 7.3 7.55C6.57 7.55 6.1 8.03 6.1 8.65C6.1 9.26 6.56 9.75 7.27 9.75H7.28ZM17.78 17V13.38C17.78 11.44 16.74 10.54 15.36 10.54C14.24 10.54 13.74 11.15 13.46 11.58V10.67H11.34C11.37 11.28 11.34 17 11.34 17H13.46V13.46C13.46 13.27 13.47 13.09 13.53 12.95C13.68 12.58 14.02 12.19 14.6 12.19C15.36 12.19 15.66 12.77 15.66 13.62V17H17.78Z" />
    </svg>
  );
}

function GitHubIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017C2 16.442 4.865 20.197 8.839 21.522C9.339 21.613 9.521 21.305 9.521 21.039C9.521 20.802 9.512 20.172 9.508 19.337C6.726 19.941 6.139 17.997 6.139 17.997C5.685 16.842 5.029 16.535 5.029 16.535C4.121 15.915 5.098 15.927 5.098 15.927C6.101 15.997 6.629 16.957 6.629 16.957C7.521 18.485 8.97 18.044 9.54 17.788C9.631 17.142 9.889 16.701 10.175 16.451C7.955 16.199 5.62 15.341 5.62 11.51C5.62 10.418 6.01 9.526 6.649 8.826C6.546 8.574 6.203 7.558 6.747 6.186C6.747 6.186 7.587 5.917 9.497 7.21C10.295 6.988 11.15 6.877 12 6.873C12.85 6.877 13.705 6.988 14.505 7.21C16.413 5.917 17.251 6.186 17.251 6.186C17.797 7.558 17.454 8.574 17.351 8.826C17.992 9.526 18.379 10.418 18.379 11.51C18.379 15.351 16.041 16.196 13.813 16.443C14.172 16.752 14.491 17.363 14.491 18.297C14.491 19.635 14.479 20.715 14.479 21.039C14.479 21.307 14.659 21.618 15.167 21.52C19.137 20.193 22 16.44 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const EDUCATION_ENTRIES = [
  {
    degree: 'Bachelor of Engineering in Computer Science and Engineering',
    institution: 'PES Institute of Technology and Management, Shimoga',
    period: '2024 – 2028',
    score: '',
  },
  {
    degree: 'Pre-University Education in Science',
    institution: 'Vikasa Composite Pre-University College, Shimoga',
    period: '2023 – 2024',
    score: '92.33%',
  },
  {
    degree: 'Secondary School Education',
    institution: 'Vikasa High School, Shimoga',
    period: '2021 – 2022',
    score: '90.1%',
  },
];

export function ResumePage({ onPrint }: ResumePageProps) {
  const [sheetMode, setSheetMode] = useState<'web' | 'sheet'>('web');

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-8">
      {/* Page Toolbar (hidden when printing) */}
      <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E3DF]">
        <div>
          <p className="text-[13px] text-[#666E7A]">Curriculum Vitae · Updated 2026</p>
          <h1 className="mt-1 font-display text-[32px] sm:text-[38px] font-bold tracking-tight text-[#111315]">
            Resume
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Segmented View Toggle */}
          <div
            role="tablist"
            aria-label="Resume layout mode"
            className="inline-flex items-center p-1 bg-[#ECEDE9] rounded-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sheetMode === 'web'}
              onClick={() => setSheetMode('web')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sheetMode === 'web'
                  ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                  : 'text-[#525866] hover:text-[#111315]'
              }`}
            >
              Expanded View
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sheetMode === 'sheet'}
              onClick={() => setSheetMode('sheet')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sheetMode === 'sheet'
                  ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                  : 'text-[#525866] hover:text-[#111315]'
              }`}
            >
              A4 Sheet Preview
            </button>
          </div>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>Print Resume</span>
          </button>
        </div>
      </div>

      {/* Main Resume Monograph Sheet */}
      <article
        className={`print-sheet mt-8 bg-[#FFFFFF] border border-[#E2E3DF] rounded-xl ${
          sheetMode === 'sheet'
            ? 'max-w-[820px] mx-auto p-8 sm:p-12 shadow-sm'
            : 'p-6 sm:p-10 lg:p-14'
        }`}
      >
        {/* Document Header */}
        <header className="pb-7 border-b border-[#111315] text-center">
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#111315] leading-tight">
            Hemanth Vasanth Akkasali
          </h2>
          <p className="mt-1.5 text-[15px] text-[#3A404A]">
            Shimoga, Karnataka, India
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13.5px] leading-[1.6] text-[#4B525C]">
            <a
              href="mailto:hemanthvasanth18@gmail.com"
              className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF] hover:underline transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#111315] shrink-0" strokeWidth={2} />
              <span>hemanthvasanth18@gmail.com</span>
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-[#9BA1AB]">
              |
            </span>

            <a
              href="tel:+917975993445"
              className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#111315] hover:text-[#1D4ED8] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#111315] shrink-0" strokeWidth={2} />
              <span>+91-7975993445</span>
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-[#9BA1AB]">
              |
            </span>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF] hover:underline transition-colors whitespace-nowrap"
            >
              <LinkedInIcon className="w-3.5 h-3.5 text-[#111315] shrink-0" />
              <span>LinkedIn</span>
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-[#9BA1AB]">
              |
            </span>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF] hover:underline transition-colors whitespace-nowrap"
            >
              <GitHubIcon className="w-3.5 h-3.5 text-[#111315] shrink-0" />
              <span>GitHub</span>
            </a>
          </div>
        </header>

        {/* Career Summary */}
        <section className="py-7 border-b border-[#E2E3DF] print-break-avoid">
          <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#111315] mb-3">
            Career Summary
          </h3>
          <p className="text-[15px] leading-[1.65] text-[#3A404A] max-w-[78ch]">
            Computer Science and Engineering undergraduate with a strong foundation in Java
            programming, problem-solving, and logical thinking. Skilled in teamwork, quick
            learning, and adaptability, with the ability to learn new technologies and work
            effectively in collaborative environments.
          </p>
        </section>

        {/* Education */}
        <section className="py-7 border-b border-[#E2E3DF] print-break-avoid">
          <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#111315] mb-4">
            Education
          </h3>
          <div className="space-y-5">
            {EDUCATION_ENTRIES.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-6"
              >
                <div>
                  <h4 className="font-display text-[16px] font-semibold text-[#111315]">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-[14.5px] text-[#4B525C]">{edu.institution}</p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="font-mono text-[13px] font-medium text-[#111315] tabular-nums whitespace-nowrap">
                    {edu.period}
                  </p>
                  {edu.score && (
                    <p className="mt-0.5 font-mono text-[13px] text-[#525866] tabular-nums whitespace-nowrap">
                      {edu.score}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="py-7 border-b border-[#E2E3DF] print-break-avoid">
          <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#111315] mb-4">
            Projects
          </h3>
          <div>
            <h4 className="font-display text-[16.5px] font-semibold text-[#111315]">
              CyberGuard AI – AI-Powered Web Threat Detection and Digital Safety Assistant
            </h4>
            <ul className="mt-2.5 list-disc list-inside text-[14.5px] leading-[1.6] text-[#3A404A]">
              <li>
                Developed an AI-powered web threat detection and digital safety assistant that
                identifies phishing websites and suspicious messages, analyzes potential online
                threats, and generates risk scores with safety alerts to help users stay safe
                online.
              </li>
            </ul>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="py-7 border-b border-[#E2E3DF] print-break-avoid">
          <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#111315] mb-4">
            Technical Skills
          </h3>
          <ul className="space-y-2 list-disc list-inside text-[14.5px] leading-[1.6] text-[#3A404A]">
            <li>
              <span className="font-semibold text-[#111315]">Programming Languages :</span>{' '}
              Java, C
            </li>
            <li>
              <span className="font-semibold text-[#111315]">Core Skills :</span>{' '}
              Problem-Solving, Logical Thinking
            </li>
            <li>
              <span className="font-semibold text-[#111315]">Soft Skills :</span>{' '}
              Teamwork, Quick Learning, Adaptability
            </li>
          </ul>
        </section>

        {/* Certifications */}
        <section className="py-7 border-b border-[#E2E3DF] print-break-avoid">
          <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#111315] mb-3">
            Certifications
          </h3>
          <ul className="list-disc list-inside text-[14.5px] leading-[1.6] text-[#3A404A]">
            <li>
              <span className="font-semibold text-[#111315]">NPTEL Certification:</span> Data
              Structures and Algorithm Design
            </li>
          </ul>
        </section>

        {/* Key Achievements & Leadership */}
        <section className="pt-7 print-break-avoid">
          <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#111315] mb-3">
            Key Achievements &amp; Leadership
          </h3>
          <ul className="space-y-2 list-disc list-inside text-[14.5px] leading-[1.6] text-[#3A404A]">
            <li>Secured a good academic performance throughout my education.</li>
            <li>Actively participated in academic and technical events.</li>
          </ul>
        </section>
      </article>
    </div>
  );
}
