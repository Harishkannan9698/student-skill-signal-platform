import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { SkillProfile } from '../backend';

export function useGetAllRankings() {
  const { actor, isFetching } = useActor();

  return useQuery<SkillProfile[]>({
    queryKey: ['rankings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRankings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTopRankings(limit: number) {
  const { actor, isFetching } = useActor();

  return useQuery<SkillProfile[]>({
    queryKey: ['rankings', 'top', limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopRankings(BigInt(limit));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetScore(username: string) {
  const { actor, isFetching } = useActor();

  return useQuery<[bigint, string]>({
    queryKey: ['score', username],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not ready');
      return actor.getScore(username);
    },
    enabled: !!actor && !isFetching && !!username,
    retry: false,
  });
}

export function useGetTotalCount() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['totalCount'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalAnalyzedCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetGradeDistribution() {
  const { actor, isFetching } = useActor();

  return useQuery<[bigint, bigint, bigint, bigint, bigint]>({
    queryKey: ['gradeDistribution'],
    queryFn: async () => {
      if (!actor) return [BigInt(0), BigInt(0), BigInt(0), BigInt(0), BigInt(0)] as [bigint, bigint, bigint, bigint, bigint];
      return actor.getGradeDistribution();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAverageScore() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['averageScore'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getAverageScore();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitAndAnalyze() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (username: string) => {
      if (!actor) throw new Error('Actor not ready');
      if (!identity) throw new Error('You must be logged in to submit a profile');
      // Submit profile first
      await actor.submitProfile(username);
      // Then trigger analysis
      await actor.analyzeGithubProfile(username);
      return username;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rankings'] });
      queryClient.invalidateQueries({ queryKey: ['totalCount'] });
      queryClient.invalidateQueries({ queryKey: ['gradeDistribution'] });
      queryClient.invalidateQueries({ queryKey: ['averageScore'] });
      queryClient.invalidateQueries({ queryKey: ['myProfiles'] });
    },
  });
}

export function useReanalyzeProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (username: string) => {
      if (!actor) throw new Error('Actor not ready');
      await actor.analyzeGithubProfile(username);
      return username;
    },
    onSuccess: (username) => {
      queryClient.invalidateQueries({ queryKey: ['rankings'] });
      queryClient.invalidateQueries({ queryKey: ['score', username] });
      queryClient.invalidateQueries({ queryKey: ['totalCount'] });
      queryClient.invalidateQueries({ queryKey: ['gradeDistribution'] });
      queryClient.invalidateQueries({ queryKey: ['averageScore'] });
    },
  });
}

export function useGetProfileFromRankings(username: string) {
  const { actor, isFetching } = useActor();

  return useQuery<SkillProfile | null>({
    queryKey: ['profile', username],
    queryFn: async () => {
      if (!actor) return null;
      const all = await actor.getAllRankings();
      return all.find(p => p.username === username) ?? null;
    },
    enabled: !!actor && !isFetching && !!username,
    retry: false,
  });
}

export function useMyProfiles() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<string[]>({
    queryKey: ['myProfiles', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCallerProfiles();
    },
    enabled: !!actor && !isFetching && !!identity,
    retry: false,
  });
}
