import List "mo:core/List";
import ArticleTypes "../types/articles";
import ArticleLib "../lib/articles";

mixin (articles : List.List<ArticleTypes.Article>) {
  public query func getArticles(category : ?Text) : async [ArticleTypes.Article] {
    switch (category) {
      case (?cat) { ArticleLib.getByCategory(articles, cat) };
      case null { ArticleLib.getAll(articles) };
    }
  };

  public query func getArticle(id : Text) : async ?ArticleTypes.Article {
    ArticleLib.getById(articles, id)
  };
};
