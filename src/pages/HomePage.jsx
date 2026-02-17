import React from "react";
import CardProducts from "../components/CardProducts";
import ContactPage from "./ContactPage";
import Buttons from "../components/Buttons";
import HeroSection from "../components/HeroSection";
function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="container">
        <div className="main">
          <div className="products">
            <div className="header-pro text-center">
              <h2 className="" style={{fontSize: "36px" , fontWeight: "bold"}}>Our Featured Products</h2>
              <p className="text-muted mb-5" style={{fontSize: "18px" , fontWeight: "400" , textTransform: "capitalize"}}>Discover our handpicked selection of premium products at unbeatable prices</p>
            </div>
            <CardProducts num1={0} num2={8} />
            <div className="btn-view-pro d-flex justify-content-center align-items-center my-5">
              <Buttons
                valueBtn={"Show ALl Products"}
                path={"/products"}
                styleBtn={"btn btn-primary mt-3 btn-shop"}
              />
            </div>
          </div>

              <div className="contact-pag">
                <ContactPage />
              </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;
