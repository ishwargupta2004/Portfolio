import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { CiLinkedin } from "react-icons/ci";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaGithubSquare } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Contact = () => {
  return (
    <>
      <div className="container-fluid contact my-4" id="contact">
        <h1 className="w-50  text-center">Contact Me</h1>

        <div  className="contact-icon"
                data-aos="zoom-in-up" data-aos-duration="1000"
        >

          <a href="https://www.instagram.com/ishwar_thecreator/" target="_blank" className="items">
            <FaInstagram className="icons" />
          </a>

          <a href="7742213060" target="_blank" className="items">
            <FaPhone className="icons" />
          </a>

          <a href="https://www.linkedin.com/in/ishwar-gupta-9983a5315/" target="_blank" className="items">
            <CiLinkedin className="icons" />
          </a>

          <a href="https://x.com/IshwarGupt60868" target="_blank" className="items">
            <FaSquareXTwitter className="icons" />
          </a>

          <a href="https://github.com/ishwargupta2004" target="_blank" className="items">
            <FaGithubSquare className="icons" />
          </a>

          <a href="mailto:eshugupta176@gmail.com" target="_blank" className="items">
            <SiGmail className="icons" />
          </a>

        </div>
      </div>
    </>
  );
};

export default Contact;