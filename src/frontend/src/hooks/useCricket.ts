import { useQuery } from "@tanstack/react-query";
import {
  sampleArticles,
  sampleCommentary,
  sampleMatches,
  sampleOrangeCap,
  samplePointsTable,
  samplePredictions,
  samplePurpleCap,
} from "../data/sampleData";
import type {
  Article,
  Commentary,
  Match,
  MatchStatus,
  PlayerCapStat,
  Prediction,
  TeamStanding,
} from "../types/cricket";

// Since backend interface is empty (no methods yet), we use sample data with
// React Query for consistent data management and future-proofing when backend is wired.

export function useArticles() {
  return useQuery<Article[]>({
    queryKey: ["articles"],
    queryFn: async () => sampleArticles,
    staleTime: 30 * 1000,
  });
}

export function useArticle(id: string) {
  return useQuery<Article | undefined>({
    queryKey: ["article", id],
    queryFn: async () => sampleArticles.find((a) => a.id === id),
    staleTime: 30 * 1000,
    enabled: !!id,
  });
}

export function useMatches(status?: MatchStatus) {
  return useQuery<Match[]>({
    queryKey: ["matches", status],
    queryFn: async () => {
      if (status) return sampleMatches.filter((m) => m.status === status);
      return sampleMatches;
    },
    staleTime: 15 * 1000,
    refetchInterval: 30 * 1000,
  });
}

export function useMatch(id: string) {
  return useQuery<Match | undefined>({
    queryKey: ["match", id],
    queryFn: async () => sampleMatches.find((m) => m.id === id),
    staleTime: 15 * 1000,
    enabled: !!id,
  });
}

export function useCommentary(matchId: string) {
  return useQuery<Commentary[]>({
    queryKey: ["commentary", matchId],
    queryFn: async () => sampleCommentary.filter((c) => c.matchId === matchId),
    staleTime: 10 * 1000,
    refetchInterval: 15 * 1000,
    enabled: !!matchId,
  });
}

export function usePredictions(matchId?: string) {
  return useQuery<Prediction[]>({
    queryKey: ["predictions", matchId],
    queryFn: async () => {
      if (matchId)
        return samplePredictions.filter((p) => p.matchId === matchId);
      return samplePredictions;
    },
    staleTime: 60 * 1000,
  });
}

export function usePointsTable() {
  return useQuery<TeamStanding[]>({
    queryKey: ["points-table"],
    queryFn: async () => samplePointsTable,
    staleTime: 60 * 1000,
  });
}

export function useOrangeCap() {
  return useQuery<PlayerCapStat[]>({
    queryKey: ["orange-cap"],
    queryFn: async () => sampleOrangeCap,
    staleTime: 60 * 1000,
  });
}

export function usePurpleCap() {
  return useQuery<PlayerCapStat[]>({
    queryKey: ["purple-cap"],
    queryFn: async () => samplePurpleCap,
    staleTime: 60 * 1000,
  });
}
