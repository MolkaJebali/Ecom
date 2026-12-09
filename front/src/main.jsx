import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./premium.css";

const demoProducts = [
  { id: 1, name: "ASUS ROG Strix G16", categoryName: "Ordinateurs", description: "PC gaming 16 pouces, Intel Core i7 et GeForce RTX 4060 pour une expérience sans compromis.", newPrice: 1499, oldPrice: 1699, rating: 4.9, photos: [{ imageName: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=85" }] },
  { id: 2, name: "Lenovo Legion Pro", categoryName: "Ordinateurs", description: "Puissance de jeu et écran immersif dans une machine conçue pour la performance.", newPrice: 1399, oldPrice: 1599, rating: 4.8, photos: [{ imageName: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=85" }] },
  { id: 3, name: "HP Victus 15.6 i5 Gaming", categoryName: "Ordinateurs", description: "Un PC polyvalent pour jouer, créer et travailler au quotidien.", newPrice: 799, oldPrice: 899, rating: 4.7, photos: [{ imageName: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85" }] },
  { id: 4, name: "ASUS TUF Dash 15", categoryName: "Ordinateurs", description: "Format fin, écran 144 Hz et performances pensées pour vous suivre partout.", newPrice: 999, oldPrice: 1199, rating: 4.8, photos: [{ imageName: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85" }] },
  { id: 5, name: "ASUS ROG Zephyrus", categoryName: "Ordinateurs", description: "Un ultraportable gaming premium avec écran QHD haute fréquence.", newPrice: 1799, oldPrice: 1999, rating: 4.9, photos: [{ imageName: "https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=900&q=85" }] },
  { id: 6, name: "Apple iPhone 15 Pro", categoryName: "Téléphones", description: "Finition titane, puce A17 Pro et système photo avancé.", newPrice: 999, oldPrice: 1099, rating: 4.9, photos: [{ imageName: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85" }] },
  { id: 7, name: "Apple iPhone 13", categoryName: "Téléphones", description: "Écran Super Retina XDR, puce A15 Bionic et autonomie toute la journée.", newPrice: 599, oldPrice: 699, rating: 4.7, photos: [{ imageName: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85" }] },
  { id: 8, name: "FOSSiBOT F106 Pro", categoryName: "Téléphones", description: "Smartphone robuste certifié IP68, équipé d’une batterie longue durée.", newPrice: 199, oldPrice: 249, rating: 4.6, photos: [{ imageName: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=900&q=85" }] },
  { id: 9, name: "Montre Casio Homme", categoryName: "Montres", description: "Un cadran lisible et un bracelet en acier inoxydable au style intemporel.", newPrice: 49, oldPrice: 69, rating: 4.7, photos: [{ imageName: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85" }] }
];

const icons = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
  bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  heart: <path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.2 4.2 0 0 1 11 6.4l1 1 1-1a4.2 4.2 0 0 1 7.8 2.3Z" />,
  arrow: <><path d="M4 12h16" /><path d="m13 5 7 7-7 7" /></>,
  close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  check: <><path d="m5 12 4 4L19 6" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  minus: <path d="M5 12h14" />
};

function Icon({ name, size = 20, className = "" }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

function readSaved(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function photoUrl(product) {
  const image = product.photos?.[0]?.imageName;
  if (!image) return "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85";
  if (/^https?:\/\//.test(image)) return image;
  return `/Images/${encodeURI(image)}`;
}

function formatPrice(value) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(value);
}

function App() {
  const [products, setProducts] = useState(demoProducts);
  const [categories, setCategories] = useState(["Tout", "Ordinateurs", "Téléphones", "Montres"]);
  const [category, setCategory] = useState("Tout");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [priceFilter, setPriceFilter] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState(() => readSaved("nova-favorites", []));
  const [cart, setCart] = useState(() => readSaved("nova-cart", []));
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState("login");
  const [authMode, setAuthMode] = useState("login");
  const [checkoutError, setCheckoutError] = useState("");
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [deliveryMethods, setDeliveryMethods] = useState([]);
  const [deliveryMethodId, setDeliveryMethodId] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [account, setAccount] = useState({ email: "", password: "", name: "" });
  const [address, setAddress] = useState({ firstName: "", lastName: "", street: "", city: "", state: "", zipCode: "" });
  const [page, setPage] = useState(1);
  const [catalogueStatus, setCatalogueStatus] = useState("loading");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadCatalogue() {
      try {
        const [firstResponse, categoryResponse] = await Promise.all([
          fetch("/api/Products/get-all?pageSize=6&pageNumber=1", { signal: controller.signal }),
          fetch("/api/Categories/get-all", { signal: controller.signal })
        ]);
        if (!firstResponse.ok) throw new Error(`Catalogue indisponible (${firstResponse.status})`);
        const firstPage = await firstResponse.json();
        const firstItems = firstPage.data ?? firstPage.Data ?? [];
        const totalCount = firstPage.totalCount ?? firstPage.TotalCount ?? firstItems.length;
        const pageCount = Math.ceil(totalCount / 6);
        const remainingPages = await Promise.all(
          Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) =>
            fetch(`/api/Products/get-all?pageSize=6&pageNumber=${index + 2}`, { signal: controller.signal })
              .then(response => {
                if (!response.ok) throw new Error(`Page catalogue indisponible (${response.status})`);
                return response.json();
              })
          )
        );
        const allProducts = [
          ...firstItems,
          ...remainingPages.flatMap(result => result.data ?? result.Data ?? [])
        ];
        if (allProducts.length) {
          setProducts(allProducts);
          setCatalogueStatus("live");
        } else {
          setCatalogueStatus("demo");
        }
        if (categoryResponse.ok) {
          const categoryData = await categoryResponse.json();
          if (Array.isArray(categoryData) && categoryData.length) {
            setCategories(["Tout", ...categoryData.map(item => item.name ?? item.Name)]);
          }
        }
      } catch (error) {
        if (error.name === "AbortError") return;
        console.warn("Le catalogue de démonstration est affiché :", error);
        setCatalogueStatus("demo");
      }
    }
    loadCatalogue();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    localStorage.setItem("nova-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("nova-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setCartOpen(false);
        setSelectedProduct(null);
        setCheckoutOpen(false);
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const filtered = useMemo(() => {
    const result = products.filter(product => {
      const matchesCategory = category === "Tout" || product.categoryName === category;
      const haystack = `${product.name} ${product.description} ${product.categoryName}`.toLowerCase();
      const matchesSearch = haystack.includes(search.trim().toLowerCase());
      const matchesFavorite = !favoritesOnly || favorites.includes(product.id);
      const price = Number(product.newPrice);
      const matchesPrice = priceFilter === "all" ||
        (priceFilter === "under100" && price < 100) ||
        (priceFilter === "100to500" && price >= 100 && price <= 500) ||
        (priceFilter === "over500" && price > 500) ||
        (priceFilter === "sale" && Number(product.oldPrice) > price);
      return matchesCategory && matchesSearch && matchesFavorite && matchesPrice;
    });
    if (sort === "price-low") result.sort((a, b) => a.newPrice - b.newPrice);
    if (sort === "price-high") result.sort((a, b) => b.newPrice - a.newPrice);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sort === "discount") result.sort((a, b) =>
      (1 - b.newPrice / b.oldPrice) - (1 - a.newPrice / a.oldPrice)
    );
    return result;
  }, [products, category, search, favoritesOnly, favorites, priceFilter, sort]);

  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleProducts = filtered.slice((page - 1) * pageSize, page * pageSize);

  function addToCart(product) {
    setCart(items => {
      const found = items.find(item => item.id === product.id);
      return found
        ? items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }];
    });
    setToast(`${product.name} ajouté au panier`);
  }

  function toggleFavorite(product) {
    setFavorites(items => items.includes(product.id)
      ? items.filter(id => id !== product.id)
      : [...items, product.id]);
  }

  function changeQuantity(id, delta) {
    setCart(items => items.map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter(item => item.quantity > 0));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.newPrice * item.quantity, 0);
  const freeShippingProgress = Math.min(100, (subtotal / 100) * 100);
  const selectCategory = item => {
    setCategory(item);
    setPage(1);
    setMenuOpen(false);
  };
  const updateSearch = value => {
    setSearch(value);
    setPage(1);
  };
  const startCheckout = async () => {
    setCartOpen(false);
    setCheckoutOpen(true);
    setCheckoutError("");
    setCheckoutStep("login");
    try {
      const response = await fetch("/api/Account/IsUserAuth", { credentials: "include" });
      if (response.ok) await loadDeliveryMethods();
      else if (response.status >= 500) setCheckoutError("L’API de la boutique ne répond pas. Vérifiez qu’elle est démarrée avant de vous connecter.");
    } catch (error) {
      setCheckoutError("Impossible de joindre la boutique. Vérifiez que l’API est lancée.");
    }
  };
  const loadDeliveryMethods = async () => {
    const response = await fetch("/api/Orders/get-delivery", { credentials: "include" });
    if (!response.ok) throw new Error("Les modes de livraison ne sont pas disponibles.");
    const methods = await response.json();
    setDeliveryMethods(methods);
    setDeliveryMethodId(methods[0]?.id ?? "");
    setCheckoutStep("shipping");
  };
  const submitAccount = async event => {
    event.preventDefault();
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      if (authMode === "register") {
        const [firstName, ...lastName] = account.name.trim().split(/\s+/);
        const registerResponse = await fetch("/api/Account/Register", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: account.email,
            password: account.password,
            userName: account.email,
            displayName: account.name
          })
        });
        if (!registerResponse.ok) {
          const result = await registerResponse.json().catch(() => null);
          throw new Error(result?.message || result?.Message || "La création du compte a échoué.");
        }
        setAddress(current => ({ ...current, firstName, lastName: lastName.join(" ") }));
      }
      const loginResponse = await fetch("/api/Account/Login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: account.email, password: account.password })
      });
      if (!loginResponse.ok) {
        const result = await loginResponse.json().catch(() => null);
        throw new Error(result?.message || result?.Message || "E-mail ou mot de passe invalide.");
      }
      await loadDeliveryMethods();
      setToast(authMode === "register" ? "Votre compte NOVA est prêt." : "Connexion réussie.");
    } catch (error) {
      setCheckoutError(error.message || "Une erreur est survenue pendant la connexion.");
    } finally {
      setCheckoutBusy(false);
    }
  };
  const submitOrder = async event => {
    event.preventDefault();
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      let basketId = localStorage.getItem("nova-basket-id");
      if (!basketId) {
        basketId = `nova-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
        localStorage.setItem("nova-basket-id", basketId);
      }
      const basketResponse = await fetch("/api/Baskets/update-basket", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: basketId,
          basketItems: cart.map(item => ({
            id: item.id,
            name: item.name,
            description: item.description,
            image: item.photos?.[0]?.imageName ?? "",
            qunatity: item.quantity,
            price: item.newPrice,
            category: item.categoryName
          }))
        })
      });
      if (!basketResponse.ok) throw new Error("Impossible de préparer votre panier pour la commande.");
      const orderResponse = await fetch("/api/Orders/create-order", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          basketId,
          deliveryMethodId: Number(deliveryMethodId),
          shipAddress: {
            firstName: address.firstName,
            lastName: address.lastName,
            street: address.street,
            city: address.city,
            state: address.state,
            zipCode: address.zipCode
          }
        })
      });
      if (!orderResponse.ok) {
        const result = await orderResponse.json().catch(() => null);
        throw new Error(result?.message || result?.Message || "La commande n’a pas pu être enregistrée.");
      }
      const order = await orderResponse.json();
      setOrderNumber(order.id ?? order.Id ?? "");
      setCart([]);
      setCheckoutStep("success");
      localStorage.removeItem("nova-basket-id");
    } catch (error) {
      setCheckoutError(error.message || "Une erreur est survenue lors de la commande.");
    } finally {
      setCheckoutBusy(false);
    }
  };
  const resetFilters = () => {
    setCategory("Tout");
    setSearch("");
    setPriceFilter("all");
    setFavoritesOnly(false);
    setPage(1);
  };

  return (
    <>
      <div className="announcement">
        <span>La sélection NOVA, pensée pour durer</span>
        <span>Livraison offerte dès 100 € <span className="announcement-arrow">↗</span></span>
      </div>
      <header className="header">
        <button className="icon-button menu-button" aria-label="Ouvrir le menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" /></button>
        <button className="brand" onClick={resetFilters} aria-label="NOVA, accueil">NOVA<span className="brand-dot">.</span></button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {categories.slice(0, 5).map(item =>
            <button key={item} className={category === item ? "nav-active" : ""} onClick={() => selectCategory(item)}>{item}</button>
          )}
        </nav>
        <div className="header-actions">
          <label className="search-box">
            <Icon name="search" size={18} />
            <input value={search} onChange={e => updateSearch(e.target.value)} placeholder="Un objet, une envie…" aria-label="Rechercher un produit" />
          </label>
          <button className={`icon-button wishlist-button ${favoritesOnly ? "selected" : ""}`} aria-label={favoritesOnly ? "Masquer les favoris" : "Afficher les favoris"} title="Favoris" onClick={() => { setFavoritesOnly(value => !value); setPage(1); }}>
            <Icon name="heart" /><span className="wishlist-count">{favorites.length}</span>
          </button>
          <button className="cart-button" aria-label="Panier" onClick={() => setCartOpen(true)}>
            <Icon name="bag" /><span>{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Sélection NOVA · Tech & mobilité</p>
            <h1>La technologie.<br /><em>Bien choisie.</em></h1>
            <p className="hero-text">Des ordinateurs et smartphones sélectionnés pour leur performance, leur fiabilité et leur capacité à vous accompagner longtemps.</p>
            <button className="primary-button" onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}>
              Découvrir nos produits <Icon name="arrow" size={17} />
            </button>
            <div className="hero-note"><span className="hero-note-mark">✳</span> La technologie utile, sans compromis.</div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=90" alt="Espace de travail moderne avec ordinateur portable" />
            <div className="image-index">01 <span>/</span> 04</div>
            <div className="hero-card">
              <span>Le regard NOVA</span>
              <strong>La performance, bien pensée.</strong>
              <span className="hero-card-arrow">↗</span>
            </div>
          </div>
        </section>

        <section className="service-strip" aria-label="Nos engagements">
          <div><span className="service-number">01</span><strong>Choix exigeant</strong><span>Des références sélectionnées avec soin</span></div>
          <div><span className="service-number">02</span><strong>Livraison soignée</strong><span>Offerte dès 100 € d’achat</span></div>
          <div><span className="service-number">03</span><strong>À vos côtés</strong><span>Un service client qui vous accompagne</span></div>
        </section>

        <section className="category-strip" aria-label="Catégories">
          {categories.map((item, index) => (
            <button key={item} className={category === item ? "category active" : "category"} onClick={() => selectCategory(item)}>
              <span>{String(index + 1).padStart(2, "0")}</span>{item}
            </button>
          ))}
        </section>

        <section className="shop" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> La technologie qui vous ressemble</p>
              <h2>{favoritesOnly ? "Vos pièces favorites" : category === "Tout" ? "La sélection du moment" : category}</h2>
            </div>
            <p className="result-count">{filtered.length} pièce{filtered.length === 1 ? "" : "s"} <span>dans la sélection</span></p>
          </div>

          <div className="shop-toolbar">
            <div className="filter-group" aria-label="Filtrer par prix">
              <button className={priceFilter === "all" ? "filter-chip active" : "filter-chip"} onClick={() => { setPriceFilter("all"); setPage(1); }}>Tout voir</button>
              <button className={priceFilter === "sale" ? "filter-chip active" : "filter-chip"} onClick={() => { setPriceFilter("sale"); setPage(1); }}>En réduction</button>
              <button className={priceFilter === "under100" ? "filter-chip active" : "filter-chip"} onClick={() => { setPriceFilter("under100"); setPage(1); }}>Moins de 100 €</button>
              <button className={priceFilter === "100to500" ? "filter-chip active" : "filter-chip"} onClick={() => { setPriceFilter("100to500"); setPage(1); }}>100 – 500 €</button>
            </div>
            <label className="sort-control">Trier par
              <select value={sort} onChange={event => { setSort(event.target.value); setPage(1); }}>
                <option value="featured">Notre sélection</option>
                <option value="price-low">Prix croissant</option>
                <option value="price-high">Prix décroissant</option>
                <option value="rating">Meilleures notes</option>
                <option value="discount">Meilleures offres</option>
              </select>
            </label>
          </div>

          {catalogueStatus === "demo" && <div className="catalogue-notice">Mode découverte — le catalogue connecté sera disponible lorsque l’API sera lancée.</div>}

          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product, index) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <button className="product-detail-trigger" onClick={() => setSelectedProduct(product)} aria-label={`Voir ${product.name}`}>
                      <img src={photoUrl(product)} alt={product.name} loading={index > 3 ? "lazy" : "eager"} />
                    </button>
                    {Number(product.oldPrice) > Number(product.newPrice) && <span className="sale">−{Math.round((1 - product.newPrice / product.oldPrice) * 100)}%</span>}
                    <button className={`heart ${favorites.includes(product.id) ? "is-favorite" : ""}`} aria-label={favorites.includes(product.id) ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`} onClick={() => toggleFavorite(product)}><Icon name="heart" size={18} /></button>
                    <button className="quick-add" onClick={() => addToCart(product)}><Icon name="plus" size={16} /> Ajouter au panier</button>
                  </div>
                  <div className="product-info">
                    <button className="product-title" onClick={() => setSelectedProduct(product)}>
                      <p className="product-category">{product.categoryName}</p>
                      <h3>{product.name}</h3>
                    </button>
                    <div className="product-price">
                      <strong>{formatPrice(product.newPrice)}</strong>
                      {Number(product.oldPrice) > Number(product.newPrice) && <del>{formatPrice(product.oldPrice)}</del>}
                    </div>
                  </div>
                  <div className="product-rating"><Icon name="star" size={13} /><span>{Number(product.rating || 0).toFixed(1)}</span><span className="rating-caption">Sélection NOVA</span></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state-mark">⌕</span>
              <h3>Aucune pièce trouvée</h3>
              <p>Essayez un autre mot-clé ou réinitialisez vos filtres.</p>
              <button onClick={resetFilters}>Effacer les filtres</button>
            </div>
          )}
          {pageCount > 1 && <div className="pagination">
            <span>{String((page - 1) * pageSize + 1).padStart(2, "0")}—{String(Math.min(page * pageSize, filtered.length)).padStart(2, "0")} <span>/ {String(filtered.length).padStart(2, "0")}</span></span>
            <div>
              <button disabled={page === 1} onClick={() => { setPage(page - 1); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>←</button>
              <button disabled={page === pageCount} onClick={() => { setPage(page + 1); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>→</button>
            </div>
          </div>}
        </section>

        <section className="editorial">
          <div className="editorial-image">
            <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=85" alt="Équipe travaillant sur des ordinateurs dans un espace moderne" loading="lazy" />
            <span>La technologie, en mieux.</span>
          </div>
          <div className="editorial-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Notre philosophie</p>
            <h2>La bonne tech.<br /><em>Au bon prix.</em></h2>
            <p>Nous croyons aux produits qui ont une vraie utilité. Des performances lisibles, des choix transparents et un accompagnement fiable, avant comme après l’achat.</p>
            <button className="text-link" onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}>Voir notre sélection <Icon name="arrow" size={16} /></button>
            <span className="editorial-number">M. / 001</span>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div><button className="brand" onClick={resetFilters}>NOVA<span className="brand-dot">.</span></button><p>La technologie choisie avec intention.</p></div>
          <div className="footer-links"><span>Explorer</span><button onClick={() => selectCategory("Tout")}>La boutique</button><button onClick={() => { setFavoritesOnly(true); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>Vos favoris</button></div>
          <div className="footer-links"><span>NOVA</span><a href="mailto:bonjour@nova.fr">Nous contacter</a><span>Livraison & retours</span></div>
          <div className="footer-newsletter"><span>Une note de temps en temps.</span><form onSubmit={event => { event.preventDefault(); setToast("La newsletter NOVA sera bientôt disponible."); event.currentTarget.reset(); }}><input type="email" placeholder="Votre adresse e-mail" aria-label="Votre adresse e-mail" required /><button aria-label="S’inscrire"><Icon name="arrow" size={17} /></button></form></div>
        </div>
        <div className="footer-bottom"><span>© 2026 NOVA — Tous droits réservés</span><span>Une sélection faite avec intention.</span><span>FR · EUR €</span></div>
      </footer>

      {cartOpen && (
        <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCartOpen(false)}>
          <aside className="cart-panel">
            <div className="cart-header">
              <div><p className="eyebrow">Votre sélection</p><h2>Le panier <span>({cartCount})</span></h2></div>
              <button className="icon-button" aria-label="Fermer le panier" onClick={() => setCartOpen(false)}><Icon name="close" /></button>
            </div>
            {cart.length > 0 && <div className="shipping-progress"><p>{subtotal >= 100 ? "La livraison est offerte." : `Encore ${formatPrice(100 - subtotal)} pour la livraison offerte.`}</p><div><span style={{ width: `${freeShippingProgress}%` }} /></div></div>}
            <div className="cart-items">
              {cart.length ? cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={photoUrl(item)} alt="" />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.newPrice)}</p>
                    <div className="quantity">
                      <button aria-label={`Retirer une unité de ${item.name}`} onClick={() => changeQuantity(item.id, -1)}><Icon name="minus" size={13} /></button>
                      <span>{item.quantity}</span>
                      <button aria-label={`Ajouter une unité de ${item.name}`} onClick={() => changeQuantity(item.id, 1)}><Icon name="plus" size={13} /></button>
                    </div>
                  </div>
                  <strong>{formatPrice(item.newPrice * item.quantity)}</strong>
                  <button className="remove-item" aria-label={`Supprimer ${item.name}`} onClick={() => changeQuantity(item.id, -item.quantity)}>Retirer</button>
                </div>
              )) : (
                <div className="empty-cart">
                  <span><Icon name="bag" size={34} /></span>
                  <h3>Votre panier est vide</h3>
                  <p>Les belles trouvailles sont par ici.</p>
                  <button onClick={() => { setCartOpen(false); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>Explorer la boutique <Icon name="arrow" size={15} /></button>
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div><span>Sous-total</span><strong>{formatPrice(subtotal)}</strong></div>
                <p className="cart-tax-note">Taxes incluses. Frais de livraison calculés à l’étape suivante.</p>
                <button className="checkout" onClick={startCheckout}>Continuer vers la commande <Icon name="arrow" size={16} /></button>
                <p>Votre sélection est sauvegardée dans ce navigateur.</p>
              </div>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div className="detail-overlay checkout-overlay" onMouseDown={event => event.target === event.currentTarget && setCheckoutOpen(false)}>
          <section className="checkout-modal" role="dialog" aria-modal="true" aria-label="Finaliser la commande">
            <div className="checkout-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> NOVA · Commande</p>
                <h2>{checkoutStep === "success" ? "Merci pour votre confiance." : checkoutStep === "shipping" ? "Où vous livrer ?" : "Ravi de vous retrouver."}</h2>
              </div>
              <button className="detail-close" aria-label="Fermer" onClick={() => setCheckoutOpen(false)}><Icon name="close" /></button>
            </div>
            {checkoutStep !== "success" && <div className="checkout-steps"><span className="step-active">01 <b>Compte</b></span><i /><span className={checkoutStep === "shipping" ? "step-active" : ""}>02 <b>Livraison</b></span><i /><span>03 <b>Confirmation</b></span></div>}

            {checkoutStep === "login" && (
              <form className="checkout-form" onSubmit={submitAccount}>
                {authMode === "register" && <label>Nom et prénom<input value={account.name} onChange={event => setAccount({ ...account, name: event.target.value })} autoComplete="name" required /></label>}
                <label>Adresse e-mail<input type="email" value={account.email} onChange={event => setAccount({ ...account, email: event.target.value })} autoComplete="email" required /></label>
                <label>Mot de passe<input type="password" value={account.password} onChange={event => setAccount({ ...account, password: event.target.value })} autoComplete={authMode === "register" ? "new-password" : "current-password"} minLength={8} required /></label>
                {authMode === "register" && <p className="password-hint">8 caractères minimum, avec majuscule, minuscule, chiffre et symbole.</p>}
                {checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}
                <button className="detail-add" disabled={checkoutBusy}>{checkoutBusy ? "Veuillez patienter…" : authMode === "register" ? "Créer mon compte" : "Se connecter"} <Icon name="arrow" size={16} /></button>
                <button type="button" className="auth-switch" onClick={() => { setAuthMode(authMode === "login" ? "register" : "login"); setCheckoutError(""); }}>
                  {authMode === "login" ? "Nouveau chez NOVA ? Créer un compte" : "Déjà client ? Se connecter"}
                </button>
              </form>
            )}

            {checkoutStep === "shipping" && (
              <form className="checkout-form" onSubmit={submitOrder}>
                <div className="checkout-fields">
                  <label>Prénom<input value={address.firstName} onChange={event => setAddress({ ...address, firstName: event.target.value })} autoComplete="given-name" required /></label>
                  <label>Nom<input value={address.lastName} onChange={event => setAddress({ ...address, lastName: event.target.value })} autoComplete="family-name" required /></label>
                </div>
                <label>Adresse<input value={address.street} onChange={event => setAddress({ ...address, street: event.target.value })} autoComplete="street-address" required /></label>
                <div className="checkout-fields">
                  <label>Ville<input value={address.city} onChange={event => setAddress({ ...address, city: event.target.value })} autoComplete="address-level2" required /></label>
                  <label>Code postal<input value={address.zipCode} onChange={event => setAddress({ ...address, zipCode: event.target.value })} autoComplete="postal-code" required /></label>
                </div>
                <label>Pays / région<input value={address.state} onChange={event => setAddress({ ...address, state: event.target.value })} autoComplete="address-level1" required /></label>
                <fieldset className="delivery-options">
                  <legend>Mode de livraison</legend>
                  {deliveryMethods.map(method => (
                    <label className={String(deliveryMethodId) === String(method.id) ? "delivery-option selected" : "delivery-option"} key={method.id}>
                      <input type="radio" name="delivery" value={method.id} checked={String(deliveryMethodId) === String(method.id)} onChange={() => setDeliveryMethodId(method.id)} required />
                      <span><strong>{method.name}</strong><small>{method.deliveryTime} · {method.description}</small></span>
                      <b>{Number(method.price) === 0 ? "Offerte" : formatPrice(method.price)}</b>
                    </label>
                  ))}
                </fieldset>
                <div className="checkout-total"><span>Total de la commande</span><strong>{formatPrice(subtotal + Number(deliveryMethods.find(method => String(method.id) === String(deliveryMethodId))?.price ?? 0))}</strong></div>
                <p className="payment-note">Le paiement en ligne n’est pas activé ; la commande sera enregistrée en attente de traitement.</p>
                {checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}
                <button className="detail-add" disabled={checkoutBusy || deliveryMethods.length === 0}>{checkoutBusy ? "Enregistrement…" : "Passer la commande"} <Icon name="arrow" size={16} /></button>
              </form>
            )}

            {checkoutStep === "success" && (
              <div className="checkout-success">
                <span className="success-mark"><Icon name="check" size={28} /></span>
                <p>Votre commande est enregistrée, en attente de traitement.</p>
                {orderNumber && <strong>Commande n° {orderNumber}</strong>}
                <p className="success-note">Un récapitulatif sera envoyé à {account.email}.</p>
                <button className="detail-add" onClick={() => setCheckoutOpen(false)}>Retour à la boutique <Icon name="arrow" size={16} /></button>
              </div>
            )}
          </section>
        </div>
      )}

      {selectedProduct && (
        <div className="detail-overlay" onMouseDown={event => event.target === event.currentTarget && setSelectedProduct(null)}>
          <section className="detail-modal" role="dialog" aria-modal="true" aria-label={`Détails de ${selectedProduct.name}`}>
            <button className="detail-close" aria-label="Fermer" onClick={() => setSelectedProduct(null)}><Icon name="close" /></button>
            <div className="detail-photo"><img src={photoUrl(selectedProduct)} alt={selectedProduct.name} /></div>
            <div className="detail-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> {selectedProduct.categoryName}</p>
              <h2>{selectedProduct.name}</h2>
              <div className="detail-rating"><Icon name="star" size={15} /> {Number(selectedProduct.rating || 0).toFixed(1)} <span>· Sélection NOVA</span></div>
              <p className="detail-description">{selectedProduct.description}</p>
              <div className="detail-price"><strong>{formatPrice(selectedProduct.newPrice)}</strong>{Number(selectedProduct.oldPrice) > Number(selectedProduct.newPrice) && <del>{formatPrice(selectedProduct.oldPrice)}</del>}</div>
              <div className="detail-divider" />
              <p className="detail-assurance"><Icon name="check" size={16} /> Expédition soignée, livraison offerte dès 100 €</p>
              <button className="detail-add" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); setCartOpen(true); }}>Ajouter au panier <Icon name="arrow" size={17} /></button>
              <button className="detail-favorite" onClick={() => toggleFavorite(selectedProduct)}><Icon name="heart" size={17} /> {favorites.includes(selectedProduct.id) ? "Retirer des favoris" : "Ajouter aux favoris"}</button>
            </div>
          </section>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

if (import.meta.hot) {
  import.meta.hot.dispose(() => root.unmount());
}
