import List "mo:core/List";
import StandingsTypes "../types/standings";
import StandingsLib "../lib/standings";

mixin (
  standings : List.List<StandingsTypes.TeamStanding>,
  orangeCap : List.List<StandingsTypes.PlayerCapStat>,
  purpleCap : List.List<StandingsTypes.PlayerCapStat>,
) {
  public query func getPointsTable() : async [StandingsTypes.TeamStanding] {
    StandingsLib.getPointsTable(standings)
  };

  public query func getOrangeCap() : async [StandingsTypes.PlayerCapStat] {
    StandingsLib.getOrangeCap(orangeCap)
  };

  public query func getPurpleCap() : async [StandingsTypes.PlayerCapStat] {
    StandingsLib.getPurpleCap(purpleCap)
  };
};
