import { ArrowRight } from 'lucide-react';
import type { ProfileData } from '../data/profile';
import type { PageRoute } from './Header';
import { SafeImage } from './SafeImage';

interface OverviewPageProps {
  profile: ProfileData;
  onNavigate: (route: PageRoute) => void;
}

export function OverviewPage({ profile, onNavigate }: OverviewPageProps) {
  const stats = [
    { label: 'Academic CGPA', value: '8.1', note: 'Out of 10.0 scale' },
    { label: 'Semester', value: '5', note: profile.degreeShort },
  ];

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8">
      {/* Split-screen editorial hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#525866]">
              <span>{profile.degreeShort}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Class of 2024</span>
            </div>

            <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#111315] max-w-[18ch]">
              Software Engineering
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#4B525C] max-w-[58ch]">
              Computer Science and Engineering undergraduate skilled in Java and C programming, with strong problem-solving abilities and teamwork skills. Passionate about software development, learning new technologies.
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-[#E2E3DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[#111315] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Resume</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('bio-data')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-[#111315] bg-[#FFFFFF] border border-[#D4D6D0] hover:border-[#111315] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Bio-Data</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-[380px] sm:h-[440px] lg:h-full lg:min-h-[460px] rounded-xl overflow-hidden bg-[#EAEBE7] border border-[#E2E3DF]">
            <SafeImage
              src="./assets/aistudio/image_42e3f784.png"
              alt={`Portrait of ${profile.name}`}
              fallbackLabel={profile.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Academic metrics strip */}
      <section
        aria-label="Academic metrics"
        className="mt-12 sm:mt-16 grid grid-cols-2 border-y border-[#E2E3DF] divide-x divide-[#E2E3DF]"
      >
        {stats.map((item) => (
          <div key={item.label} className="py-7 px-4 sm:px-6">
            <p className="font-mono text-[clamp(1.75rem,2.8vw,2.4rem)] font-medium leading-none tracking-tight text-[#111315] tabular-nums">
              {item.value}
            </p>
            <p className="mt-3 text-[14px] font-medium text-[#111315]">{item.label}</p>
            <p className="mt-0.5 text-[12px] text-[#666E7A]">{item.note}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
