module {
  public type ExpertPick = {
    expertName : Text;
    pickedTeam : Text;
    reasoning : Text;
  };

  public type Prediction = {
    id : Text;
    matchId : Text;
    predictedWinner : Text;
    winProbability : Nat; // percentage 0-100
    keyFactors : [Text];
    expertPicks : [ExpertPick];
  };
};
