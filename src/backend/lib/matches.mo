import List "mo:core/List";
import Types "../types/matches";

module {
  public type Match = Types.Match;
  public type Commentary = Types.Commentary;

  public func getAll(matches : List.List<Match>) : [Match] {
    matches.toArray()
  };

  public func getByStatus(matches : List.List<Match>, status : Text) : [Match] {
    matches.filter(func(m) {
      switch (m.status) {
        case (#live) { status == "live" };
        case (#scheduled) { status == "scheduled" };
        case (#completed) { status == "completed" };
      }
    }).toArray()
  };

  public func getById(matches : List.List<Match>, id : Text) : ?Match {
    matches.find(func(m) { m.id == id })
  };

  public func getCommentary(commentary : List.List<Commentary>, matchId : Text) : [Commentary] {
    commentary.filter(func(c) { c.matchId == matchId }).toArray()
  };

  public func seed(matches : List.List<Match>, commentary : List.List<Commentary>) {
    if (not matches.isEmpty()) { return };

    // LIVE MATCH 1: MI vs KKR
    matches.add({
      id = "match-001";
      team1 = "Mumbai Indians";
      team2 = "Kolkata Knight Riders";
      date = "2025-04-23";
      time = "19:30";
      venue = "Wankhede Stadium, Mumbai";
      status = #live;
      innings = [
        { teamName = "Kolkata Knight Riders"; runs = 186; wickets = 10; overs = "20.0" },
        { teamName = "Mumbai Indians"; runs = 142; wickets = 4; overs = "16.2" },
      ];
      result = null;
    });

    // LIVE MATCH 2: RCB vs CSK
    matches.add({
      id = "match-002";
      team1 = "Royal Challengers Bengaluru";
      team2 = "Chennai Super Kings";
      date = "2025-04-23";
      time = "15:30";
      venue = "M. Chinnaswamy Stadium, Bengaluru";
      status = #live;
      innings = [
        { teamName = "Royal Challengers Bengaluru"; runs = 198; wickets = 6; overs = "20.0" },
        { teamName = "Chennai Super Kings"; runs = 87; wickets = 3; overs = "11.0" },
      ];
      result = null;
    });

    // UPCOMING MATCH 1: GT vs RR
    matches.add({
      id = "match-003";
      team1 = "Gujarat Titans";
      team2 = "Rajasthan Royals";
      date = "2025-04-25";
      time = "19:30";
      venue = "Narendra Modi Stadium, Ahmedabad";
      status = #scheduled;
      innings = [];
      result = null;
    });

    // UPCOMING MATCH 2: SRH vs DC
    matches.add({
      id = "match-004";
      team1 = "Sunrisers Hyderabad";
      team2 = "Delhi Capitals";
      date = "2025-04-26";
      time = "19:30";
      venue = "Rajiv Gandhi International Stadium, Hyderabad";
      status = #scheduled;
      innings = [];
      result = null;
    });

    // UPCOMING MATCH 3: PBKS vs LSG
    matches.add({
      id = "match-005";
      team1 = "Punjab Kings";
      team2 = "Lucknow Super Giants";
      date = "2025-04-27";
      time = "15:30";
      venue = "Punjab Cricket Association Stadium, Mohali";
      status = #scheduled;
      innings = [];
      result = null;
    });

    // COMPLETED MATCH 1: RR vs MI
    matches.add({
      id = "match-006";
      team1 = "Rajasthan Royals";
      team2 = "Mumbai Indians";
      date = "2025-04-20";
      time = "19:30";
      venue = "Sawai Mansingh Stadium, Jaipur";
      status = #completed;
      innings = [
        { teamName = "Rajasthan Royals"; runs = 204; wickets = 5; overs = "20.0" },
        { teamName = "Mumbai Indians"; runs = 207; wickets = 4; overs = "19.3" },
      ];
      result = ?"Mumbai Indians won by 6 wickets (3 balls remaining)";
    });

    // COMPLETED MATCH 2: CSK vs GT
    matches.add({
      id = "match-007";
      team1 = "Chennai Super Kings";
      team2 = "Gujarat Titans";
      date = "2025-04-19";
      time = "19:30";
      venue = "MA Chidambaram Stadium, Chennai";
      status = #completed;
      innings = [
        { teamName = "Chennai Super Kings"; runs = 178; wickets = 7; overs = "20.0" },
        { teamName = "Gujarat Titans"; runs = 162; wickets = 10; overs = "19.2" },
      ];
      result = ?"Chennai Super Kings won by 16 runs";
    });

    // COMPLETED MATCH 3: SRH vs KKR
    matches.add({
      id = "match-008";
      team1 = "Sunrisers Hyderabad";
      team2 = "Kolkata Knight Riders";
      date = "2025-04-18";
      time = "19:30";
      venue = "Rajiv Gandhi International Stadium, Hyderabad";
      status = #completed;
      innings = [
        { teamName = "Sunrisers Hyderabad"; runs = 231; wickets = 4; overs = "20.0" },
        { teamName = "Kolkata Knight Riders"; runs = 224; wickets = 8; overs = "20.0" },
      ];
      result = ?"Sunrisers Hyderabad won by 7 runs";
    });

    // Commentary for LIVE MATCH 1 (MI vs KKR) - MI innings in progress
    commentary.add({
      matchId = "match-001";
      ballNumber = "16.2";
      runs = 4;
      isWicket = false;
      wicketInfo = null;
      text = "Sunil Narine to Hardik Pandya, FOUR! Pandya drives through the covers with authority, the ball races to the boundary. MI need 45 off 22 balls now.";
    });

    commentary.add({
      matchId = "match-001";
      ballNumber = "16.1";
      runs = 1;
      isWicket = false;
      wicketInfo = null;
      text = "Sunil Narine to Rohit Sharma, pushed to mid-on for a single. Rohit has been watchful tonight, 34 off 28 balls.";
    });

    commentary.add({
      matchId = "match-001";
      ballNumber = "15.6";
      runs = 0;
      isWicket = true;
      wicketInfo = ?"Tilak Varma c Venkatesh Iyer b Varun Chakravarthy 28 (19)";
      text = "OUT! Varun Chakravarthy strikes! Tilak Varma looks to slog sweep but gets a top edge that loops to Venkatesh at mid-wicket. Big wicket for KKR!";
    });

    commentary.add({
      matchId = "match-001";
      ballNumber = "15.4";
      runs = 6;
      isWicket = false;
      wicketInfo = null;
      text = "Varun Chakravarthy to Tilak Varma, SIX! Tilak goes down on one knee and reverse sweeps the spinner over short third man for a maximum. Incredible shot!";
    });

    commentary.add({
      matchId = "match-001";
      ballNumber = "15.2";
      runs = 4;
      isWicket = false;
      wicketInfo = null;
      text = "Varun Chakravarthy to Rohit Sharma, FOUR! Rohit gets down and sweeps the googly fine off the glove, the ball beats the fine leg fielder and goes to the fence.";
    });

    commentary.add({
      matchId = "match-001";
      ballNumber = "14.5";
      runs = 6;
      isWicket = false;
      wicketInfo = null;
      text = "Andre Russell to Hardik Pandya, SIX! Pandya picks up the length early and launches a massive flat six over long-on. The ball sails into the second tier! Wankhede is electric!";
    });

    commentary.add({
      matchId = "match-001";
      ballNumber = "14.3";
      runs = 0;
      isWicket = true;
      wicketInfo = ?"Suryakumar Yadav b Andre Russell 41 (22)";
      text = "BOWLED! Russell produces a stunning in-swinging yorker that crashes into Suryakumar Yadav's stumps! SKY departs for 41. What a delivery from the big man!";
    });

    // Commentary for LIVE MATCH 2 (RCB vs CSK) - CSK innings in progress
    commentary.add({
      matchId = "match-002";
      ballNumber = "11.0";
      runs = 1;
      isWicket = false;
      wicketInfo = null;
      text = "Mohammed Siraj to Ruturaj Gaikwad, clipped to square leg for a single. CSK need 112 more from 54 balls. The run rate is climbing steeply.";
    });

    commentary.add({
      matchId = "match-002";
      ballNumber = "10.5";
      runs = 6;
      isWicket = false;
      wicketInfo = null;
      text = "Yuzvendra Chahal to Shivam Dube, SIX! Dube comes down the track and dispatches the leg spinner over long-on. He's providing some hope for CSK here.";
    });

    commentary.add({
      matchId = "match-002";
      ballNumber = "10.4";
      runs = 0;
      isWicket = true;
      wicketInfo = ?"Ajinkya Rahane lbw b Yuzvendra Chahal 12 (14)";
      text = "OUT! Chahal traps Rahane in front. The ball dipped and turned, hitting the batsman below the knee roll. CSK are in trouble at 73/3.";
    });

    commentary.add({
      matchId = "match-002";
      ballNumber = "10.2";
      runs = 4;
      isWicket = false;
      wicketInfo = null;
      text = "Yuzvendra Chahal to Ruturaj Gaikwad, FOUR! Gaikwad sweeps hard over backward square leg, the ball races to the fence. He's looking good for a big score here.";
    });

    commentary.add({
      matchId = "match-002";
      ballNumber = "9.6";
      runs = 0;
      isWicket = true;
      wicketInfo = ?"Devon Conway c Virat Kohli b Mohammed Siraj 18 (16)";
      text = "OUT! Siraj gets Devon Conway to edge behind! Kohli takes a sharp catch at slip. Two wickets in the over and RCB are firmly in control now.";
    });
  };
};
