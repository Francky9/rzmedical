import React from "react";
import { FaThLarge, FaHandshake, FaUsers } from "react-icons/fa";
import "../../css/Avantage/Avantage.css"
export default function Avantage() {
  return (
    <section id="avantage" className="avantage-section">
      <div className="container text-center">

        {/* TITRE */}
        <h2 className="avantage-title">NOTRE AVANTAGE</h2>
        <h5 className="avantage-subtitle">
          Pourquoi choisir RZ Medical ?
        </h5>

        <p className="avantage-description">
          En sélectionnant RZ Medical Equipment, vous optez pour la qualité,
          la fiabilité et un service irréprochable à chaque étape.
          De l'achat à la livraison, en passant par le service après-vente,
          nous vous offrons une expérience complète et sans souci.
          Grâce à notre expertise et à notre sélection rigoureuse de produits,
          vous bénéficiez des meilleures solutions du marché pour vos besoins médicaux.
          Faites confiance à un partenaire qui place votre satisfaction au cœur de ses priorités.
        </p>

        {/* CARTES */}
        <div className="row mt-5 justify-content-center g-4">

          <div className="col-md-4">
            <div className="avantage-card blue">
              <FaThLarge className="avantage-icon" />
              <h4>Service</h4>
              <p>
                Nous offrons une gamme complète de services, allant de la vente
                d’équipements médicaux à la livraison et au service après-vente,
                pour répondre efficacement à tous vos besoins.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="avantage-card white">
              <FaHandshake className="avantage-icon dark" />
              <h4>Partenaire</h4>
              <p>
                Nos partenaires de confiance, tels que le Ministère de la Santé,
                témoignent de notre sérieux et de la qualité de nos solutions.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="avantage-card blue">
              <FaUsers className="avantage-icon" />
              <h4>Équipe</h4>
              <p>
                Derrière chaque prestation, une équipe d'experts qualifiés veille
                à vous offrir un accompagnement professionnel et personnalisé.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
