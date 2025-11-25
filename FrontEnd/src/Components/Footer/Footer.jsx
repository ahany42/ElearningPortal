import React from "react";
import "./Footer.css";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const route = useLocation().pathname;
  const isHome = route === "/";

  return (
    <footer className={`footer ${isHome ? "footer-home" : "footer-default"}`}>
      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-uni">
            Maharaja Ranjit Singh Punjab Technical University
          </div>
          <div className="footer-project">
            Project by <span className="footer-name">Vanshdeep Singh</span> —{" "}
            Roll No: <span className="footer-roll">230540257</span>
          </div>
        </div>

        <div className="footer-right">
          <span className="footer-year">
            © {new Date().getFullYear()} — All rights reserved
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
