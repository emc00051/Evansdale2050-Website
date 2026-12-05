/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import LightboxModal, { type LightboxImage } from './components/LightboxModal';
import type { PageId } from './data/labData';
import ArchitecturePage from './pages/ArchitecturePage';
import OverviewPage from './pages/OverviewPage';
import PeopleVisitPage from './pages/PeopleVisitPage';
import ResearchPage from './pages/ResearchPage';
import SystemsPage from './pages/SystemsPage';

const VALID_PAGES: PageId[] = ['overview', 'systems', 'architecture', 'research', 'people'];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'overview';
  const raw = window.location.hash.replace('#', '').split('/')[0] as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'overview';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, anchor?: string) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${page}`);
      if (anchor) {
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141B29]">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {activePage === 'overview' && (
          <OverviewPage onNavigate={handleNavigate} onOpenLightbox={setLightboxImage} />
        )}
        {activePage === 'systems' && <SystemsPage onOpenLightbox={setLightboxImage} />}
        {activePage === 'architecture' && <ArchitecturePage />}
        {activePage === 'research' && <ResearchPage />}
        {activePage === 'people' && <PeopleVisitPage />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
