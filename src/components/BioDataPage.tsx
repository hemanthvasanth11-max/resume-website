import { Printer } from 'lucide-react';
import type { ProfileData } from '../data/profile';
import { SafeImage } from './SafeImage';

interface BioDataPageProps {
  profile: ProfileData;
  onPrint: () => void;
}

const PORTRAIT_IMAGE = './assets/aistudio/image_42e3f784.png';
const REGISTER_NUMBER = '4PM24CS057';
const PERMANENT_ADDRESS = `uddada Odeya Nivasa,
Near Chowdamma Temple,
Kumbar Gundi,
VTC Shimoga,
PO: Shimoga Doddapete,
Sub District Shimoga,
District: Shimoga,
State: Karnataka
PIN Code: 577202`;

export function BioDataPage({ profile, onPrint }: BioDataPageProps) {
  const { bioData } = profile;

  const personalRows: { label: string; value: string; mono?: boolean; multiline?: boolean }[] = [
    { label: 'Full Name', value: bioData.fullName },
    { label: 'Register / Roll Number', value: REGISTER_NUMBER, mono: true },
    { label: 'Date of Birth', value: '28 August 2006', mono: true },
    { label: 'Gender', value: bioData.gender },
    { label: 'Nationality', value: bioData.nationality },
    { label: 'Blood Group', value: 'B Positive' },
    { label: 'Religion / Community', value: 'Hindu' },
    { label: 'Contact Number', value: profile.phone, mono: true },
    { label: 'Email Address', value: profile.email },
    { label: 'Permanent Address', value: PERMANENT_ADDRESS, multiline: true },
  ];

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-8">
      {/* Toolbar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#E2E3DF]">
        <div>
          <p className="text-[13px] text-[#666E7A]">
            Personal Dossier · Register No.{' '}
            <span className="font-mono">{REGISTER_NUMBER}</span>
          </p>
          <h1 className="mt-1 font-display text-[32px] sm:text-[38px] font-bold tracking-tight text-[#111315]">
            Bio-Data
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>Print Bio-Data</span>
          </button>
        </div>
      </div>

      {/* Formal Bio-Data A4 Sheet */}
      <article className="print-sheet mt-8 max-w-[880px] mx-auto bg-[#FFFFFF] border border-[#E2E3DF] rounded-xl p-6 sm:p-11 lg:p-14">
        {/* Formal Header with Portrait */}
        <header className="pb-8 border-b-2 border-[#111315] flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-[12px] tracking-wider text-[#525866]">
              BIO-DATA RECORD
            </p>
            <h2 className="font-serif text-[32px] sm:text-[38px] font-medium tracking-tight text-[#111315] leading-[1.1]">
              {bioData.fullName}
            </h2>
            <p className="text-[15px] text-[#4B525C]">{profile.headline}</p>
            <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#525866]">
              <span>{profile.degreeShort}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[12px] tabular-nums">
                {REGISTER_NUMBER}
              </span>
              <span aria-hidden="true">·</span>
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="w-[116px] h-[144px] sm:w-[128px] sm:h-[158px] shrink-0 rounded-lg overflow-hidden border border-[#D4D6D0] bg-[#EFEFED]">
            <SafeImage
              src={PORTRAIT_IMAGE}
              alt={`Formal photograph of ${bioData.fullName}`}
              fallbackLabel={bioData.fullName}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </header>

        {/* 1. Personal Particulars */}
        <section className="pt-7 print-break-avoid">
          <h3 className="font-display text-[15px] font-semibold text-[#111315] mb-4">
            01. Personal Particulars
          </h3>
          <dl className="divide-y divide-[#ECEEE9] border-t border-b border-[#ECEEE9]">
            {personalRows.map((row) => (
              <div
                key={row.label}
                className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-[14px]"
              >
                <dt className="sm:col-span-4 font-medium text-[#525866]">{row.label}</dt>
                <dd
                  className={`sm:col-span-8 text-[#111315] ${
                    row.mono ? 'font-mono text-[13px] tabular-nums' : ''
                  } ${row.multiline ? 'whitespace-pre-line leading-[1.6]' : ''}`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </div>
  );
}
