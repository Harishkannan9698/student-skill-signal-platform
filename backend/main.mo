import Time "mo:core/Time";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import OutCall "http-outcalls/outcall";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Principal "mo:core/Principal";
import Migration "migration";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

(with migration = Migration.run)
actor {
  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type ProcessingStatus = { #pending; #analyzed; #error };
  type TechStack = { languages : [Text] };
  type CommitActivity = { totalCommits : Nat };
  type RepositoryQuality = { stars : Nat };
  type ProjectComplexity = { size : Nat };
  type SkillProfile = {
    username : Text;
    techStack : TechStack;
    commitActivity : CommitActivity;
    repositoryQuality : RepositoryQuality;
    projectComplexity : ProjectComplexity;
    score : Nat;
    grade : Text;
  };

  public type UserProfile = {
    name : Text;
  };

  let studentProfiles = Map.empty<Text, (Nat, Int, ProcessingStatus)>();
  let profiles = Map.empty<Text, SkillProfile>();
  let principalProfiles = Map.empty<Principal, [Text]>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextId = 0;

  module SkillProfile {
    public func compare(profile1 : SkillProfile, profile2 : SkillProfile) : Order.Order {
      Nat.compare(profile2.score, profile1.score);
    };
  };

  func calculateSkillIndex(
    techStack : TechStack,
    commitActivity : CommitActivity,
    repositoryQuality : RepositoryQuality,
    projectComplexity : ProjectComplexity
  ) : SkillProfile {
    let techScore = techStack.languages.size() * 25;
    let commitScore = commitActivity.totalCommits * 25;
    let repoScore = repositoryQuality.stars * 25;
    let complexityScore = projectComplexity.size * 25;
    let totalScore = (techScore + commitScore + repoScore + complexityScore) / 8;

    let grade = if (totalScore >= 90) {
      "S";
    } else if (totalScore >= 75) {
      "A";
    } else if (totalScore >= 60) {
      "B";
    } else if (totalScore >= 45) {
      "C";
    } else {
      "D";
    };

    {
      username = "";
      techStack;
      commitActivity;
      repositoryQuality;
      projectComplexity;
      score = totalScore;
      grade;
    };
  };

  public shared ({ caller }) func submitProfile(username : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit profiles");
    };
    switch (studentProfiles.get(username)) {
      case (null) {
        let currentTime = Time.now();
        let newProfile = (nextId, currentTime, #pending : ProcessingStatus);
        studentProfiles.add(username, newProfile);
        nextId += 1;
        updatePrincipalProfiles(caller, username);
      };
      case (?_) {
        Runtime.trap("User already submitted GitHub profile");
      };
    };
  };

  func updatePrincipalProfiles(caller : Principal, newUsername : Text) {
    let existingUsernames = switch (principalProfiles.get(caller)) {
      case (null) { [] };
      case (?usernames) { usernames };
    };
    let updatedUsernames = existingUsernames.concat([newUsername]);
    principalProfiles.add(caller, updatedUsernames);
  };

  public shared ({ caller }) func analyzeGithubProfile(username : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can analyze GitHub profiles");
    };
    switch (studentProfiles.get(username)) {
      case (null) {
        Runtime.trap("Profile not submitted");
      };
      case (?(profileId, _, status)) {
        switch (status) {
          case (#pending) {
            let _ = OutCall.httpGetRequest("https://api.github.com/users/" # username, [], transform);
            let techStack : TechStack = { languages = ["Motoko", "Rust"] };
            let commitActivity = { totalCommits = 10 };
            let repositoryQuality = { stars = 5 };
            let projectComplexity = { size = 1024 };
            let skillProfile = calculateSkillIndex(techStack, commitActivity, repositoryQuality, projectComplexity);
            let updatedProfile = {
              username;
              techStack;
              commitActivity;
              repositoryQuality;
              projectComplexity;
              score = skillProfile.score;
              grade = skillProfile.grade;
            };
            profiles.add(username, updatedProfile);

            let currentTime = Time.now();
            studentProfiles.add(username, (profileId, currentTime, #analyzed));
          };
          case (_) {};
        };
      };
    };
  };

  public query ({ caller }) func getScore(username : Text) : async (Nat, Text) {
    switch (profiles.get(username)) {
      case (null) {
        Runtime.trap("Profile analysis does not exist");
      };
      case (?profile) {
        (profile.score, profile.grade);
      };
    };
  };

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public query ({ caller }) func getAllRankings() : async [SkillProfile] {
    profiles.values().toArray().sort();
  };

  public query ({ caller }) func getTopRankings(limit : Nat) : async [SkillProfile] {
    let sortedProfiles = profiles.values().toArray().sort();
    let profileCount = sortedProfiles.size();
    if (limit >= profileCount) {
      sortedProfiles;
    } else {
      Array.tabulate<SkillProfile>(
        limit,
        func(i) {
          sortedProfiles[i];
        },
      );
    };
  };

  public query ({ caller }) func getRankingsByScoreRange(minScore : Nat, maxScore : Nat) : async [SkillProfile] {
    profiles.values().toArray().filter(
      func(profile) {
        profile.score >= minScore and profile.score < maxScore
      }
    ).sort();
  };

  public query ({ caller }) func getTotalAnalyzedCount() : async Nat {
    profiles.values().toArray().size();
  };

  public query ({ caller }) func getGradeDistribution() : async (Nat, Nat, Nat, Nat, Nat) {
    let allProfiles = profiles.values().toArray();

    func countGrade(grade : Text, profiles : [SkillProfile]) : Nat {
      profiles.filter(func(profile) { profile.grade == grade }).size();
    };

    (
      countGrade("S", allProfiles),
      countGrade("A", allProfiles),
      countGrade("B", allProfiles),
      countGrade("C", allProfiles),
      countGrade("D", allProfiles),
    );
  };

  public query ({ caller }) func getAverageScore() : async Nat {
    let allProfiles = profiles.values().toArray();
    let totalScore = allProfiles.foldLeft(0, func(acc, profile) { acc + profile.score });
    let profileCount = allProfiles.size();

    switch (profileCount) {
      case (0) { 0 };
      case (_) { totalScore / profileCount };
    };
  };

  public query ({ caller }) func getCallerProfiles() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their submitted profiles");
    };
    switch (principalProfiles.get(caller)) {
      case (null) { [] };
      case (?usernames) { usernames };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
