import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

module {
  type OldActor = {
    studentProfiles : Map.Map<Text, (Nat, Int, { #pending; #analyzed; #error })>;
    profiles : Map.Map<Text, {
      username : Text;
      techStack : { languages : [Text] };
      commitActivity : { totalCommits : Nat };
      repositoryQuality : { stars : Nat };
      projectComplexity : { size : Nat };
      score : Nat;
      grade : Text;
    }>;
    nextId : Nat;
  };

  type NewActor = {
    studentProfiles : Map.Map<Text, (Nat, Int, { #pending; #analyzed; #error })>;
    profiles : Map.Map<Text, {
      username : Text;
      techStack : { languages : [Text] };
      commitActivity : { totalCommits : Nat };
      repositoryQuality : { stars : Nat };
      projectComplexity : { size : Nat };
      score : Nat;
      grade : Text;
    }>;
    principalProfiles : Map.Map<Principal, [Text]>;
    nextId : Nat;
  };

  public func run(old : OldActor) : NewActor {
    let principalProfiles = Map.empty<Principal, [Text]>();
    {
      old with
      principalProfiles
    };
  };
};
