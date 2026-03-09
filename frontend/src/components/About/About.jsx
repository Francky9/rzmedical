import "../../css/About/About.css"
export default function About() {
  return (
    <section
      id="about"
      className="position-relative mt-5 w-100"
      style={{
        backgroundImage: "url('/images/about.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "65vh",
      }}
    >
      {/* OVERLAY */}
      <div
        className="d-none d-md-block position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundColor: "#0870CF",
          opacity: 0.3,
        }}
      ></div>

      {/* TITLE */}
      <h1
        className="fw-bold text-center text-md-start position-md-absolute"
        style={{
          fontSize: "3rem",
          color: "#fff",
          maxWidth: "350px",
          top: "30%",
          left: "8%",
          transform: "translateY(-50%)",
          position: "relative",
          padding: "1rem",
        }}
      >
        A propos de RZ Medical
      </h1>

      {/* STATS CARDS */}
      <div
        className="CardApp container position-absolute start-50 translate-middle-x"
        style={{ bottom: "-100px" }}
      >
        <div className="row g-4 justify-content-between">

          {[
            { icon: "/images/icon1.png", text: "+500 clients satisfaits" },
            { icon: "/images/icon2.png", text: "Plus de 5 ans d’expérience" },
            { icon: "/images/icon3.png", text: "Livraison dans tout le pays" },
            { icon: "/images/icon4.png", text: "+1000 produits disponibles" },
          ].map((item, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <div
                className="ApropsCard rounded d-flex flex-column justify-content-center align-items-center text-center p-4"
                style={{
                  background: "rgba(2, 93, 176, 0.9)",
                  backdropFilter: "blur(10px)",
                  color: "#fff",
                  aspectRatio: "1 / 1", 
                }}
              >
                <img
                  src={item.icon}
                  alt="icon"
                  className="IconCard"
                  style={{
                    width: "60px",
                    marginBottom: "20px",
                  }}
                />
                <p className="fw-medium fs-5 mb-0">
                  {item.text}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
