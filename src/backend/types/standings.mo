module {
  public type TeamStanding = {
    rank : Nat;
    teamName : Text;
    teamShortName : Text;
    matches : Nat;
    wins : Nat;
    losses : Nat;
    noResult : Nat;
    nrr : Text;    // Net Run Rate as formatted string e.g. "+0.542"
    points : Nat;
    recentForm : [Text]; // e.g. ["W","W","L","W","W"]
  };

  public type PlayerCapStat = {
    rank : Nat;
    playerName : Text;
    teamName : Text;
    teamShortName : Text;
    stat : Nat;        // runs for Orange Cap, wickets for Purple Cap
    matches : Nat;
    imageUrl : Text;
  };
};
