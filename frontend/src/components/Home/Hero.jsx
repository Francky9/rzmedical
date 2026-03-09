import React from "react";
import { Carousel } from "antd";
import "../../css/Home/Hero.css"
export default function Hero() {
  return (
    <Carousel autoplay={{ dotDuration: true }} autoplaySpeed={5000} id="home">

      {/* SLIDE 1 */}
      <div>
        <section className="container-fluid hero-section2">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 text-md-start text-center">
              <h1 className="fw-bold display-4 mb-2">
                Bienvenue sur RZ Medical,votre partenaire en équipement médical. <br />
              </h1>
            </div>

            <div className="col-lg-6 col-md-5  justify-content-center">
              <div className="arch-shape2">
                
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SLIDE 2 */}
      <div>
        <section className="container-fluid hero-section1">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 text-md-start text-center">
              <h1 className="fw-bold display-4 mb-2">
               Découvrez une large gamme d'équipements médicaux pour accompager vos soins. <br />
              </h1>
            </div>

            <div className="col-lg-6 col-md-5  justify-content-center">
              <div className="arch-shape1">
                
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SLIDE 3 */}
    <div>
        <section className="container-fluid hero-section">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 text-md-start text-center">
              <h1 className="fw-bold display-4 mb-2">
                Nous sommes là pour répondre à vos besoins avec des solutions fiables et adaptées. <br />
              </h1>
            </div>

            <div className="col-lg-6 col-md-5  justify-content-center">
              <div className="arch-shape">
                
              </div>
            </div>
          </div>
        </section>
      </div>

    </Carousel>
  );
}
