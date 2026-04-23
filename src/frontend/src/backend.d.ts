import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Article {
    id: string;
    title: string;
    publishDate: bigint;
    body: string;
    author: string;
    imageUrl: string;
    category: string;
    engagement: EngagementMetrics;
}
export interface EngagementMetrics {
    shares: bigint;
    views: bigint;
}
export interface Prediction {
    id: string;
    expertPicks: Array<ExpertPick>;
    keyFactors: Array<string>;
    predictedWinner: string;
    winProbability: bigint;
    matchId: string;
}
export interface PlayerCapStat {
    teamName: string;
    rank: bigint;
    stat: bigint;
    teamShortName: string;
    imageUrl: string;
    matches: bigint;
    playerName: string;
}
export interface Commentary {
    ballNumber: string;
    runs: bigint;
    text: string;
    matchId: string;
    isWicket: boolean;
    wicketInfo?: string;
}
export interface Match {
    id: string;
    status: MatchStatus;
    result?: string;
    team1: string;
    team2: string;
    venue: string;
    date: string;
    time: string;
    innings: Array<InningsSummary>;
}
export interface ExpertPick {
    pickedTeam: string;
    reasoning: string;
    expertName: string;
}
export interface TeamStanding {
    nrr: string;
    teamName: string;
    rank: bigint;
    wins: bigint;
    recentForm: Array<string>;
    losses: bigint;
    teamShortName: string;
    matches: bigint;
    noResult: bigint;
    points: bigint;
}
export interface InningsSummary {
    teamName: string;
    overs: string;
    runs: bigint;
    wickets: bigint;
}
export enum MatchStatus {
    scheduled = "scheduled",
    live = "live",
    completed = "completed"
}
export interface backendInterface {
    getArticle(id: string): Promise<Article | null>;
    getArticles(category: string | null): Promise<Array<Article>>;
    getCommentary(matchId: string): Promise<Array<Commentary>>;
    getMatch(id: string): Promise<Match | null>;
    getMatches(status: string | null): Promise<Array<Match>>;
    getOrangeCap(): Promise<Array<PlayerCapStat>>;
    getPointsTable(): Promise<Array<TeamStanding>>;
    getPredictions(matchId: string | null): Promise<Array<Prediction>>;
    getPurpleCap(): Promise<Array<PlayerCapStat>>;
}
