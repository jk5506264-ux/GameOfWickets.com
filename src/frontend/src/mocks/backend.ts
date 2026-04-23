import type { backendInterface, Article, Match, Commentary, Prediction, TeamStanding, PlayerCapStat } from "../backend";
import { MatchStatus } from "../backend";

const sampleArticle1: Article = {
  id: "art-001",
  title: "MI vs CSK: मुंबई इंडियंस की शानदार जीत, रोहित शर्मा की फिफ्टी",
  publishDate: BigInt(1714000000),
  body: "मुंबई इंडियंस ने चेन्नई सुपर किंग्स को 5 विकेट से हराया। रोहित शर्मा ने 54 रन की पारी खेली।",
  author: "Rajesh Kumar",
  imageUrl: "https://placehold.co/800x450/1a1a2e/orange?text=MI+vs+CSK",
  category: "match-report",
  engagement: { shares: BigInt(1200), views: BigInt(45000) },
};

const sampleArticle2: Article = {
  id: "art-002",
  title: "IPL 2025: पॉइंट्स टेबल में RCB ने लगाई छलांग",
  publishDate: BigInt(1714050000),
  body: "रॉयल चैलेंजर्स बैंगलोर ने लगातार तीन जीत के बाद पॉइंट्स टेबल में चौथे स्थान पर कब्जा किया।",
  author: "Priya Sharma",
  imageUrl: "https://placehold.co/800x450/1a1a2e/gold?text=RCB+Rising",
  category: "news",
  engagement: { shares: BigInt(800), views: BigInt(32000) },
};

const sampleMatch1: Match = {
  id: "match-001",
  status: MatchStatus.live,
  team1: "Mumbai Indians",
  team2: "Chennai Super Kings",
  venue: "Wankhede Stadium, Mumbai",
  date: "2025-04-23",
  time: "19:30",
  innings: [
    { teamName: "Mumbai Indians", overs: "15.4", runs: BigInt(142), wickets: BigInt(3) },
    { teamName: "Chennai Super Kings", overs: "20.0", runs: BigInt(180), wickets: BigInt(6) },
  ],
};

const sampleMatch2: Match = {
  id: "match-002",
  status: MatchStatus.scheduled,
  team1: "Royal Challengers Bangalore",
  team2: "Kolkata Knight Riders",
  venue: "M. Chinnaswamy Stadium, Bangalore",
  date: "2025-04-24",
  time: "15:30",
  innings: [],
};

const sampleMatch3: Match = {
  id: "match-003",
  status: MatchStatus.completed,
  result: "Rajasthan Royals won by 8 wickets",
  team1: "Rajasthan Royals",
  team2: "Punjab Kings",
  venue: "Sawai Mansingh Stadium, Jaipur",
  date: "2025-04-22",
  time: "19:30",
  innings: [
    { teamName: "Punjab Kings", overs: "20.0", runs: BigInt(155), wickets: BigInt(9) },
    { teamName: "Rajasthan Royals", overs: "17.2", runs: BigInt(156), wickets: BigInt(2) },
  ],
};

const sampleCommentary: Commentary[] = [
  { ballNumber: "15.4", runs: BigInt(4), text: "रोहित शर्मा ने मिड-ऑफ पर चौका लगाया!", matchId: "match-001", isWicket: false },
  { ballNumber: "15.3", runs: BigInt(6), text: "विराट कोहली का शानदार छक्का, गैलरी में गया!", matchId: "match-001", isWicket: false },
  { ballNumber: "15.2", runs: BigInt(0), text: "अच्छी लाइन और लेंथ पर डिलीवरी, बल्लेबाज़ ने छोड़ा।", matchId: "match-001", isWicket: true, wicketInfo: "Suryakumar Yadav c Dhoni b Jadeja 34" },
];

const samplePrediction: Prediction = {
  id: "pred-001",
  matchId: "match-001",
  predictedWinner: "Mumbai Indians",
  winProbability: BigInt(65),
  keyFactors: ["Wankhede pitch favours batters", "MI's home record is strong", "CSK missing key pacer"],
  expertPicks: [
    { expertName: "Sourav Ganguly", pickedTeam: "Mumbai Indians", reasoning: "MI has the best batting lineup at Wankhede" },
    { expertName: "Harsha Bhogle", pickedTeam: "Chennai Super Kings", reasoning: "CSK experience under pressure is unmatched" },
  ],
};

const sampleStandings: TeamStanding[] = [
  { rank: BigInt(1), teamName: "Rajasthan Royals", teamShortName: "RR", matches: BigInt(8), wins: BigInt(6), losses: BigInt(2), noResult: BigInt(0), points: BigInt(12), nrr: "+0.854", recentForm: ["W", "W", "W", "L", "W"] },
  { rank: BigInt(2), teamName: "Kolkata Knight Riders", teamShortName: "KKR", matches: BigInt(8), wins: BigInt(5), losses: BigInt(3), noResult: BigInt(0), points: BigInt(10), nrr: "+0.421", recentForm: ["W", "L", "W", "W", "W"] },
  { rank: BigInt(3), teamName: "Mumbai Indians", teamShortName: "MI", matches: BigInt(8), wins: BigInt(5), losses: BigInt(3), noResult: BigInt(0), points: BigInt(10), nrr: "+0.312", recentForm: ["W", "W", "L", "W", "W"] },
  { rank: BigInt(4), teamName: "Royal Challengers Bangalore", teamShortName: "RCB", matches: BigInt(8), wins: BigInt(4), losses: BigInt(4), noResult: BigInt(0), points: BigInt(8), nrr: "-0.055", recentForm: ["W", "W", "W", "L", "L"] },
];

const sampleOrangeCap: PlayerCapStat[] = [
  { rank: BigInt(1), playerName: "Virat Kohli", teamName: "Royal Challengers Bangalore", teamShortName: "RCB", matches: BigInt(8), stat: BigInt(442), imageUrl: "https://placehold.co/80x80/ff6b00/white?text=VK" },
  { rank: BigInt(2), playerName: "Rohit Sharma", teamName: "Mumbai Indians", teamShortName: "MI", matches: BigInt(8), stat: BigInt(398), imageUrl: "https://placehold.co/80x80/004ba0/white?text=RS" },
];

const samplePurpleCap: PlayerCapStat[] = [
  { rank: BigInt(1), playerName: "Jasprit Bumrah", teamName: "Mumbai Indians", teamShortName: "MI", matches: BigInt(8), stat: BigInt(18), imageUrl: "https://placehold.co/80x80/004ba0/white?text=JB" },
  { rank: BigInt(2), playerName: "Yuzvendra Chahal", teamName: "Rajasthan Royals", teamShortName: "RR", matches: BigInt(8), stat: BigInt(15), imageUrl: "https://placehold.co/80x80/ff0033/white?text=YC" },
];

export const mockBackend: backendInterface = {
  getArticle: async (id: string) => {
    if (id === "art-001") return sampleArticle1;
    if (id === "art-002") return sampleArticle2;
    return null;
  },
  getArticles: async (_category: string | null) => [sampleArticle1, sampleArticle2],
  getCommentary: async (_matchId: string) => sampleCommentary,
  getMatch: async (id: string) => {
    if (id === "match-001") return sampleMatch1;
    if (id === "match-002") return sampleMatch2;
    if (id === "match-003") return sampleMatch3;
    return null;
  },
  getMatches: async (_status: string | null) => [sampleMatch1, sampleMatch2, sampleMatch3],
  getOrangeCap: async () => sampleOrangeCap,
  getPointsTable: async () => sampleStandings,
  getPredictions: async (_matchId: string | null) => [samplePrediction],
  getPurpleCap: async () => samplePurpleCap,
};
