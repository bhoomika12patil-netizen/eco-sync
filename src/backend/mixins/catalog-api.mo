import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/catalog";
import CatalogLib "../lib/catalog";

mixin (
  products : List.List<Types.ProductInternal>,
  interactions : List.List<Types.UserInteraction>,
  nextProductId : { var value : Nat },
) {
  // ── Queries ────────────────────────────────────────────────────────────────

  public query func getProducts() : async [Types.Product] {
    CatalogLib.listAll(products);
  };

  public query func getProductsByCategory(category : Types.Category) : async [Types.Product] {
    CatalogLib.listByCategory(products, category);
  };

  public query func getProductsByTab(tab : Types.Tab) : async [Types.Product] {
    CatalogLib.listByTab(products, tab);
  };

  public query func getProduct(id : Nat) : async ?Types.Product {
    CatalogLib.getById(products, id);
  };

  public query func getTopLikedProducts(limit : Nat) : async [Types.Product] {
    CatalogLib.topLiked(products, limit);
  };

  // ── Updates ────────────────────────────────────────────────────────────────

  public shared ({ caller }) func likeProduct(productId : Nat) : async { #ok : Nat; #err : Text } {
    ignore caller;
    CatalogLib.like(products, productId);
  };

  public shared ({ caller }) func unlikeProduct(productId : Nat) : async { #ok : Nat; #err : Text } {
    ignore caller;
    CatalogLib.unlike(products, productId);
  };

  public shared ({ caller }) func recordInteraction(productId : Nat, interactionType : Types.InteractionType) : async { #ok : (); #err : Text } {
    CatalogLib.recordInteraction(interactions, productId, caller, interactionType);
  };

  // ── Admin Updates ──────────────────────────────────────────────────────────

  public shared ({ caller }) func addProduct(
    name : Text,
    category : Types.Category,
    description : Text,
    imageUrl : Text,
    inStock : Bool,
  ) : async { #ok : Nat; #err : Text } {
    if (not caller.isController()) return #err("Unauthorized");
    let id = nextProductId.value;
    nextProductId.value += 1;
    CatalogLib.add(products, id, name, category, description, imageUrl, inStock);
  };

  public shared ({ caller }) func updateProduct(
    id : Nat,
    name : Text,
    category : Types.Category,
    description : Text,
    imageUrl : Text,
    inStock : Bool,
  ) : async { #ok : (); #err : Text } {
    if (not caller.isController()) return #err("Unauthorized");
    CatalogLib.update(products, id, name, category, description, imageUrl, inStock);
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async { #ok : (); #err : Text } {
    if (not caller.isController()) return #err("Unauthorized");
    CatalogLib.delete(products, id);
  };
};
