export interface Article {
  id: string;
  title: string;
  body: string;
  category: string;
  author: string;
  imageUrl: string;
  publishDate: number;
  engagement: {
    views: number;
    shares: number;
  };
}

export type MatchStatus = "scheduled" | "live" | "completed";

export interface InningsSummary {
  team: string;
  runs: number;
  wickets: number;
  overs: string;
  extras?: number;
}

export interface Match {
  id: string;
  team1: string;
  team2: string;
  team1Short: string;
  team2Short: string;
  team1Logo?: string;
  team2Logo?: string;
  date: string;
  time: string;
  venue: string;
  status: MatchStatus;
  innings: InningsSummary[];
  result?: string;
  matchNumber?: number;
  tossInfo?: string;
  currentBatters?: string;
  currentBowler?: string;
}

export interface Commentary {
  matchId: string;
  ballNumber: string;
  runs: number;
  isWicket: boolean;
  wicketInfo?: string;
  text: string;
}

export interface ExpertPick {
  expertName: string;
  pickedTeam: string;
  reasoning: string;
}

export interface Prediction {
  id: string;
  matchId: string;
  predictedWinner: string;
  winProbability: number;
  keyFactors: string[];
  expertPicks: ExpertPick[];
}

export interface TeamStanding {
  rank: number;
  teamName: string;
  teamShortName: string;
  matches: number;
  wins: number;
  losses: number;
  noResult: number;
  nrr: string;
  points: number;
  recentForm: string[];
}

export interface PlayerCapStat {
  rank: number;
  playerName: string;
  teamName: string;
  teamShortName: string;
  stat: number;
  matches: number;
  imageUrl: string;
}
