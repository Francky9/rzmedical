import { useState, useEffect, useRef } from "react";
import { Dropdown, Space, Spin, Button } from "antd";
import { DownOutlined, CloseOutlined } from "@ant-design/icons";
import "../../css/Product/Product.css";

const API_BASE_URL = "http://localhost:8000";

export default function Products({ searchTerm, onClearSearch }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const carouselRef = useRef(null);

  // Fetch Catégories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/products/categories`);
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
        const data = await res.json();
        setCategories(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Fetch Produits
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        let url = `${API_BASE_URL}/api/products`;
        const params = new URLSearchParams();
        if (selectedCategory) params.append("categorie", selectedCategory);
        if (searchTerm) params.append("search", searchTerm);
        if (params.toString()) url += `?${params.toString()}`;

        const res = await fetch(url, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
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

  const scrollToIndex = (index) => {
    if (!carouselRef.current) return;
    const slideWidth = carouselRef.current.offsetWidth;
    const newIndex = Math.max(0, Math.min(index, products.length - 1));
    carouselRef.current.scrollTo({ left: newIndex * slideWidth, behavior: 'smooth' });
    setCurrentIndex(newIndex);
  };

  useEffect(() => {
    const track = carouselRef.current;
    if (!track) return;
    const handleScroll = () => {
      const slideWidth = track.offsetWidth;
      setCurrentIndex(Math.round(track.scrollLeft / slideWidth));
    };
    track.addEventListener('scroll', handleScroll);
    return () => track.removeEventListener('scroll', handleScroll);
  }, [products.length]);

  const menuItems = [
    { key: "all", label: "Toutes les catégories" },
    { type: "divider" },
    ...categories.map((cat) => ({
      key: cat,
      label: cat.charAt(0).toUpperCase() + cat.slice(1),
    })),
  ];

  const handleMenuClick = ({ key }) => {
    if (key === "all") setSelectedCategory(null);
    else if (key !== "empty") setSelectedCategory(key);
  };

  const buttonText = selectedCategory
    ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)
    : "Trier par catégorie";

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Nos Produits Récents</h2>
          <div className="underline mx-auto"></div>
        </div>

        {/* Filtres */}
        <div className="text-center mb-5 d-flex justify-content-center gap-3 flex-wrap">
          <Dropdown
            menu={{ items: menuItems, onClick: handleMenuClick }}
            trigger={["click"]}
            disabled={loadingCategories}
          >
            <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: "16px", color: "#1890ff" }}>
              <Space>
                {loadingCategories ? "Chargement..." : buttonText}
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>

          {searchTerm && (
            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-info text-dark">Recherche : "{searchTerm}"</span>
              <Button size="small" icon={<CloseOutlined />} onClick={() => {
                if (onClearSearch) onClearSearch();
                setSelectedCategory(null);
              }}>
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
          <div className="custom-carousel">
            <button className="carousel-arrow arrow-left" onClick={() => scrollToIndex(currentIndex - 1)}>←</button>

            <div className="carousel-track" ref={carouselRef}>
              {products.map((product) => (
                <div key={product.id} className="carousel-slide">
                  <div className="product-card" onClick={() => openModal(product)}>
                    <div className="product-image-wrapper">
                      {product.image ? (
                        <img
                          className="product-image"
                          src={`${API_BASE_URL}${product.image}`}
                          alt={product.nom}
                          onError={(e) => (e.target.src = "https://via.placeholder.com/300?text=Image+introuvable")}
                        />
                      ) : (
                        <div style={{ color: "#aaa" }}>Pas d'image</div>
                      )}
                    </div>
                    <div className="product-info">
                      <h6 className="product-code">{product.reference || "REF-INCONNUE"}</h6>
                      <h5 className="product-title">{product.nom}</h5>
                      <Button
                        type="primary"
                        className="price-consult-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open("https://web.facebook.com/p/RZ-Medicale-Device-61573544395079/?_rdc=1&_rdr#", "_blank");
                        }}
                      >
                        À consulter
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="carousel-arrow arrow-right" onClick={() => scrollToIndex(currentIndex + 1)}>→</button>

            <div className="carousel-dots">
              {products.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === currentIndex ? 'active' : ''}`}
                  onClick={() => scrollToIndex(i)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ==================== MODAL ==================== */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="button-modal" onClick={closeModal}>×</button>

            <div className="modal-image-container">
              <img
                className="image-modal"
                src={selectedProduct.image ? `${API_BASE_URL}${selectedProduct.image}` : "https://via.placeholder.com/500?text=Pas+d'image"}
                alt={selectedProduct.nom}
                onError={(e) => (e.target.src = "https://via.placeholder.com/500?text=Image+indisponible")}
              />
            </div>

            <div className="modal-body">
              <h2>{selectedProduct.nom}</h2>
              <div className="nom">
                <div><strong>Référence :</strong> {selectedProduct.reference || "—"}</div>
                <div><strong>Catégorie :</strong> {selectedProduct.categorie || "—"}</div>
                <div>
                  <strong>Prix :</strong>{" "}
                  <Button
                    type="primary"
                    size="middle"
                    onClick={() => window.open(`https://wa.me/2613388218033?text=Je%20souhaite%20connaître%20le%20prix%20de%20${encodeURIComponent(selectedProduct.nom)}`, "_blank")}
                  >
                    À consulter
                  </Button>
                </div>
                <div>
                  <strong>Description</strong>
                  <p>{selectedProduct.description || "Aucune description disponible."}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}