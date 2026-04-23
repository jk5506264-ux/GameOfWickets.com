module {
  public type MatchStatus = { #scheduled; #live; #completed };

  public type InningsSummary = {
    teamName : Text;
    runs : Nat;
    wickets : Nat;
    overs : Text; // e.g. "20.0"
  };

  public type Match = {
    id : Text;
    team1 : Text;
    team2 : Text;
    date : Text;       // ISO date string e.g. "2025-04-20"
    time : Text;       // e.g. "19:30"
    venue : Text;
    status : MatchStatus;
    innings : [InningsSummary];
    result : ?Text;    // null when not completed
  };

  public type Commentary = {
    matchId : Text;
    ballNumber : Text; // e.g. "12.3"
    runs : Nat;
    isWicket : Bool;
    wicketInfo : ?Text;
    text : Text;
  };
};
