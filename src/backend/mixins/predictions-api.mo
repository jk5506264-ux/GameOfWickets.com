import List "mo:core/List";
import PredictionTypes "../types/predictions";
import PredictionLib "../lib/predictions";

mixin (predictions : List.List<PredictionTypes.Prediction>) {
  public query func getPredictions(matchId : ?Text) : async [PredictionTypes.Prediction] {
    switch (matchId) {
      case (?id) { PredictionLib.getByMatchId(predictions, id) };
      case null { PredictionLib.getAll(predictions) };
    }
  };
};
