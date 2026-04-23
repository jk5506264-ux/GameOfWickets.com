import List "mo:core/List";
import Types "../types/predictions";

module {
  public type Prediction = Types.Prediction;

  public func getAll(predictions : List.List<Prediction>) : [Prediction] {
    predictions.toArray()
  };

  public func getByMatchId(predictions : List.List<Prediction>, matchId : Text) : [Prediction] {
    predictions.filter(func(p) { p.matchId == matchId }).toArray()
  };

  public func seed(predictions : List.List<Prediction>) {
    if (not predictions.isEmpty()) { return };

    predictions.add({
      id = "pred-001";
      matchId = "match-001";
      predictedWinner = "Mumbai Indians";
      winProbability = 62;
      keyFactors = [
        "MI's home record at Wankhede is exceptional – 8 wins from last 10 home games",
        "Rohit Sharma averages 52 at Wankhede in IPL, his favourite hunting ground",
        "Jasprit Bumrah's bowling figures against KKR this season: 7 wickets in 2 matches",
        "KKR's middle-order has struggled against pace bowling this season",
        "MI's death-over batting (last 4 overs) is the best in IPL 2025",
      ];
      expertPicks = [
        {
          expertName = "Aakash Chopra";
          pickedTeam = "Mumbai Indians";
          reasoning = "MI at home is a completely different beast. With Rohit in form and Bumrah leading the attack, I back them to win by 15+ runs.";
        },
        {
          expertName = "Harbhajan Singh";
          pickedTeam = "Mumbai Indians";
          reasoning = "The Wankhede pitch suits MI's pace-heavy attack perfectly. KKR will struggle in the powerplay against Bumrah and Boult.";
        },
        {
          expertName = "Sunil Narine (analysis)";
          pickedTeam = "Kolkata Knight Riders";
          reasoning = "KKR have the firepower to post 200+ and our spinners have been outstanding in the middle overs. Don't write us off!";
        },
      ];
    });

    predictions.add({
      id = "pred-002";
      matchId = "match-002";
      predictedWinner = "Royal Challengers Bengaluru";
      winProbability = 57;
      keyFactors = [
        "Kohli has scored 3 consecutive fifties at Chinnaswamy in IPL 2025",
        "RCB's spin-heavy bowling attack suits the Chinnaswamy surface",
        "CSK's top-order has been vulnerable against quality left-arm spin",
        "Faf du Plessis and Kohli's opening partnership averages 89 this season",
        "RCB's powerplay bowling is the most economical in the tournament",
      ];
      expertPicks = [
        {
          expertName = "Virender Sehwag";
          pickedTeam = "Royal Challengers Bengaluru";
          reasoning = "Kohli at home is unstoppable right now. RCB's bowling has also improved massively. This is their year.";
        },
        {
          expertName = "Dinesh Karthik";
          pickedTeam = "Chennai Super Kings";
          reasoning = "Never underestimate CSK. Dhoni's team has the experience to handle any pressure situation. Their middle order is world-class.";
        },
        {
          expertName = "Harsha Bhogle";
          pickedTeam = "Royal Challengers Bengaluru";
          reasoning = "The Chinnaswamy factor is real. RCB's home record this season is flawless and CSK's bowling has been inconsistent away from Chennai.";
        },
      ];
    });

    predictions.add({
      id = "pred-003";
      matchId = "match-003";
      predictedWinner = "Gujarat Titans";
      winProbability = 55;
      keyFactors = [
        "GT are unbeaten in their last 6 home matches at Narendra Modi Stadium",
        "Rashid Khan has picked up 9 wickets in his last 4 matches against RR",
        "Shubman Gill averages 61 at home in IPL 2025",
        "RR's bowling attack misses Ben Stokes who is ruled out with a side strain",
        "GT's powerplay score average of 58 is the highest in the tournament",
      ];
      expertPicks = [
        {
          expertName = "Sunil Gavaskar";
          pickedTeam = "Gujarat Titans";
          reasoning = "The Narendra Modi Stadium is a fortress for GT. With Rashid Khan and Gill in form, I see GT winning comfortably.";
        },
        {
          expertName = "Sanjay Manjrekar";
          pickedTeam = "Rajasthan Royals";
          reasoning = "Don't underestimate RR's batting depth. Samson, Buttler, and Yashasvi Jaiswal – that's three match-winners. RR can chase anything.";
        },
        {
          expertName = "Wasim Jaffer";
          pickedTeam = "Gujarat Titans";
          reasoning = "GT's bowling attack is the most complete in the tournament. Mohammed Siraj to open and Rashid in the middle – nearly impossible to score freely against.";
        },
      ];
    });

    predictions.add({
      id = "pred-004";
      matchId = "match-004";
      predictedWinner = "Sunrisers Hyderabad";
      winProbability = 60;
      keyFactors = [
        "SRH's home record in 2025 – 6 wins from 7 matches at Uppal",
        "Heinrich Klaasen has been in superhuman form with 3 fifties and 1 century in the last 5 games",
        "Travis Head and Abhishek Sharma's powerplay batting is unmatched",
        "DC's bowling has leaked too many runs in the death overs this season",
        "Pat Cummins is averaging 19 with the ball at home this IPL",
      ];
      expertPicks = [
        {
          expertName = "Ravi Shastri";
          pickedTeam = "Sunrisers Hyderabad";
          reasoning = "SRH at home with Klaasen and Head firing is virtually unbeatable. Their total at Uppal averages 205 this season – DC can't chase that.";
        },
        {
          expertName = "Wasim Akram";
          pickedTeam = "Delhi Capitals";
          reasoning = "DC have quietly been one of the most improved teams. Kuldeep Yadav at the death is a massive weapon and Fraser-McGurk can match anyone's firepower.";
        },
        {
          expertName = "Michael Vaughan";
          pickedTeam = "Sunrisers Hyderabad";
          reasoning = "SRH play the most entertaining cricket in the IPL and they have the results to back it up. Head and Klaasen are the two most destructive batters in the comp.";
        },
      ];
    });

    predictions.add({
      id = "pred-005";
      matchId = "match-005";
      predictedWinner = "Punjab Kings";
      winProbability = 52;
      keyFactors = [
        "PBKS at Mohali have won 5 out of 6 matches this season",
        "Shikhar Dhawan's experience in big moments has been invaluable for PBKS",
        "LSG's top order has struggled in day matches this season",
        "Arshdeep Singh's powerplay bowling has improved significantly",
        "PBKS's batting depth extends to number 8 with explosive hitters",
      ];
      expertPicks = [
        {
          expertName = "Yuvraj Singh";
          pickedTeam = "Punjab Kings";
          reasoning = "The Mohali crowd always lifts PBKS. Playing at home is huge and PBKS have the right mix of youth and experience to win this.";
        },
        {
          expertName = "Gautam Gambhir";
          pickedTeam = "Lucknow Super Giants";
          reasoning = "LSG have everything to play for – they need a win to stay in playoff contention. Backed-against-the-wall teams often play their best cricket.";
        },
        {
          expertName = "Anil Kumble";
          pickedTeam = "Punjab Kings";
          reasoning = "Arshdeep Singh and the PBKS spin combination have been very effective at Mohali. The home advantage matters here.";
        },
      ];
    });
  };
};
