import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Shield,
  Calendar,
  History,
  CalendarCheck,
  Newspaper,
  Image,
  Handshake,
  Settings,
  Bell,
  Search,
  ChevronDown,
  TrendingUp,
  Eye,
  Pencil,
  Trash2,
  ArrowRight,
  UserPlus,
  FilePlus,
  CalendarPlus,
  ImagePlus,
  Trophy,
  X,
} from 'lucide-react';
import { ClubBadge } from './ClubBadge';
import {
  PLAYERS,
  CLUB_OVERVIEW,
  NEXT_MATCH,
  LATEST_RESULTS,
} from '../data/clubData';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ActivityItem {
  id: string;
  icon: 'player' | 'match' | 'news' | 'appointment' | 'schedule';
  title: string;
  subtitle: string;
  timeAgo: string;
}

// ─── Static mock data ──────────────────────────────────────────────────────────

const RECENT_ACTIVITIES: ActivityItem[] = [
  { id: 'act-1', icon: 'player',      title: 'New player added',    subtitle: 'John Smith',                 timeAgo: '2h ago' },
  { id: 'act-2', icon: 'match',       title: 'Match result added',  subtitle: 'Street Team 3 · 1 Urban FC', timeAgo: '4h ago' },
  { id: 'act-3', icon: 'news',        title: 'News published',      subtitle: 'Training session update',    timeAgo: '6h ago' },
  { id: 'act-4', icon: 'appointment', title: 'Appointment booked',  subtitle: 'Physiotherapy Session',      timeAgo: '1d ago' },
  { id: 'act-5', icon: 'schedule',    title: 'Schedule updated',    subtitle: 'May fixtures updated',       timeAgo: '1d ago' },
];

const CHART_DATA = [
  { month: 'Dec', wins: 3,  draws: 1, losses: 0 },
  { month: 'Jan', wins: 4,  draws: 1, losses: 0 },
  { month: 'Feb', wins: 2,  draws: 1, losses: 0 },
  { month: 'Mar', wins: 4,  draws: 1, losses: 0 },
  { month: 'Apr', wins: 4,  draws: 0, losses: 0 },
  { month: 'May', wins: 3,  draws: 1, losses: 0 },
];
const MAX_BAR = 6;

// ─── Activity icon renderer ───────────────────────────────────────────────────

const ActivityIcon: React.FC<{ type: ActivityItem['icon'] }> = ({ type }) => {
  const base = 'w-8 h-8 rounded-lg flex items-center justify-center shrink-0';
  switch (type) {
    case 'player':
      return <div className={`${base} bg-red-600/20 border border-red-500/30`}><Users className="w-4 h-4 text-red-400" /></div>;
    case 'match':
      return <div className={`${base} bg-orange-600/20 border border-orange-500/30`}><Shield className="w-4 h-4 text-orange-400" /></div>;
    case 'news':
      return <div className={`${base} bg-blue-600/20 border border-blue-500/30`}><Newspaper className="w-4 h-4 text-blue-400" /></div>;
    case 'appointment':
      return <div className={`${base} bg-emerald-600/20 border border-emerald-500/30`}><CalendarCheck className="w-4 h-4 text-emerald-400" /></div>;
    case 'schedule':
      return <div className={`${base} bg-violet-600/20 border border-violet-500/30`}><Calendar className="w-4 h-4 text-violet-400" /></div>;
  }
};

// ─── Countdown hook ───────────────────────────────────────────────────────────

function useCountdown(targetDate: Date) {
  const calc = () => {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return t;
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

interface DashboardProps {
  onClose?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onClose }) => {
  const [activeSideItem, setActiveSideItem] = useState('Dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const matchTarget = new Date(NEXT_MATCH.date);
  const countdown = useCountdown(matchTarget);
  const pad = (n: number) => String(n).padStart(2, '0');

  const stats = CLUB_OVERVIEW.stats;

  const STAT_CARDS = [
    {
      label: 'Players',
      value: PLAYERS.length + 23,
      sub: '↑ 4 this month',
      subColor: 'text-emerald-400',
      icon: <Users className="w-5 h-5 text-red-400" />,
      iconBg: 'bg-red-600/20 border-red-500/30',
    },
    {
      label: 'Matches',
      value: stats.matchesPlayed - 1,
      sub: '↑ 6 this month',
      subColor: 'text-emerald-400',
      icon: <Shield className="w-5 h-5 text-emerald-400" />,
      iconBg: 'bg-emerald-600/20 border-emerald-500/30',
    },
    {
      label: 'Wins',
      value: stats.wins,
      sub: `${stats.winRate}% win rate`,
      subColor: 'text-zinc-400',
      icon: <Trophy className="w-5 h-5 text-amber-400" />,
      iconBg: 'bg-amber-600/20 border-amber-500/30',
    },
    {
      label: 'News',
      value: 15,
      sub: '↑ 5 this month',
      subColor: 'text-emerald-400',
      icon: <Newspaper className="w-5 h-5 text-blue-400" />,
      iconBg: 'bg-blue-600/20 border-blue-500/30',
    },
    {
      label: 'Appointments',
      value: 8,
      sub: 'Upcoming',
      subColor: 'text-amber-400',
      icon: <CalendarCheck className="w-5 h-5 text-violet-400" />,
      iconBg: 'bg-violet-600/20 border-violet-500/30',
    },
    {
      label: 'Users',
      value: 12,
      sub: 'Admins & Staff',
      subColor: 'text-zinc-400',
      icon: <UserPlus className="w-5 h-5 text-zinc-300" />,
      iconBg: 'bg-zinc-700/30 border-zinc-600/30',
    },
  ];

  const NAV_ITEMS = [
    { label: 'Dashboard',    icon: <LayoutDashboard className="w-4 h-4" />, section: null },
    { label: 'Players',      icon: <Users className="w-4 h-4" />,           section: 'MANAGE' },
    { label: 'Teams',        icon: <Shield className="w-4 h-4" />,          section: null },
    { label: 'Matches',      icon: <Trophy className="w-4 h-4" />,          section: null },
    { label: 'Schedule',     icon: <Calendar className="w-4 h-4" />,        section: null },
    { label: 'History',      icon: <History className="w-4 h-4" />,         section: null },
    { label: 'Appointments', icon: <CalendarCheck className="w-4 h-4" />,   section: null },
    { label: 'News',         icon: <Newspaper className="w-4 h-4" />,       section: null },
    { label: 'Media',        icon: <Image className="w-4 h-4" />,           section: null },
    { label: 'Partners',     icon: <Handshake className="w-4 h-4" />,       section: null },
    { label: 'Settings',     icon: <Settings className="w-4 h-4" />,        section: null },
  ];

  const QUICK_ACTIONS = [
    { label: 'Add Player',      icon: <UserPlus className="w-6 h-6" /> },
    { label: 'Add Match',       icon: <Shield className="w-6 h-6" /> },
    { label: 'Add News',        icon: <FilePlus className="w-6 h-6" /> },
    { label: 'Add Schedule',    icon: <CalendarPlus className="w-6 h-6" /> },
    { label: 'Add Appointment', icon: <CalendarCheck className="w-6 h-6" /> },
    { label: 'Add Media',       icon: <ImagePlus className="w-6 h-6" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex bg-[#0b0c0e] text-white overflow-hidden">

      {/* ── Sidebar ── */}
      <aside className="w-[200px] shrink-0 flex flex-col bg-[#0d0e12] border-r border-zinc-800/60 overflow-y-auto">
        {/* Brand */}
        <div className="px-4 py-4 flex items-center gap-3 border-b border-zinc-800/60">
          <ClubBadge team="STREET TEAM" size="sm" />
          <div className="flex flex-col leading-tight flex-1 min-w-0">
            <span className="font-heading text-[13px] font-black tracking-wider text-white">STREET TEAM</span>
            <span className="text-[9px] text-zinc-500 tracking-widest uppercase">Football Club</span>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              title="Close Admin Panel"
              className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <React.Fragment key={item.label}>
              {item.section && (
                <div className="pt-3 pb-1 px-2 text-[9px] font-black tracking-[0.2em] text-zinc-600 uppercase">
                  {item.section}
                </div>
              )}
              <button
                onClick={() => setActiveSideItem(item.label)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-[12px] font-semibold transition-all cursor-pointer group
                  ${activeSideItem === item.label
                    ? 'bg-red-600 text-white shadow-[0_0_16px_-4px_rgba(225,29,72,0.7)]'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'}`}
              >
                <span className={activeSideItem === item.label ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}>
                  {item.icon}
                </span>
                {item.label}
                {item.label !== 'Dashboard' && (
                  <ChevronDown className="w-3 h-3 ml-auto opacity-40 -rotate-90" />
                )}
              </button>
            </React.Fragment>
          ))}
        </nav>

        {/* Footer user */}
        <div className="p-3 border-t border-zinc-800/60 flex items-center gap-2">
          <ClubBadge team="STREET TEAM" size="sm" />
          <div className="flex flex-col leading-tight flex-1 min-w-0">
            <span className="text-[11px] font-bold text-white truncate">Street Team FC</span>
            <span className="text-[9px] text-zinc-500 truncate">Admin Panel</span>
          </div>
          <ChevronDown className="w-3 h-3 text-zinc-600 shrink-0" />
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <header className="h-14 px-6 flex items-center gap-4 bg-[#0d0e12] border-b border-zinc-800/60 shrink-0">
          <div className="flex-1 relative max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full pl-8 pr-10 py-1.5 bg-zinc-900/70 border border-zinc-800 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500/60 transition-colors"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-zinc-600 font-mono">⌘K</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button className="relative p-1.5 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer">
              <Bell className="w-4 h-4 text-zinc-400" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-zinc-800">
              <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center text-[11px] font-black">A</div>
              <div className="flex flex-col leading-tight">
                <span className="text-[11px] font-bold text-white">Admin</span>
                <span className="text-[9px] text-zinc-500">Super Admin</span>
              </div>
              <ChevronDown className="w-3 h-3 text-zinc-600" />
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto bg-[#0b0c0e]">
          <div className="p-6 space-y-5">

            {/* Page header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-heading text-3xl font-black tracking-wider text-white">Dashboard</h1>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Welcome back, Admin! Here&apos;s what&apos;s happening with your team.
                </p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 font-semibold cursor-pointer hover:border-zinc-700 transition-colors">
                <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                <span>May 1 – May 24, 2025</span>
                <ChevronDown className="w-3 h-3 text-zinc-500" />
              </div>
            </div>

            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
              {STAT_CARDS.map((card) => (
                <div key={card.label} className="bento-card p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${card.iconBg}`}>
                      {card.icon}
                    </div>
                    <TrendingUp className="w-3.5 h-3.5 text-zinc-700" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{card.label}</div>
                    <div className="font-heading text-3xl font-black text-white leading-none mt-0.5">{card.value}</div>
                    <div className={`text-[10px] font-semibold mt-1 ${card.subColor}`}>{card.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Middle Row ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

              {/* Upcoming Match */}
              <div className="lg:col-span-3 bento-card p-5 flex flex-col bg-gradient-to-b from-[#161821] via-[#101217] to-[#0d0e12] relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-red-600/15 blur-3xl rounded-full pointer-events-none" />

                <div className="relative z-10 text-[10px] font-black tracking-[0.2em] text-red-500 uppercase text-center mb-3">
                  Upcoming Match
                </div>

                <div className="relative z-10 text-[10px] font-bold text-red-400 tracking-widest uppercase text-center mb-3">
                  {NEXT_MATCH.formattedDate}
                </div>

                {/* VS */}
                <div className="relative z-10 flex items-center justify-around mb-3">
                  <div className="flex flex-col items-center gap-1.5">
                    <ClubBadge team={NEXT_MATCH.homeTeam.name} size="lg" className="drop-shadow-[0_0_12px_rgba(225,29,72,0.4)]" />
                    <span className="font-heading text-[11px] font-black tracking-wide text-white text-center leading-tight">{NEXT_MATCH.homeTeam.name}</span>
                  </div>
                  <span className="font-heading text-2xl font-black text-zinc-500 italic">VS</span>
                  <div className="flex flex-col items-center gap-1.5">
                    <ClubBadge team={NEXT_MATCH.awayTeam.name} size="lg" className="drop-shadow-[0_0_12px_rgba(249,115,22,0.4)]" />
                    <span className="font-heading text-[11px] font-black tracking-wide text-white text-center leading-tight">{NEXT_MATCH.awayTeam.name}</span>
                  </div>
                </div>

                <div className="relative z-10 text-center text-[10px] text-zinc-500 font-semibold mb-3">
                  {NEXT_MATCH.stadium}, {NEXT_MATCH.city}
                </div>

                {/* Countdown */}
                <div className="relative z-10 grid grid-cols-4 gap-1.5 bg-black/60 rounded-xl border border-zinc-800 p-2 text-center mb-3">
                  {[
                    { v: countdown.days,    l: 'Days' },
                    { v: countdown.hours,   l: 'Hrs' },
                    { v: countdown.minutes, l: 'Mins' },
                    { v: countdown.seconds, l: 'Secs' },
                  ].map(({ v, l }) => (
                    <div key={l}>
                      <div className={`font-heading text-xl font-black text-red-500 leading-none ${l === 'Secs' ? 'animate-pulse' : ''}`}>{pad(v)}</div>
                      <div className="text-[8px] font-bold text-zinc-500 uppercase tracking-wider mt-1">{l}</div>
                    </div>
                  ))}
                </div>

                <button className="relative z-10 w-full py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_-4px_rgba(225,29,72,0.6)]">
                  View Match Details <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Matches Overview bar chart */}
              <div className="lg:col-span-6 bento-card p-5 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[10px] font-black tracking-[0.2em] text-red-500 uppercase">Matches Overview</div>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-semibold cursor-pointer hover:border-zinc-700 transition-colors">
                    Last 6 Months <ChevronDown className="w-3 h-3 ml-1" />
                  </div>
                </div>
                {/* Legend */}
                <div className="flex items-center gap-4 mb-4">
                  {[
                    { color: 'bg-emerald-500', label: 'Wins' },
                    { color: 'bg-amber-400',   label: 'Draws' },
                    { color: 'bg-red-500',     label: 'Losses' },
                  ].map((l) => (
                    <div key={l.label} className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-semibold">
                      <span className={`w-2.5 h-2.5 rounded-sm ${l.color}`} />
                      {l.label}
                    </div>
                  ))}
                </div>
                {/* Bars */}
                <div className="flex-1 flex items-end gap-3" style={{ minHeight: '120px' }}>
                  {CHART_DATA.map((d) => {
                    const total = d.wins + d.draws + d.losses;
                    const maxH = 120;
                    const totalH = Math.max(8, Math.round((total / MAX_BAR) * maxH));
                    const wH  = Math.round((d.wins   / total) * totalH);
                    const drH = Math.round((d.draws  / total) * totalH);
                    const lH  = Math.max(0, totalH - wH - drH);
                    return (
                      <div key={d.month} className="flex-1 flex flex-col items-center gap-1 group cursor-pointer">
                        <div className="text-[10px] text-zinc-600 font-bold group-hover:text-zinc-300 transition-colors">{total}</div>
                        <div
                          className="w-full flex flex-col-reverse rounded-t-sm overflow-hidden transition-all group-hover:brightness-110"
                          style={{ height: `${totalH}px` }}
                        >
                          {lH  > 0 && <div className="w-full bg-red-500/80"     style={{ height: `${lH}px` }} />}
                          {drH > 0 && <div className="w-full bg-amber-400/80"   style={{ height: `${drH}px` }} />}
                          {wH  > 0 && <div className="w-full bg-emerald-500/80" style={{ height: `${wH}px` }} />}
                        </div>
                        <div className="text-[10px] text-zinc-500 font-semibold mt-1">{d.month}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Activities */}
              <div className="lg:col-span-3 bento-card p-5 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[10px] font-black tracking-[0.2em] text-red-500 uppercase">Recent Activities</div>
                </div>
                <div className="flex-1 space-y-3 overflow-y-auto">
                  {RECENT_ACTIVITIES.map((act) => (
                    <div key={act.id} className="flex items-start gap-3">
                      <ActivityIcon type={act.icon} />
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold text-white truncate">{act.title}</div>
                        <div className="text-[10px] text-zinc-500 truncate">{act.subtitle}</div>
                      </div>
                      <div className="text-[10px] text-zinc-600 font-semibold shrink-0 whitespace-nowrap">{act.timeAgo}</div>
                    </div>
                  ))}
                </div>
                <button className="mt-4 flex items-center justify-center gap-1 text-[10px] font-bold text-zinc-400 hover:text-white transition-colors cursor-pointer group/btn">
                  View All Activities <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* ── Bottom Row: Latest Matches | Quick Actions ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

              {/* Latest Matches table */}
              <div className="lg:col-span-9 bento-card p-5 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[10px] font-black tracking-[0.2em] text-red-500 uppercase">Latest Matches</div>
                  <button className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 hover:text-white transition-colors cursor-pointer group/btn">
                    View All Matches <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px]">
                    <thead>
                      <tr className="border-b border-zinc-800/60">
                        {['DATE', 'HOME TEAM', 'SCORE', 'AWAY TEAM', 'COMPETITION', 'STATUS', 'ACTIONS'].map((h) => (
                          <th key={h} className="pb-2 text-left font-black tracking-wider text-zinc-600 pr-3 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/40">
                      {LATEST_RESULTS.map((m) => {
                        const isSTWin =
                          (m.homeTeam.isStreetTeam && (m.homeScore ?? 0) > (m.awayScore ?? 0)) ||
                          (m.awayTeam.isStreetTeam && (m.awayScore ?? 0) > (m.homeScore ?? 0));
                        return (
                          <tr key={m.id} className="hover:bg-zinc-800/20 transition-colors group/row">
                            <td className="py-2.5 pr-3 text-zinc-400 font-semibold whitespace-nowrap">{m.formattedDate}</td>
                            <td className="py-2.5 pr-3">
                              <div className="flex items-center gap-2">
                                <ClubBadge team={m.homeTeam.name} size="sm" />
                                <span className="font-semibold text-white whitespace-nowrap">{m.homeTeam.name}</span>
                              </div>
                            </td>
                            <td className="py-2.5 pr-3">
                              <span className="font-heading text-base font-black text-white tracking-wider">
                                <span className={m.homeTeam.isStreetTeam ? 'text-red-500' : ''}>{m.homeScore}</span>
                                <span className="text-zinc-600 mx-1">–</span>
                                <span className={m.awayTeam.isStreetTeam ? 'text-red-500' : ''}>{m.awayScore}</span>
                              </span>
                            </td>
                            <td className="py-2.5 pr-3">
                              <div className="flex items-center gap-2">
                                <ClubBadge team={m.awayTeam.name} size="sm" />
                                <span className="font-semibold text-white whitespace-nowrap">{m.awayTeam.name}</span>
                              </div>
                            </td>
                            <td className="py-2.5 pr-3 text-zinc-400 whitespace-nowrap">{m.competition}</td>
                            <td className="py-2.5 pr-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider border ${
                                isSTWin
                                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400'
                                  : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                              }`}>
                                {isSTWin ? 'Win' : 'Draw'}
                              </span>
                            </td>
                            <td className="py-2.5">
                              <div className="flex items-center gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                                <button title="View"   className="p-1 rounded hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"><Eye    className="w-3.5 h-3.5" /></button>
                                <button title="Edit"   className="p-1 rounded hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"><Pencil  className="w-3.5 h-3.5" /></button>
                                <button title="Delete" className="p-1 rounded hover:bg-red-950/60 text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"><Trash2  className="w-3.5 h-3.5" /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="lg:col-span-3 bento-card p-5 flex flex-col">
                <div className="text-[10px] font-black tracking-[0.2em] text-red-500 uppercase mb-4">Quick Actions</div>
                <div className="grid grid-cols-3 gap-3 flex-1">
                  {QUICK_ACTIONS.map((qa) => (
                    <button
                      key={qa.label}
                      className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-zinc-900/70 hover:bg-zinc-800 border border-zinc-800/80 hover:border-red-500/40 transition-all cursor-pointer group/qa text-center"
                    >
                      <span className="text-red-500 group-hover/qa:scale-110 transition-transform">{qa.icon}</span>
                      <span className="text-[9px] font-bold text-zinc-400 group-hover/qa:text-white transition-colors leading-tight">{qa.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
