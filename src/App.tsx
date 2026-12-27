import { useCallback, useEffect, useState } from 'react';
import {
  loadProfile,
  resetProfile,
  saveProfile,
  type ProfileData,
} from './data/profile';
import { Header, type PageRoute } from './components/Header';
import { Footer } from './components/Footer';
import { OverviewPage } from './components/OverviewPage';
import { ResumePage } from './components/ResumePage';
import { BioDataPage } from './components/BioDataPage';
import { EditProfileDrawer } from './components/EditProfileDrawer';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'resume') return 'resume';
  if (hash === 'bio-data' || hash === 'biodata') return 'bio-data';
  return 'overview';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [profile, setProfile] = useState<ProfileData>(() => loadProfile());
  const [editorOpen, setEditorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((text: string) => {
    setToast(text);
    window.setTimeout(() => {
      setToast((curr) => (curr === text ? null : curr));
    }, 2600);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    const targetHash = next === 'overview' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setRoute(next);
  }, []);

  const handleSaveProfile = useCallback(
    (next: ProfileData) => {
      setProfile(next);
      saveProfile(next);
      showToast('Profile updates saved.');
    },
    [showToast]
  );

  const handleResetProfile = useCallback(() => {
    const defaults = resetProfile();
    setProfile(defaults);
    showToast('Restored default sample data.');
  }, [showToast]);

  const handleExportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${profile.name.toLowerCase().replace(/\s+/g, '-')}-dossier.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Exported dossier JSON.');
  }, [profile, showToast]);

  const handlePrintPdf = useCallback(() => {
    if (route !== 'resume' && route !== 'bio-data') {
      navigate('resume');
      window.setTimeout(() => {
        window.print();
      }, 240);
      return;
    }
    window.print();
  }, [navigate, route]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#111315]">
      <Header
        name={profile.name}
        activeRoute={route}
        onNavigate={navigate}
        onPrintPdf={handlePrintPdf}
      />

      <main className="flex-1">
        {route === 'overview' && (
          <OverviewPage profile={profile} onNavigate={navigate} />
        )}
        {route === 'resume' && <ResumePage onPrint={() => window.print()} />}
        {route === 'bio-data' && (
          <BioDataPage profile={profile} onPrint={() => window.print()} />
        )}
      </main>

      <Footer
        name={profile.name}
        location={profile.location}
        email={profile.email}
        onNavigate={navigate}
        onOpenEditor={() => setEditorOpen(true)}
      />

      {editorOpen && (
        <EditProfileDrawer
          open={editorOpen}
          profile={profile}
          onClose={() => setEditorOpen(false)}
          onSave={handleSaveProfile}
          onReset={handleResetProfile}
          onExportJson={handleExportJson}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-6 right-6 z-50 px-4 py-2.5 text-[13px] font-medium text-white bg-[#111315] rounded-md shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
