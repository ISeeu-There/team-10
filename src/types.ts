export interface Player {
  id: string;
  number: number;
  name: string;
  fullName: string;
  position: string;
  positionCategory: 'GK' | 'DEF' | 'MID' | 'FWD';
  country: string;
  countryCode: string;
  flag: string;
  age: number;
  height: string;
  nationality: string;
  careerPeriod: string;
  image: string;
  avatar: string;
  stats: {
    matches: number;
    goals: number;
    assists: number;
    rating: number;
    speed: number;
    dribbling: number;
  };
  pitchPosition: {
    // 0-100% position on the mini football pitch
    x: number; // horizontal from left
    y: number; // vertical from top
    zone: 'lb' | 'cb' | 'rb' | 'cm' | 'cam' | 'lw' | 'rw' | 'st' | 'gk';
  };
  bio: string;
  signatureMove: string;
}

export interface GoalScorer {
  player: string;
  minute: string;
  team: 'home' | 'away';
  isPenalty?: boolean;
  isOwnGoal?: boolean;
  assist?: string;
}

export interface Match {
  id: string;
  date: string;
  formattedDate: string;
  time: string;
  stadium: string;
  city: string;
  homeTeam: {
    name: string;
    shortName: string;
    logo: string;
    isStreetTeam?: boolean;
  };
  awayTeam: {
    name: string;
    shortName: string;
    logo: string;
    isStreetTeam?: boolean;
  };
  isHome: boolean;
  status: 'upcoming' | 'live' | 'finished';
  homeScore?: number;
  awayScore?: number;
  scorers?: GoalScorer[];
  competition: string;
  referee?: string;
  weather?: string;
  ticketPrice?: string;
  highlights?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'trophy' | 'cup' | 'star' | 'flag';
  highlight?: boolean;
}

export interface Sponsor {
  id: string;
  name: string;
  category: 'Main' | 'Official Partner' | 'Equipment' | 'Beverage & Energy' | 'Tech';
  logo: string;
  tagline: string;
  description: string;
  url: string;
}

export interface MerchProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  tag: string;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  isNew?: boolean;
}

export interface ClubOverview {
  name: string;
  shortName: string;
  founded: number;
  city: string;
  motto: string;
  stats: {
    matchesPlayed: number;
    wins: number;
    losses: number;
    draws: number;
    winRate: number;
    goalsScored: number;
    goalsConceded: number;
    cleanSheets: number;
    streak: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    socials: {
      instagram: string;
      twitter: string;
      tiktok: string;
      youtube: string;
    };
  };
}
