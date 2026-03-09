import { useState, useEffect } from "react";
import { Carousel, Spin } from "antd";
import "../../css/Product/Product.css";

// URL backend
const API_BASE_URL = "http://localhost:8000";

export default function RecentProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Chargement des 4 produits récents (sans filtres, ordonnés par ID DESC)
  useEffect(() => {
    const fetchRecentProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch tous les produits et trier par ID DESC pour avoir les récents
        // Note : Pour optimiser, modifiez l'API pour supporter un paramètre ?limit=4&order=recent
        // Mais ici, on fetch tous et on prend les 4 derniers (simplification)
        const res = await fetch(`${API_BASE_URL}/api/products`, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) {
          throw new Error(`Erreur chargement produits (${res.status})`);
        }
        const data = await res.json();
        // Trier par ID DESC (assumant que ID croissant = plus récent)
        const sorted = (data || []).sort((a, b) => b.id - a.id);
        // Prendre les 4 premiers (récents)
        setProducts(sorted.slice(0, 100));
      } catch (err) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecentProducts();
  }, []);

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);
  const formatPrice = (price) =>
    price ? `${Number(price).toLocaleString("fr-FR")} Ar` : "—";

  // Préparation du carousel pour 4 produits en une ligne scrollable
  return (
    <section id="recent-products" className="products-section">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-5" style={{ color: "#2b7ed7" }}>
            Nos Produits Récents
          </h2>
          <div className="underline mx-auto mt-3"></div>
        </div>
        {error && <p className="text-center text-danger mb-4">{error}</p>}
        {loading ? (
          <div className="text-center my-5">
            <Spin size="large" description="Chargement des produits récents..." />
          </div>
        ) : (
          <>
            <Carousel
              arrows={true}
              dots={false}
              autoplay={true}
              infinite={true}
              slidesToShow={Math.min(4, products.length)} 
              slidesToScroll={1}
              responsive={[
                {
                  breakpoint: 1024,
                  settings: { slidesToShow: 3 },
                },
                {
                  breakpoint: 768,
                  settings: { slidesToShow: 2 },
                },
                {
                  breakpoint: 480,
                  settings: { slidesToShow: 1 },
                },
              ]}
            >
              {products.map((product) => (
                <div key={product.id} className="px-2">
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
            </Carousel>
            {products.length === 0 && (
              <div className="text-center mt-5">
                <p className="text-muted fs-5">
                  Aucun produit récent disponible pour le moment
                </p>
              </div>
            )}
          </>
        )}
      </div>
      {/* Modal détail produit (identique à l'original) */}
      {selectedProduct && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            marginTop: 40,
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