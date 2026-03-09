import React from 'react';
import "../../css/Home/Benefits.css"
export default function Benefits() {
  return (
    <section className="benefits-section py-5 text-black">
      <div className="container">
        <div className="row benefits-row g-5">

          {/* Colonne 1 - Free Delivery */}
          <div className="col-lg-4 benefits-item">
            <div className="text-center text-lg-start">
              <div className="d-flex align-items-start justify-content-center justify-content-lg-start gap-4 ">
                <i className="fas fa-truck-fast fa-2x benefits-icon"></i>
                <div className="text-start">
                  <h5 className="fw-bold mb-1">Livraison possible</h5>
                  <p className="small opacity-90 mb-0">
                    Livraison rapide<br />
                    Livraison partout à Antananarivo et provinces
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne 2 - Safe Payment */}
          <div className="col-lg-4 benefits-item">
            <div className="text-center text-lg-start">
              <div className="d-flex align-items-start justify-content-center justify-content-lg-start gap-4 ">
                <i className="fas fa-credit-card fa-2x benefits-icon"></i>
                <div className="text-start">
                  <h5 className="fw-bold mb-1">Prix compétitifs</h5>
                  <p className="small opacity-90 mb-0">
                   Les meilleurs prix du marché<br />
                    Paiement sécurisé et discret
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne 3 - Friendly Services */}
          <div className="col-lg-4 benefits-item">
            <div className="text-center text-lg-start">
              <div className="d-flex align-items-start justify-content-center justify-content-lg-start gap-4 ">
                <i className="fas fa-hand-holding-heart fa-2x benefits-icon"></i>
                <div className="text-start">
                  <h5 className="fw-bold mb-1">Service de qualité</h5>
                  <p className="small opacity-90 mb-0">
                    Satisfaction garantie<br />
                    Service client 7j/7 par WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}