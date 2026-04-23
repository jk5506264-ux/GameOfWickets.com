import List "mo:core/List";
import Types "../types/articles";

module {
  public type Article = Types.Article;

  public func getAll(articles : List.List<Article>) : [Article] {
    articles.toArray()
  };

  public func getByCategory(articles : List.List<Article>, category : Text) : [Article] {
    articles.filter(func(a) { a.category == category }).toArray()
  };

  public func getById(articles : List.List<Article>, id : Text) : ?Article {
    articles.find(func(a) { a.id == id })
  };

  public func seed(articles : List.List<Article>) {
    if (not articles.isEmpty()) { return };

    articles.add({
      id = "art-001";
      title = "MI vs CSK: Mumbai Indians Complete Stunning Comeback in Last-Ball Thriller";
      body = "In a match that had fans on the edge of their seats till the very last delivery, Mumbai Indians pulled off a miraculous 4-wicket win over Chennai Super Kings at the Wankhede Stadium. Hardik Pandya's unbeaten 68 off 38 balls, combined with Jasprit Bumrah's economical spell of 2/18, powered MI to 187/6 in chase of 186. The match came down to 7 needed off the final over, with Pandya smashing a six off Deepak Chahar to seal the deal. CSK skipper MS Dhoni won the toss and opted to bat, with Ruturaj Gaikwad scoring a fluent 74 at the top. However, Mumbai's bowlers made an excellent comeback in the death overs to restrict the score.";
      category = "match-report";
      author = "Rohit Sharma XI";
      imageUrl = "/assets/mi-vs-csk.jpg";
      publishDate = 1745107200000000000;
      engagement = { views = 245000; shares = 18200 };
    });

    articles.add({
      id = "art-002";
      title = "Virat Kohli Hits Scintillating Century to Power RCB to Top of Table";
      body = "Virat Kohli announced himself back to his imperious best with a breathtaking 107 off 61 balls against Punjab Kings at the M. Chinnaswamy Stadium. The innings featured 9 fours and 6 sixes as RCB posted an imposing 221/4. Kohli, who had been in patchy form earlier in the season, looked completely at ease against both pace and spin. He was particularly severe on the PBKS spinners in the middle overs, and his partnership of 142 with Glenn Maxwell came at a stunning run rate of over 11 per over. RCB then dismissed PBKS for 178 to secure a 43-run win and jump to first place in the IPL 2025 points table.";
      category = "match-report";
      author = "Aakash Chopra";
      imageUrl = "/assets/kohli-century.jpg";
      publishDate = 1745020800000000000;
      engagement = { views = 389000; shares = 31400 };
    });

    articles.add({
      id = "art-003";
      title = "IPL 2025 Fantasy Tips: Top Picks for Matchday 32 – KKR vs SRH";
      body = "As Kolkata Knight Riders take on Sunrisers Hyderabad in what promises to be a high-scoring affair at the Eden Gardens, here are the top fantasy picks for matchday 32. Captain pick: Sunil Narine (KKR) – The mystery spinner has been in exceptional form, picking up 14 wickets in 10 matches while scoring crucial runs in the middle order. Vice-captain pick: Heinrich Klaasen (SRH) – The South African wicketkeeper-batter has been the most consistent SRH batter this season with an average of 58 and a strike rate above 170. Other must-haves: Varun Chakravarthy, Travis Head, Andre Russell. Budget picks: Suyash Sharma, Rahmanullah Gurbaz. The Eden Gardens pitch has been a belter this season, so choose your batters wisely.";
      category = "fantasy-tips";
      author = "Fantasy Cricket Expert";
      imageUrl = "/assets/fantasy-kkr-srh.jpg";
      publishDate = 1745193600000000000;
      engagement = { views = 178000; shares = 22100 };
    });

    articles.add({
      id = "art-004";
      title = "Jasprit Bumrah's Return: How He Has Transformed MI's Bowling Attack in IPL 2025";
      body = "Since his return from injury, Jasprit Bumrah has been nothing short of sensational for Mumbai Indians in IPL 2025. The right-arm pacer currently leads the Purple Cap race with 21 wickets in 12 matches at an economy rate of just 6.4. His ability to deliver in the powerplay, middle overs, and death overs makes him uniquely valuable. In the last five matches, he has picked up at least one wicket per game, including a match-winning 4/18 against RR. Bowling coach Shane Bond credits Bumrah's improved fitness management programme and his work on a new slower ball variation that has bamboozled batters across the season.";
      category = "analysis";
      author = "Sanjay Manjrekar";
      imageUrl = "/assets/bumrah-analysis.jpg";
      publishDate = 1744934400000000000;
      engagement = { views = 156000; shares = 12800 };
    });

    articles.add({
      id = "art-005";
      title = "RR vs DC: Rajasthan Royals' Sanju Samson Scores 89 in Losing Cause";
      body = "Despite a captain's knock of 89 off 48 balls from Sanju Samson, Rajasthan Royals fell to a 12-run defeat against Delhi Capitals at the Sawai Mansingh Stadium. DC posted 195/5 on the back of Jake Fraser-McGurk's blistering 76 off 34 balls and a late cameo from Axar Patel. Samson gave RR a fighting chance but found too little support at the other end. Kuldeep Yadav's two crucial wickets in the 17th over ultimately sealed DC's victory. The loss drops RR to 5th place on the points table, while DC move up to 3rd. This result keeps the playoff race intense with five teams separated by just two points.";
      category = "match-report";
      author = "Harsha Bhogle";
      imageUrl = "/assets/samson-rr.jpg";
      publishDate = 1744848000000000000;
      engagement = { views = 124000; shares = 9600 };
    });

    articles.add({
      id = "art-006";
      title = "IPL 2025 Mid-Season Review: Orange Cap Race Gets Heated With 5 Players in Contention";
      body = "With the IPL 2025 season at the halfway mark, the Orange Cap race has never been closer. Virat Kohli (RCB) leads with 487 runs in 11 matches, closely followed by Ruturaj Gaikwad (CSK) on 462, Jos Buttler (RR) on 441, Travis Head (SRH) on 431, and Shubman Gill (GT) on 408. Kohli's consistency is staggering – he has crossed 30 in 9 of his 11 innings. Gaikwad has been the most elegant, with four fifties and one century. Head has been the most destructive, smashing at a strike rate of 172. The race is poised for an explosive second half of the tournament.";
      category = "analysis";
      author = "Sunil Gavaskar";
      imageUrl = "/assets/orange-cap-race.jpg";
      publishDate = 1744761600000000000;
      engagement = { views = 203000; shares = 17500 };
    });

    articles.add({
      id = "art-007";
      title = "GT vs LSG: Shubman Gill's Leadership Masterclass as Gujarat Titans Win by 8 Wickets";
      body = "Gujarat Titans captain Shubman Gill led from the front with an unbeaten 93 off 58 balls as GT chased down Lucknow Super Giants' total of 168 with 14 balls to spare. GT's bowling, led by Mohammed Siraj (3/24) and Rashid Khan (2/31), restricted LSG to a below-par score. Gill then anchored the chase beautifully, finding the boundary at will against both pace and spin. His partnership of 121 with Sai Sudharsan was the cornerstone of the chase. With this win, GT consolidate their 2nd position on the table with 16 points from 10 games. LSG are now in danger of missing the playoffs, sitting 7th with 10 points.";
      category = "match-report";
      author = "Dinesh Karthik";
      imageUrl = "/assets/gill-gt.jpg";
      publishDate = 1744675200000000000;
      engagement = { views = 145000; shares = 11200 };
    });

    articles.add({
      id = "art-008";
      title = "IPL 2025 Prediction: Who Will Win the Trophy? Expert Analysis and Probability";
      body = "With the IPL 2025 season heating up, our panel of experts has assessed the title probabilities for each team. MI leads the predictions at 22% – their balanced squad and late-season form make them the favourites. RCB (19%) look dangerous with Kohli in red-hot form. GT (17%) have the most settled batting order. CSK (15%) never write off under Dhoni. KKR (12%) are the defending champions hunting a hat-trick. RR (9%), DC (4%), SRH (1%), PBKS (1%), LSG (0%) round out the field. Key factors: head-to-head record in knockout stages, squad depth, bowler fitness, and home ground advantage in the later stages of the tournament.";
      category = "predictions";
      author = "IPL Analyst Team";
      imageUrl = "/assets/ipl-predictions.jpg";
      publishDate = 1744588800000000000;
      engagement = { views = 312000; shares = 28900 };
    });

    articles.add({
      id = "art-009";
      title = "PBKS vs SRH: Heinrich Klaasen Smashes Record-Breaking 112 Off 51 Balls in SRH's Massive Win";
      body = "Heinrich Klaasen produced perhaps the most devastating innings of IPL 2025, blasting an unbeaten 112 off just 51 balls to power Sunrisers Hyderabad to a mammoth 248/4 against Punjab Kings at the Punjab Cricket Association Stadium. Klaasen's innings featured 8 fours and 10 sixes as he feasted on the PBKS bowling attack. Travis Head had provided the early momentum with 68 off 34 at the top, before Klaasen took over with an absolutely brutal assault in the last 8 overs. PBKS were never in the hunt in reply, managing 186/8 as Pat Cummins claimed 3/28 in a match that SRH won by 62 runs.";
      category = "match-report";
      author = "Wasim Jaffer";
      imageUrl = "/assets/klaasen-srh.jpg";
      publishDate = 1744502400000000000;
      engagement = { views = 267000; shares = 21300 };
    });
  };
};
