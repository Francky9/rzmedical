import "../../css/Footer/Footer.css"
export default function Footer() {
    return (
        <footer id="footer" className="footer text-white">
            {/* Newsletter Section */}
            <div className="newsletter-section py-5">
                <div className="container text-center">
                    <h4 className="fw-bold mb-3">
                        Spécialiste en vente d’équipements et dispositifs médicaux de haute qualité à Madagascar.
                    </h4>
                    <form className="d-inline-flex mt-4 newsletter-form">
                        <input
                            type="email"
                            className="form-control newsletter-input"
                            placeholder="Email"
                            aria-label="Email"
                            required
                        />
                        <button type="submit" className="btn newsletter-btn ms-2">
                            ➜
                        </button>
                    </form>
                </div>
            </div>

            {/* Ligne horizontale */}
            <hr className="footer-divider my-0 opacity-50" />

            {/* Main Footer Content – avec container relative pour positionner les traits */}
            <div className="container py-5 position-relative">
                {/* Traits verticaux – bien placés */}
                <div className="vertical-divider divider-left d-none d-lg-block"></div>
                <div className="vertical-divider divider-right d-none d-lg-block"></div>

                <div className="row align-items-start">

                    {/* Colonne 1 : Contact Info */}
                    <div className="col-lg-4 col-md-6 mb-5 mb-lg-0">
                        <p className="mb-2">Lot VU 295</p>
                        <p className="mb-3">Manakambahiny, Antananarivo<br />101</p>
                        <p className="mb-2">+261 38 82 180 33</p>
                        <p>administration@rz-medicalequipment.com</p>
                    </div>

                    {/* Colonne 2 : Description + Social */}
                    <div className="col-lg-4 col-md-6 text-center mb-5 mb-lg-0">
                        <h4 className="fw-bold mb-3">RZ Medical Equipment</h4>
                        <p className="footer-description opacity-90">
                            Nous fournissons les meilleurs services à nos client. <br />
                            Votre satisfaction est notre priorité.                        </p>

                        <div className="social-icons mt-4 d-flex justify-content-center gap-4 fs-3">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white" aria-label="Instagram">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="https://web.facebook.com/p/RZ-Medicale-Device-61573544395079/?_rdc=1&_rdr#" target="_blank" rel="noopener noreferrer" className="text-white" aria-label="Facebook">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white" aria-label="YouTube">
                                <i className="fab fa-youtube"></i>
                            </a>
                            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-white" aria-label="Pinterest">
                                <i className="fab fa-pinterest-p"></i>
                            </a>
                        </div>
                    </div>

                    {/* Colonne 3 : Pages */}
                    <div className="col-lg-4 col-md-6 text-lg-end text-md-start">
                        <h5 className="fw-bold mb-3">Pages</h5>
                        <ul className="list-unstyled footer-links">
                            <li className="mb-3"><a href="#home" className="text-white text-decoration-none opacity-90">Home</a></li>
                            <li className="mb-3"><a href="#products" className="text-white text-decoration-none opacity-90">Produits</a></li>
                            <li className="mb-3"><a href="#services" className="text-white text-decoration-none opacity-90">Services</a></li>
                            <li className="mb-3"><a href="#about" className="text-white text-decoration-none opacity-90">A propos</a></li>
                            <li className="mb-3"><a href="#avantage" className="text-white text-decoration-none opacity-90">Avantages</a></li>
                           
                        
                        </ul>
                    </div>

                </div>
            </div>

            {/* Ligne horizontale + Copyright */}
            <hr className="footer-divider my-0 opacity-50" />
            <div className="text-center py-4 small opacity-75">
                © 2026 RZ Medical. All rights reserved.<br />
                Designed with passion for RZ Medical.
            </div>
        </footer>
    );
}