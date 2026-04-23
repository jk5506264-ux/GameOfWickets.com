import List "mo:core/List";
import Types "../types/standings";

module {
  public type TeamStanding = Types.TeamStanding;
  public type PlayerCapStat = Types.PlayerCapStat;

  public func getPointsTable(standings : List.List<TeamStanding>) : [TeamStanding] {
    standings.toArray()
  };

  public func getOrangeCap(orangeCap : List.List<PlayerCapStat>) : [PlayerCapStat] {
    orangeCap.toArray()
  };

  public func getPurpleCap(purpleCap : List.List<PlayerCapStat>) : [PlayerCapStat] {
    purpleCap.toArray()
  };

  public func seed(
    standings : List.List<TeamStanding>,
    orangeCap : List.List<PlayerCapStat>,
    purpleCap : List.List<PlayerCapStat>,
  ) {
    if (not standings.isEmpty()) { return };

    // IPL 2025 Points Table – all 10 teams
    standings.add({
      rank = 1;
      teamName = "Mumbai Indians";
      teamShortName = "MI";
      matches = 12;
      wins = 9;
      losses = 3;
      noResult = 0;
      nrr = "+0.812";
      points = 18;
      recentForm = ["W", "W", "W", "L", "W"];
    });

    standings.add({
      rank = 2;
      teamName = "Gujarat Titans";
      teamShortName = "GT";
      matches = 12;
      wins = 8;
      losses = 4;
      noResult = 0;
      nrr = "+0.634";
      points = 16;
      recentForm = ["W", "W", "L", "W", "W"];
    });

    standings.add({
      rank = 3;
      teamName = "Royal Challengers Bengaluru";
      teamShortName = "RCB";
      matches = 12;
      wins = 8;
      losses = 4;
      noResult = 0;
      nrr = "+0.518";
      points = 16;
      recentForm = ["W", "L", "W", "W", "W"];
    });

    standings.add({
      rank = 4;
      teamName = "Chennai Super Kings";
      teamShortName = "CSK";
      matches = 12;
      wins = 7;
      losses = 5;
      noResult = 0;
      nrr = "+0.342";
      points = 14;
      recentForm = ["W", "W", "L", "W", "L"];
    });

    standings.add({
      rank = 5;
      teamName = "Rajasthan Royals";
      teamShortName = "RR";
      matches = 12;
      wins = 6;
      losses = 5;
      noResult = 1;
      nrr = "+0.187";
      points = 13;
      recentForm = ["L", "W", "NR", "W", "L"];
    });

    standings.add({
      rank = 6;
      teamName = "Kolkata Knight Riders";
      teamShortName = "KKR";
      matches = 12;
      wins = 6;
      losses = 6;
      noResult = 0;
      nrr = "+0.091";
      points = 12;
      recentForm = ["L", "L", "W", "W", "W"];
    });

    standings.add({
      rank = 7;
      teamName = "Sunrisers Hyderabad";
      teamShortName = "SRH";
      matches = 12;
      wins = 5;
      losses = 6;
      noResult = 1;
      nrr = "-0.123";
      points = 11;
      recentForm = ["W", "L", "NR", "L", "W"];
    });

    standings.add({
      rank = 8;
      teamName = "Delhi Capitals";
      teamShortName = "DC";
      matches = 12;
      wins = 5;
      losses = 7;
      noResult = 0;
      nrr = "-0.298";
      points = 10;
      recentForm = ["W", "L", "L", "W", "L"];
    });

    standings.add({
      rank = 9;
      teamName = "Lucknow Super Giants";
      teamShortName = "LSG";
      matches = 12;
      wins = 4;
      losses = 7;
      noResult = 1;
      nrr = "-0.512";
      points = 9;
      recentForm = ["L", "W", "L", "NR", "L"];
    });

    standings.add({
      rank = 10;
      teamName = "Punjab Kings";
      teamShortName = "PBKS";
      matches = 12;
      wins = 3;
      losses = 9;
      noResult = 0;
      nrr = "-0.847";
      points = 6;
      recentForm = ["L", "L", "L", "W", "L"];
    });

    // Orange Cap – Top 5 Run Scorers
    orangeCap.add({
      rank = 1;
      playerName = "Virat Kohli";
      teamName = "Royal Challengers Bengaluru";
      teamShortName = "RCB";
      stat = 487;
      matches = 11;
      imageUrl = "/assets/players/placeholder.svg";
    });

    orangeCap.add({
      rank = 2;
      playerName = "Ruturaj Gaikwad";
      teamName = "Chennai Super Kings";
      teamShortName = "CSK";
      stat = 462;
      matches = 12;
      imageUrl = "/assets/players/placeholder.svg";
    });

    orangeCap.add({
      rank = 3;
      playerName = "Jos Buttler";
      teamName = "Rajasthan Royals";
      teamShortName = "RR";
      stat = 441;
      matches = 12;
      imageUrl = "/assets/players/placeholder.svg";
    });

    orangeCap.add({
      rank = 4;
      playerName = "Travis Head";
      teamName = "Sunrisers Hyderabad";
      teamShortName = "SRH";
      stat = 431;
      matches = 11;
      imageUrl = "/assets/players/placeholder.svg";
    });

    orangeCap.add({
      rank = 5;
      playerName = "Shubman Gill";
      teamName = "Gujarat Titans";
      teamShortName = "GT";
      stat = 408;
      matches = 12;
      imageUrl = "/assets/players/placeholder.svg";
    });

    // Purple Cap – Top 5 Wicket Takers
    purpleCap.add({
      rank = 1;
      playerName = "Jasprit Bumrah";
      teamName = "Mumbai Indians";
      teamShortName = "MI";
      stat = 21;
      matches = 12;
      imageUrl = "/assets/players/placeholder.svg";
    });

    purpleCap.add({
      rank = 2;
      playerName = "Yuzvendra Chahal";
      teamName = "Rajasthan Royals";
      teamShortName = "RR";
      stat = 18;
      matches = 12;
      imageUrl = "/assets/players/placeholder.svg";
    });

    purpleCap.add({
      rank = 3;
      playerName = "Rashid Khan";
      teamName = "Gujarat Titans";
      teamShortName = "GT";
      stat = 17;
      matches = 12;
      imageUrl = "/assets/players/placeholder.svg";
    });

    purpleCap.add({
      rank = 4;
      playerName = "Pat Cummins";
      teamName = "Sunrisers Hyderabad";
      teamShortName = "SRH";
      stat = 16;
      matches = 11;
      imageUrl = "/assets/players/placeholder.svg";
    });

    purpleCap.add({
      rank = 5;
      playerName = "Kuldeep Yadav";
      teamName = "Delhi Capitals";
      teamShortName = "DC";
      stat = 15;
      matches = 12;
      imageUrl = "/assets/players/placeholder.svg";
    });
  };
};
