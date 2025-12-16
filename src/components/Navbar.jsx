import React from "react";

const Navbar = () => {
  return (
    <>
      <nav class="navbar navbar-expand-md ">
        <div class="container-fluid"
        data-aos="fade-down"
        data-aos-duration="1000" >
          
          <div className="left text-center  ">
            <a class="navbar-brand text-white fs-4 fw-bold" href="#">
              PortFolio
            </a>
          </div>

          <button
            class="navbar-toggler bg-white "
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon "></span>
          </button>

          <div
            class="collapse navbar-collapse right  flex justify-content-center align-content-center "
            id="navbarNav"
          >
            <ul class="navbar-nav  fs-4 fw-bold ">
              <li class="nav-item">
                <a class="nav-link " href="#home">
                  Home
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#education">
                  Education
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#skills">
                  Skills
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#projects" >Projects</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#contact">Contacts</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
