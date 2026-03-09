export default function Blog() {
  return (
    <section id="services" className="py-5" style={{ background: "#ddd" }}>
      <div className="container">

        {/* TITRE */}
        <h2 className="text-center fw-bold mb-5" style={{ color: "#2b7ed7" }}>
          Nos services
        </h2>

        {/* SERVICE 1 */}
        <div className="row align-items-center mb-4 p-4 rounded" style={{ background: "#0ea5e91a" }}>
          <div className="col-md-4 text-center">
            <img
              src="images/materiel.png"
              alt="Equipement médical"
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h5 className="fw-bold">Equipement</h5>
            <p className="text-muted">
              Chez RZ Medical Equipment, nous mettons à votre disposition des équipements médicaux de haute qualité, conçus pour garantir performance, sécurité et durabilité. Nos produits répondent aux normes internationales les plus strictes, vous assurant une fiabilité inégalée pour une utilisation en toute confiance. Parce que votre satisfaction est notre priorité, nous sélectionnons les meilleures marques du marché, alliant innovation et excellence. Avec nos équipements de pointe, vous bénéficiez d'une technologie avancée pour optimiser vos soins et améliorer le bien-être de vos patients. Faites le choix de l'efficacité et de la sécurité avec RZ Medical Equipment, votre partenaire de confiance en matériel médical !            
            </p>
          </div>
        </div>

        {/* SERVICE 2 */}
        <div className="row align-items-center mb-4 p-4 rounded" style={{ background: "#0ea5e91a" }}>
          <div className="col-md-8">
            <h5 className="fw-bold">Livraison</h5>
            <p className="text-muted">
            RZ Medical Equipment vous garantit un service de livraison rapide et sécurisé partout à Madagascar. Où que vous soyez, nous veillons à ce que vos équipements médicaux vous parviennent dans les meilleures conditions et dans les meilleurs délais. Grâce à notre réseau logistique performant, nous assurons une distribution efficace pour répondre à vos besoins urgents en matériel médical. Avec RZ Medical Equipment, vous bénéficiez d'une solution clé en main, alliant fiabilité, rapidité et professionnalisme. Faites confiance à notre expertise pour vous fournir des équipements de qualité, livrés directement à votre porte !
            </p>
          </div>
          <div className="col-md-4 text-center">
            <img
              src="images/car.png"
              alt="Livraison"
              className="img-fluid"
            />
          </div>
        </div>

        {/* SERVICE 3 */}
        <div className="row align-items-center p-4 rounded" style={{ background: "#0ea5e91a" }}>
          <div className="col-md-4 text-center">
            <img
              src="images/serv.png"
              alt="Service après vente"
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h5 className="fw-bold">Service après-vente</h5>
            <p className="text-muted">
            Chez RZ Medical Equipment, votre satisfaction ne s'arrête pas à l'achat. Nous vous offrons un service après-vente hors pair, conçu pour répondre à tous vos besoins et vous assurer une tranquillité d'esprit totale. Notre équipe de techniciens experts est à votre disposition pour vous conseiller, vous assister et assurer la maintenance de vos équipements. Avec RZ Medical Equipment, vous bénéficiez d'un accompagnement personnalisé et de solutions rapides et efficaces en cas de besoin. Faites le choix de la sérénité, choisissez RZ Medical Equipment
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
