import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faYoutube,
  faPinterestP,
} from "@fortawesome/free-brands-svg-icons";
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-white text-dark mt-5 border-top">
      <div className="container py-5">
        <div className="row gy-4">
          {/* About Section */}
          <div className="col-md-4">
            <p className="small text-muted">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Praesentium ipsum eius eos officiis inventore ut voluptatem. Saepe
              pariatur aliquam non sed expedita, aspernatur, iusto voluptas
              voluptates incidunt blanditiis quos commodi.
            </p>
            <div className="d-flex gap-3 mt-3">
              <FontAwesomeIcon
                icon={faFacebookF}
                className="bg-danger text-white p-2 rounded-circle"
              />
              <FontAwesomeIcon
                icon={faTwitter}
                className="bg-danger text-white p-2 rounded-circle"
              />
              <a
                href="https://www.instagram.com/shikharai1828/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                <FontAwesomeIcon
                  icon={faInstagram}
                  size="lg"
                  className="bg-danger text-white p-2 rounded-circle"
                />
              </a>
              <FontAwesomeIcon
                icon={faYoutube}
                className="bg-danger text-white p-2 rounded-circle"
              />
              <FontAwesomeIcon
                icon={faPinterestP}
                className="bg-danger text-white p-2 rounded-circle"
              />
            </div>
          </div>

          {/* Online Shopping */}
          <div className="col-md-2">
            <h5 className="text-danger">ONLINE SHOPPING</h5>
            <ul className="list-unstyled small">
              <li>Men’s T-Shirts</li>
              <li>Women’s Wear</li>
              <li>Winter Collections</li>
              <li>Hooded T-Shirts</li>
              <li>Streetwear Collections</li>
            </ul>
          </div>

          {/* Customer Policies */}
          <div className="col-md-3">
            <h5 className="text-danger">CUSTOMER POLICIES</h5>
            <ul className="list-unstyled small">
              <li>About Us</li>
              <li>Terms & Conditions</li>
              <li>Shipping & Returns Policy</li>
              <li>Cancellation & Refund Policy</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Store Info */}
          <div className="col-md-3">
            <h5 className="text-danger">STORE INFORMATION</h5>
            <p className="small mb-2">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
            <p className="small mb-2">
              <FontAwesomeIcon icon={faPhone} className="me-2" />
              Call Us: 1234567890
            </p>
            <p className="small mb-0">
              <FontAwesomeIcon icon={faEnvelope} className="me-2" />
              Email Us: info@yourmail.com
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center py-3 bg-dark text-white small">
        ©2022-23 Powered By dummy team
      </div>
    </footer>
  );
};

export default Footer;
