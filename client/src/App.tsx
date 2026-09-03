import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { AdBanner } from './components/AdBanner';
import { PlayerCard } from './components/PlayerCard';
import { TeamHero } from './components/TeamHero';
import { NextMatch } from './components/NextMatch';
import { StatsCard } from './components/StatsCard';
import { HistoryCard } from './components/HistoryCard';
import { ScheduleCard } from './components/ScheduleCard';
import { SponsorsCard } from './components/SponsorsCard';
import { ResultsCard } from './components/ResultsCard';
import { MerchCard } from './components/MerchCard';

import { PlayerDossierModal } from './components/PlayerDossierModal';
import { MatchDetailsModal } from './components/MatchDetailsModal';
import { SquadRosterModal } from './components/SquadRosterModal';
import { MerchShopModal } from './components/MerchShopModal';
import { PartnersModal } from './components/PartnersModal';
import { AuthModal } from './components/AuthModal';
import { getCurrentSession, logoutUser, AUTH_CHANGE_EVENT } from './utils/authStorage';

import {
  PLAYERS,
  CLUB_OVERVIEW,
  NEXT_MATCH,
  UPCOMING_SCHEDULE,
  LATEST_RESULTS,
  TIMELINE_HISTORY,
  SPONSORS,
  MERCH_PRODUCTS,
} from './data/clubData';
import { Player, Match, Sponsor } from './types';

export default function App() {
  // Carousel state for Player Card
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);

  // Modals state
  const [selectedPlayerForModal, setSelectedPlayerForModal] = useState<Player | null>(null);
  const [selectedMatchForModal, setSelectedMatchForModal] = useState<Match | null>(null);
  const [isSquadModalOpen, setIsSquadModalOpen] = useState(false);
  const [isMerchModalOpen, setIsMerchModalOpen] = useState(false);
  const [isPartnersModalOpen, setIsPartnersModalOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // Authentication state & routing (Persisted in localStorage)
  const [authMode, setAuthMode] = useState<'login' | 'signup' | null>(null);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    const session = getCurrentSession();
    return session ? { name: session.name, email: session.email } : null;
  });

  // Sync with URL hash (e.g. #/login, #/signup)
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#login' || hash === '#/login') {
        setAuthMode('login');
      } else if (hash === '#signup' || hash === '#/signup') {
        setAuthMode('signup');
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Listen for local & cross-tab auth changes
  React.useEffect(() => {
    const handleAuthChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setCurrentUser({
          name: customEvent.detail.name,
          email: customEvent.detail.email,
        });
      } else {
        setCurrentUser(null);
      }
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'streetteam_current_user') {
        const session = getCurrentSession();
        setCurrentUser(session ? { name: session.name, email: session.email } : null);
      }
    };

    window.addEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleOpenLogin = () => {
    setAuthMode('login');
    window.location.hash = '/login';
  };

  const handleOpenSignup = () => {
    setAuthMode('signup');
    window.location.hash = '/signup';
  };

  const handleCloseAuth = () => {
    setAuthMode(null);
    if (window.location.hash.includes('login') || window.location.hash.includes('signup')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
  };

  // Player carousel navigation handlers
  const handleNextPlayer = () => {
    setActivePlayerIndex((prev) => (prev + 1) % PLAYERS.length);
  };

  const handlePrevPlayer = () => {
    setActivePlayerIndex((prev) => (prev - 1 + PLAYERS.length) % PLAYERS.length);
  };

  const handleSelectSquadPlayer = (player: Player, index: number) => {
    setActivePlayerIndex(index);
    setSelectedPlayerForModal(player);
  };

  return (
    <div className="min-h-screen bg-[#0b0c0e] text-white selection:bg-red-600 selection:text-white flex flex-col items-center justify-start p-3 sm:p-5 lg:p-7 relative overflow-x-hidden">
      
      {/* Background ambient lighting effects */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[400px] bg-red-700/8 blur-[140px] pointer-events-none rounded-full"></div>
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[400px] bg-red-600/5 blur-[140px] pointer-events-none rounded-full"></div>
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      {/* Main Container - Constrained for Bento Grid */}
      <div className="w-full max-w-[1440px] mx-auto space-y-4 md:space-y-5 relative z-10">

        {/* 1. Top Advertisement / Sponsor Banner */}
        <section id="banner" aria-label="Official Club Banner" className="relative">
          <AdBanner
            onOpenPartners={() => setIsPartnersModalOpen(true)}
            onOpenMerch={() => setIsMerchModalOpen(true)}
            onOpenDashboard={() => setIsDashboardOpen(true)}
            onOpenLogin={handleOpenLogin}
            onOpenSignup={handleOpenSignup}
            currentUser={currentUser}
            onLogout={handleLogout}
          />
        </section>

        {/* 2. Main Bento Grid Composition */}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">

          {/* Row 1: Player Card (Col 4) | Our Team Hero (Col 4) | Next Match (Col 4) */}
          <div className="lg:col-span-4 min-h-[420px] flex flex-col order-1 md:order-1">
            <PlayerCard
              players={PLAYERS}
              activePlayerIndex={activePlayerIndex}
              onNextPlayer={handleNextPlayer}
              onPrevPlayer={handlePrevPlayer}
              onSelectPlayer={(p) => setSelectedPlayerForModal(p)}
            />
          </div>

          <div className="lg:col-span-4 min-h-[420px] flex flex-col order-3 md:order-2">
            <TeamHero
              overview={CLUB_OVERVIEW}
              onMeetTeam={() => setIsSquadModalOpen(true)}
            />
          </div>

          <div className="lg:col-span-4 min-h-[420px] flex flex-col order-2 md:order-3">
            <NextMatch
              match={NEXT_MATCH}
              onViewDetails={() => setSelectedMatchForModal(NEXT_MATCH)}
              onGetTickets={() => setSelectedMatchForModal(NEXT_MATCH)}
            />
          </div>

          {/* Row 2: Stats Overview (Col 3) | History Timeline (Col 5) | Schedule (Col 4) */}
          <div className="lg:col-span-3 min-h-[340px] flex flex-col order-4 md:order-4">
            <StatsCard stats={CLUB_OVERVIEW.stats} />
          </div>

          <div className="lg:col-span-5 min-h-[340px] flex flex-col order-6 md:order-5">
            <HistoryCard events={TIMELINE_HISTORY} />
          </div>

          <div className="lg:col-span-4 min-h-[340px] flex flex-col order-5 md:order-6">
            <ScheduleCard
              schedule={UPCOMING_SCHEDULE}
              onViewFullSchedule={() => setSelectedMatchForModal(UPCOMING_SCHEDULE[0])}
              onSelectMatch={(m) => setSelectedMatchForModal(m)}
            />
          </div>

          {/* Row 3: Latest Results (Col 8) | Sponsors (Col 4) */}
          <div className="lg:col-span-8 min-h-[220px] flex flex-col order-8 md:order-7">
            <ResultsCard
              results={LATEST_RESULTS}
              onViewAllResults={() => setSelectedMatchForModal(LATEST_RESULTS[0])}
              onSelectResult={(m) => setSelectedMatchForModal(m)}
            />
          </div>

          <div className="lg:col-span-4 min-h-[220px] flex flex-col order-7 md:order-8">
            <SponsorsCard
              sponsors={SPONSORS}
              onViewAll={() => setIsPartnersModalOpen(true)}
              onSelectSponsor={() => setIsPartnersModalOpen(true)}
            />
          </div>

          {/* Row 4: New Drop / Merch Collection 2026 (Col 12 Full Bleed) */}
          <div className="lg:col-span-12 min-h-[200px] flex flex-col order-9">
            <MerchCard onShopNow={() => setIsMerchModalOpen(true)} />
          </div>

        </main>

        {/* Footer info bar */}
        <footer className="pt-6 pb-2 text-center text-xs text-zinc-600 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-zinc-900">
          <div>
            © 2026 STREET TEAM FC. All Rights Reserved. Official Street Football Club.
          </div>
          <div className="flex items-center gap-4 text-zinc-500">
            <span>Terms of Club</span>
            <span>•</span>
            <span>Privacy Notice</span>
            <span>•</span>
            <span>Cage Rules</span>
          </div>
        </footer>

      </div>

      {/* Interactive Modals */}
      <PlayerDossierModal
        player={selectedPlayerForModal}
        onClose={() => setSelectedPlayerForModal(null)}
      />

      <MatchDetailsModal
        match={selectedMatchForModal}
        onClose={() => setSelectedMatchForModal(null)}
      />

      <SquadRosterModal
        players={PLAYERS}
        isOpen={isSquadModalOpen}
        onClose={() => setIsSquadModalOpen(false)}
        onSelectPlayer={handleSelectSquadPlayer}
      />

      <MerchShopModal
        products={MERCH_PRODUCTS}
        isOpen={isMerchModalOpen}
        onClose={() => setIsMerchModalOpen(false)}
      />

      <PartnersModal
        sponsors={SPONSORS}
        isOpen={isPartnersModalOpen}
        onClose={() => setIsPartnersModalOpen(false)}
      />

      {/* Admin Dashboard */}
      {isDashboardOpen && (
        <Dashboard onClose={() => setIsDashboardOpen(false)} />
      )}

      {/* Authentication Modal & Standalone Page View */}
      <AuthModal
        isOpen={authMode !== null}
        initialMode={authMode || 'login'}
        onClose={handleCloseAuth}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
        }}
      />

    </div>
  );
}
