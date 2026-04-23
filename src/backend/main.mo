import List "mo:core/List";
import ArticleTypes "types/articles";
import MatchTypes "types/matches";
import PredictionTypes "types/predictions";
import StandingsTypes "types/standings";
import ArticleLib "lib/articles";
import MatchLib "lib/matches";
import PredictionLib "lib/predictions";
import StandingsLib "lib/standings";
import ArticlesApi "mixins/articles-api";
import MatchesApi "mixins/matches-api";
import PredictionsApi "mixins/predictions-api";
import StandingsApi "mixins/standings-api";

actor {
  // --- State ---
  let articles    = List.empty<ArticleTypes.Article>();
  let matches     = List.empty<MatchTypes.Match>();
  let commentary  = List.empty<MatchTypes.Commentary>();
  let predictions = List.empty<PredictionTypes.Prediction>();
  let standings   = List.empty<StandingsTypes.TeamStanding>();
  let orangeCap   = List.empty<StandingsTypes.PlayerCapStat>();
  let purpleCap   = List.empty<StandingsTypes.PlayerCapStat>();

  // --- Seed on first deploy ---
  ArticleLib.seed(articles);
  MatchLib.seed(matches, commentary);
  PredictionLib.seed(predictions);
  StandingsLib.seed(standings, orangeCap, purpleCap);

  // --- Mixins ---
  include ArticlesApi(articles);
  include MatchesApi(matches, commentary);
  include PredictionsApi(predictions);
  include StandingsApi(standings, orangeCap, purpleCap);
};
