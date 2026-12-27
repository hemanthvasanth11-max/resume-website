import type { PageRoute } from './Header';

interface FooterProps {
  name: string;
  location: string;
  email: string;
  onNavigate: (route: PageRoute) => void;
  onOpenEditor: () => void;
}

export function Footer({ name, location, email, onNavigate, onOpenEditor }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[#E2E3DF] bg-[#F8F8F6] mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <p className="font-display text-[18px] font-semibold tracking-tight text-[#111315]">
            {name}
          </p>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#5B626D]">
            <span>{location}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${email}`}
              className="hover:text-[#1D4ED8] transition-colors"
            >
              {email}
            </a>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">© {year}</span>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#525866]"
        >
          {(
            [
              ['overview', 'Overview'],
              ['resume', 'Resume'],
              ['bio-data', 'Bio-Data'],
            ] as [PageRoute, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="hover:text-[#111315] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenEditor}
            className="text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Edit Profile
          </button>
        </nav>
      </div>
    </footer>
  );
}
