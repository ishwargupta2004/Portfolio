import React, { useEffect, useRef } from "react";
import pdf from "../pdf/Ishwar-Gupta.pdf";
import hero from "./data/hero.json";
import Typed from "typed.js";

const Home = () => {
  const typedRef = useRef(null);
  useEffect(() => {
    const options = {
      strings: ["Welcome To My Profile", "I Am Ishwar Gupta"],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    };

    const typed = new Typed(typedRef.current, options);

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <>
      <div className="container-fluid home" id="home">
        <div className="left" data-aos="fade-up-right"
        data-aos-duration="1000">
          <h1 ref={typedRef} > </h1>

          <a
            href={pdf}
            download="Ishwar-Gupta.pdf"
            className="btn btn-outline-warning my-3"
          >
            Download Resume
          </a>
        </div>

        <div className="right" data-aos="fade-up-left"
        data-aos-duration="1000">
          <div className="img flex justify-content-center align-items-center">
            <img
              src={`/assets/${hero.imgSrc}`}
              alt="hero"
              className="rounded-circle img-fluid "
            />
          </div>
        </div>

        {/* container */}
      </div>
    </>
  );
};

export default Home;
