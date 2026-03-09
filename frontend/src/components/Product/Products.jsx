import { useState, useEffect } from "react";
import { Carousel, Dropdown, Space, Spin, Button } from "antd";
import { DownOutlined, CloseOutlined } from "@ant-design/icons";
import "../../css/Product/Product.css";

// URL backend
const API_BASE_URL = "http://localhost:8000";

export default function Products({ searchTerm, onClearSearch }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Chargement des catégories (une seule fois)
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/products/categories`);
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
        const data = await res.json();
        console.log("Catégories chargées :", data);
        setCategories(data || []);
      } catch (err) {
        console.error("Erreur chargement catégories :", err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Chargement / rechargement des produits
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        let url = `${API_BASE_URL}/api/products`;
        const params = new URLSearchParams();

        if (selectedCategory) {
          params.append("categorie", selectedCategory);
        }

        if (searchTerm) {
          params.append("search", searchTerm);
        }

        if (params.toString()) {
          url += `?${params.toString()}`;
        }

        const res = await fetch(url, {
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          throw new Error(`Erreur chargement produits (${res.status})`);
        }

        const data = await res.json();
        setProducts(data || []);
      } catch (err) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchTerm]);

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);

  const formatPrice = (price) =>
    price ? `${Number(price).toLocaleString("fr-FR")} Ar` : "—";

  // Menu catégories
  const menuItems = [
    { key: "all", label: "Toutes les catégories" },
    { type: "divider" },
    ...categories.map((cat) => ({
      key: cat,
      label: cat.charAt(0).toUpperCase() + cat.slice(1),
    })),
    ...(categories.length === 0 && !loadingCategories
      ? [{ key: "empty", label: "Aucune catégorie trouvée", disabled: true }]
      : []),
  ];

  const handleMenuClick = ({ key }) => {
    if (key === "all") {
      setSelectedCategory(null);
    } else if (key !== "empty") {
      setSelectedCategory(key);
    }
  };

  const buttonText = selectedCategory
    ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)
    : "Trier par catégorie";

  // Préparation du carousel
  const chunkSize = 8;
  const productChunks = [];
  for (let i = 0; i < products.length; i += chunkSize) {
    productChunks.push(products.slice(i, i + chunkSize));
  }
  if (productChunks.length === 0) productChunks.push([]);

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-5" style={{ color: "#2b7ed7" }}>
            Nos Produits
          </h2>
          <div className="underline mx-auto mt-3"></div>
        </div>

        {/* Barre de filtres */}
        <div className="text-center mb-5 d-flex justify-content-center gap-3 flex-wrap">
          <Dropdown
            menu={{ items: menuItems, onClick: handleMenuClick }}
            trigger={["click"]}
            disabled={loadingCategories}
          >
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ fontSize: "16px", color: "#1890ff" }}
            >
              <Space>
                {loadingCategories ? "Chargement..." : buttonText}
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>

          {/* Affichage et effacement de la recherche active */}
          {searchTerm && (
            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-info text-dark">
                Recherche : "{searchTerm}"
              </span>
              <Button
                size="small"
                icon={<CloseOutlined />}
                onClick={() => {
                  if (onClearSearch) onClearSearch();
                  setSelectedCategory(null); 
                }}
              >
                Effacer
              </Button>
            </div>
          )}
        </div>

        {error && <p className="text-center text-danger mb-4">{error}</p>}

        {loading ? (
          <div className="text-center my-5">
            <Spin size="large" description="Chargement des produits..." />
          </div>
        ) : (
          <>
            <Carousel
              arrows={productChunks.length > 1}
              dots={productChunks.length > 1}
              autoplay={false}
              infinite={false}
              slidesToShow={1}
              slidesToScroll={1}
            >
              {productChunks.map((chunk, idx) => (
                <div key={idx}>
                  <div className="row g-4 justify-content-center">
                    {chunk.map((product) => (
                      <div key={product.id} className="col-lg-3 col-md-6">
                        <div
                          className="product-card"
                          onClick={() => openModal(product)}
                          style={{ cursor: "pointer" }}
                        >
                          <div className="product-image-wrapper">
                            {product.image ? (
                              <img
                                src={`${API_BASE_URL}${product.image}`}
                                alt={product.nom}
                                onError={(e) =>
                                  (e.target.src =
                                    "https://via.placeholder.com/300?text=Image+introuvable")
                                }
                              />
                            ) : (
                              <div style={{ color: "#aaa" }}>Pas d'image</div>
                            )}
                          </div>
                          <div className="product-info">
                            <h6 className="product-code">
                              {product.reference || "REF-INCONNUE"}
                            </h6>
                            <h5 className="product-title">{product.nom}</h5>
                            <p className="product-price">{formatPrice(product.prix)}</p>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Cases vides pour aligner la grille */}
                    {chunk.length < chunkSize &&
                      Array.from({ length: chunkSize - chunk.length }).map((_, i) => (
                        <div key={`empty-${idx}-${i}`} className="col-lg-3 col-md-6">
                          <div className="product-card" style={{ visibility: "hidden" }} />
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </Carousel>

            {products.length === 0 && (
              <div className="text-center mt-5">
                <p className="text-muted fs-5">
                  {searchTerm
                    ? `Aucun produit trouvé pour "${searchTerm}"`
                    : selectedCategory
                    ? `Aucun produit dans la catégorie "${buttonText}"`
                    : "Aucun produit disponible pour le moment"}
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal détail produit */}
{selectedProduct && (
  <div
    className="modal-overlay"
    style={{
      position: "fixed",
      marginTop:40,
      inset: 0,
      background: "rgba(0, 0, 0, 0.65)",
      backdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 2000,
      animation: "fadeIn 0.3s ease-out",
    }}
    onClick={closeModal} 
  >
    <div
      className="modal-content"
      style={{
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(16px)",
        borderRadius: 20,
        maxWidth: 520,
        width: "90%",
        maxHeight: "90vh",
        overflowY: "auto",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.45)",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        animation: "scaleIn 0.35s ease-out",
        position: "relative",
      }}
      onClick={(e) => e.stopPropagation()} 
    >
      {/* Bouton fermer stylé */}
      <button
        onClick={closeModal}
        style={{
          position: "absolute",
          top: 2,
          right: 2,
          background: "rgba(0,0,0,0.5)",
          border: "none",
          borderRadius: "50%",
          width: 30,
          height: 30,
          color: "white",
          fontSize: 24,
          lineHeight: 1,
          cursor: "pointer",
          display: "flex",
          transition: "all 0.2s",
          zIndex: 10,
        }}
        onMouseEnter={(e) => (e.target.style.background = "rgba(239,68,68,0.9)")}
        onMouseLeave={(e) => (e.target.style.background = "rgba(0,0,0,0.5)")}
      >
        ×
      </button>

      {/* Image produit */}
      <div style={{ padding: "32px 32px 0" }}>
        <img
          src={
            selectedProduct.image
              ? `${API_BASE_URL}${selectedProduct.image}`
              : "https://via.placeholder.com/500?text=Pas+d'image"
          }
          alt={selectedProduct.nom}
          onError={(e) => (e.target.src = "https://via.placeholder.com/500?text=Image+indisponible")}
          style={{
            width: "100%",
            height: "auto",
            maxHeight: 380,
            objectFit: "cover",
            borderRadius: 16,
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            transition: "transform 0.4s ease",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
      </div>

      {/* Contenu texte */}
      <div style={{ padding: "24px 32px 32px" }}>
        <h2
          style={{
            margin: "0 0 16px",
            fontSize: 28,
            fontWeight: 700,
            color: "#1e293b",
          }}
        >
          {selectedProduct.nom}
        </h2>

        <div style={{ display: "grid", gap: 12, fontSize: 15, color: "#334155" }}>
          <div>
            <strong style={{ color: "#475569" }}>Référence :</strong>{" "}
            {selectedProduct.reference || "—"}
          </div>
          <div>
            <strong style={{ color: "#475569" }}>Catégorie :</strong>{" "}
            {selectedProduct.categorie || "—"}
          </div>
          <div>
            <strong style={{ color: "#475569" }}>Prix :</strong>{" "}
            <span style={{ fontSize: 20, fontWeight: 700, color: "#2b7ed7" }}>
              {formatPrice(selectedProduct.prix)}
            </span>
          </div>
          <div style={{ marginTop: 8 }}>
            <strong style={{ color: "#475569", display: "block", marginBottom: 4 }}>
              Description
            </strong>
            <p style={{ margin: 0, lineHeight: 1.6, color: "#64748b" }}>
              {selectedProduct.description || "Aucune description disponible."}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </section>
  );
}