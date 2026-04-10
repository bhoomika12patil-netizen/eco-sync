import List "mo:core/List";
import Types "types/catalog";
import CatalogLib "lib/catalog";
import CatalogMixin "mixins/catalog-api";

actor {
  let products = List.empty<Types.ProductInternal>();
  let interactions = List.empty<Types.UserInteraction>();
  let nextProductId = { var value : Nat = 8 }; // seed uses ids 0..7

  // Seed products on init
  do {
    CatalogLib.seedProducts(products);
  };

  include CatalogMixin(products, interactions, nextProductId);
};
