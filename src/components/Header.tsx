import { useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';

export type PageRoute = 'overview' | 'resume' | 'bio-data';

interface HeaderProps {
  name: string;
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onPrintPdf: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'resume', label: 'Resume' },
  { id: 'bio-data', label: 'Bio-Data' },
];

export function Header({ name, activeRoute, onNavigate, onPrintPdf }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-sm border-b border-[#E2E3DF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('overview');
          }}
          className="font-display text-[17px] font-semibold tracking-tight text-[#111315] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 truncate max-w-[200px] sm:max-w-none"
        >
          {name}
        </a>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id === 'overview' ? '' : item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#111315] font-semibold'
                    : 'text-[#525866] hover:text-[#111315]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#1D4ED8] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrintPdf}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Print PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#111315] hover:bg-[#EBECE7] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E3DF] bg-[#FFFFFF] px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-3 text-[15px] rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F1F2EE] text-[#1D4ED8] font-semibold'
                    : 'text-[#3A404A] hover:bg-[#F8F8F6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#E2E3DF]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onPrintPdf();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-[14px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" strokeWidth={2} />
              <span>Print PDF</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
