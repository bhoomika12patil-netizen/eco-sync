import Array "mo:core/Array";
import List "mo:core/List";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Types "../types/catalog";

module {
  public type Product = Types.Product;
  public type ProductInternal = Types.ProductInternal;
  public type Category = Types.Category;
  public type Tab = Types.Tab;
  public type InteractionType = Types.InteractionType;
  public type UserInteraction = Types.UserInteraction;
  public type ProductId = Types.ProductId;

  /// Convert mutable internal product to shared public type
  public func toPublic(p : ProductInternal) : Product {
    {
      id = p.id;
      name = p.name;
      category = p.category;
      description = p.description;
      imageUrl = p.imageUrl;
      likeCount = p.likeCount;
      inStock = p.inStock;
    };
  };

  /// Return all products
  public func listAll(products : List.List<ProductInternal>) : [Product] {
    products.map<ProductInternal, Product>(toPublic).toArray();
  };

  /// Return products filtered by category
  public func listByCategory(products : List.List<ProductInternal>, category : Category) : [Product] {
    products.filter(func(p) { p.category == category }).map<ProductInternal, Product>(toPublic).toArray();
  };

  /// Determine which tab a product belongs to
  func productTab(p : ProductInternal) : Tab {
    switch (p.name) {
      case "EcoWave Pro" #Products3D;
      case "SyncBass Pro" #Products3D;
      case "GreenPods X" #Products3D;
      case "BioSync Elite" #Products3D;
      case _ #Pola;
    };
  };

  /// Return products filtered by tab
  public func listByTab(products : List.List<ProductInternal>, tab : Tab) : [Product] {
    products.filter(func(p) { productTab(p) == tab }).map<ProductInternal, Product>(toPublic).toArray();
  };

  /// Get single product by id
  public func getById(products : List.List<ProductInternal>, id : ProductId) : ?Product {
    switch (products.find(func(p) { p.id == id })) {
      case (?p) ?toPublic(p);
      case null null;
    };
  };

  /// Increment like count, return new count
  public func like(products : List.List<ProductInternal>, id : ProductId) : { #ok : Nat; #err : Text } {
    switch (products.find(func(p) { p.id == id })) {
      case (?p) {
        p.likeCount += 1;
        #ok(p.likeCount);
      };
      case null #err("Product not found: " # debug_show id);
    };
  };

  /// Decrement like count safely (no negative), return new count
  public func unlike(products : List.List<ProductInternal>, id : ProductId) : { #ok : Nat; #err : Text } {
    switch (products.find(func(p) { p.id == id })) {
      case (?p) {
        if (p.likeCount > 0) { p.likeCount -= 1 };
        #ok(p.likeCount);
      };
      case null #err("Product not found: " # debug_show id);
    };
  };

  /// Return top N products sorted by like count descending
  public func topLiked(products : List.List<ProductInternal>, limit : Nat) : [Product] {
    let all = products.map<ProductInternal, Product>(toPublic).toArray();
    let sorted = all.sort(func(a : Product, b : Product) : Order.Order {
      if (a.likeCount > b.likeCount) #less
      else if (a.likeCount < b.likeCount) #greater
      else #equal
    });
    if (limit >= sorted.size()) sorted
    else sorted.sliceToArray(0, limit);
  };

  /// Add a new product, returns new id
  public func add(
    products : List.List<ProductInternal>,
    nextId : Nat,
    name : Text,
    category : Category,
    description : Text,
    imageUrl : Text,
    inStock : Bool,
  ) : { #ok : Nat; #err : Text } {
    let newProduct : ProductInternal = {
      id = nextId;
      name = name;
      category = category;
      description = description;
      imageUrl = imageUrl;
      var likeCount = 0;
      var inStock = inStock;
    };
    products.add(newProduct);
    #ok(nextId);
  };

  /// Update an existing product
  public func update(
    products : List.List<ProductInternal>,
    id : ProductId,
    name : Text,
    category : Category,
    description : Text,
    imageUrl : Text,
    inStock : Bool,
  ) : { #ok : (); #err : Text } {
    switch (products.find(func(p) { p.id == id })) {
      case (?_p) {
        products.mapInPlace(func(p2 : ProductInternal) : ProductInternal {
          if (p2.id == id) {
            {
              id = p2.id;
              name = name;
              category = category;
              description = description;
              imageUrl = imageUrl;
              var likeCount = p2.likeCount;
              var inStock = inStock;
            }
          } else p2
        });
        #ok(());
      };
      case null #err("Product not found: " # debug_show id);
    };
  };

  /// Delete a product by id
  public func delete(products : List.List<ProductInternal>, id : ProductId) : { #ok : (); #err : Text } {
    let sizeBefore = products.size();
    let retained = products.filter(func(p) { p.id != id });
    if (retained.size() == sizeBefore) {
      return #err("Product not found: " # debug_show id);
    };
    products.clear();
    products.append(retained);
    #ok(());
  };

  /// Record a user interaction (timestamp taken from Time.now())
  public func recordInteraction(
    interactions : List.List<UserInteraction>,
    productId : ProductId,
    userId : Types.UserId,
    interactionType : InteractionType,
  ) : { #ok : (); #err : Text } {
    let entry : UserInteraction = {
      productId = productId;
      userId = userId;
      interactionType = interactionType;
      timestamp = Time.now();
    };
    interactions.add(entry);
    #ok(());
  };

  /// Seed initial sample products into the products list
  public func seedProducts(products : List.List<ProductInternal>) {
    let seeds : [(Text, Category, Text, Text, Nat)] = [
      (
        "EcoWave Pro",
        #Smartwatch,
        "Premium smartwatch with advanced health tracking and eco-friendly materials.",
        "/assets/products/ecowave-pro.png",
        87,
      ),
      (
        "EcoWave Lite",
        #Smartwatch,
        "Lightweight smartwatch with essential wellness features and sustainable design.",
        "/assets/products/ecowave-lite.png",
        52,
      ),
      (
        "SyncBass Pro",
        #Headphone,
        "Studio-grade noise-cancelling headphones with eco-conscious recyclable build.",
        "/assets/products/syncbass-pro.png",
        74,
      ),
      (
        "SyncBass Air",
        #Headphone,
        "Open-air wireless headphones with natural sound and bamboo-accented design.",
        "/assets/products/syncbass-air.png",
        43,
      ),
      (
        "GreenPods X",
        #Earbud,
        "High-fidelity earbuds with adaptive ANC and plant-based casing.",
        "/assets/products/greenpods-x.png",
        96,
      ),
      (
        "GreenPods Mini",
        #Earbud,
        "Compact earbuds with long battery life and biodegradable packaging.",
        "/assets/products/greenpods-mini.png",
        38,
      ),
      (
        "BioSync Elite",
        #FitnessBand,
        "Elite fitness band with biometric monitoring and solar-assisted charging.",
        "/assets/products/biosync-elite.png",
        61,
      ),
      (
        "BioSync Go",
        #FitnessBand,
        "Everyday fitness band with step tracking and a recycled-strap option.",
        "/assets/products/biosync-go.png",
        29,
      ),
    ];

    var id : Nat = 0;
    for ((name, category, description, imageUrl, likeCount) in seeds.values()) {
      let p : ProductInternal = {
        id = id;
        name = name;
        category = category;
        description = description;
        imageUrl = imageUrl;
        var likeCount = likeCount;
        var inStock = true;
      };
      products.add(p);
      id += 1;
    };
  };
};
