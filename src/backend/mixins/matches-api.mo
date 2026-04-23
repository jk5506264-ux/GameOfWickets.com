import List "mo:core/List";
import MatchTypes "../types/matches";
import MatchLib "../lib/matches";

mixin (
  matches : List.List<MatchTypes.Match>,
  commentary : List.List<MatchTypes.Commentary>,
) {
  public query func getMatches(status : ?Text) : async [MatchTypes.Match] {
    switch (status) {
      case (?s) { MatchLib.getByStatus(matches, s) };
      case null { MatchLib.getAll(matches) };
    }
  };

  public query func getMatch(id : Text) : async ?MatchTypes.Match {
    MatchLib.getById(matches, id)
  };

  public query func getCommentary(matchId : Text) : async [MatchTypes.Commentary] {
    MatchLib.getCommentary(commentary, matchId)
  };
};
