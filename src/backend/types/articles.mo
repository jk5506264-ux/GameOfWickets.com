module {
  public type EngagementMetrics = {
    views : Nat;
    shares : Nat;
  };

  public type Article = {
    id : Text;
    title : Text;
    body : Text;
    category : Text;
    author : Text;
    imageUrl : Text;
    publishDate : Int; // Timestamp
    engagement : EngagementMetrics;
  };
};
