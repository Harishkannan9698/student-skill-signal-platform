import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SkillProfile {
    username: string;
    score: bigint;
    projectComplexity: ProjectComplexity;
    commitActivity: CommitActivity;
    repositoryQuality: RepositoryQuality;
    grade: string;
    techStack: TechStack;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface CommitActivity {
    totalCommits: bigint;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ProjectComplexity {
    size: bigint;
}
export interface TechStack {
    languages: Array<string>;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface RepositoryQuality {
    stars: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    analyzeGithubProfile(username: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllRankings(): Promise<Array<SkillProfile>>;
    getAverageScore(): Promise<bigint>;
    getCallerProfiles(): Promise<Array<string>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getGradeDistribution(): Promise<[bigint, bigint, bigint, bigint, bigint]>;
    getRankingsByScoreRange(minScore: bigint, maxScore: bigint): Promise<Array<SkillProfile>>;
    getScore(username: string): Promise<[bigint, string]>;
    getTopRankings(limit: bigint): Promise<Array<SkillProfile>>;
    getTotalAnalyzedCount(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitProfile(username: string): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
