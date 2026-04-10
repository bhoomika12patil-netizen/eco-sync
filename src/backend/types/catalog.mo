import CommonTypes "common";

module {
  public type ProductId = CommonTypes.ProductId;
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type Category = {
    #Smartwatch;
    #Headphone;
    #Earbud;
    #FitnessBand;
  };

  public type Tab = {
    #Products3D;
    #Pola;
  };

  public type InteractionType = {
    #View;
    #Like;
    #StoreClick;
  };

  public type Product = {
    id : ProductId;
    name : Text;
    category : Category;
    description : Text;
    imageUrl : Text;
    likeCount : Nat;
    inStock : Bool;
  };

  // Internal mutable product for state management
  public type ProductInternal = {
    id : ProductId;
    name : Text;
    category : Category;
    description : Text;
    imageUrl : Text;
    var likeCount : Nat;
    var inStock : Bool;
  };

  public type UserInteraction = {
    productId : ProductId;
    userId : UserId;
    interactionType : InteractionType;
    timestamp : Timestamp;
  };
};
