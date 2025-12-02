import React from "react";
import footerlogo from "../images/footerlogo.png";
import facebook from "../images/facebook.png";
import insta from "../images/insta.png";
import twiter from "../images/twitter1.png";
import whats from "../images/watsapp.png";
const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="">
            <div className="row justify-content-between">
              <div className="col-md-6 col-xl-4">
                <div className="widget footer-widget widget-contact">
                  <h3 className="widget_title">Contact Info</h3>
                  <span className="widget_title_border"></span>
                  <p className="contact-text">
                    {" "}
                    NIC Telangana State Centre, A Block, BRKR Bhavan, Tank Bund
                    Road, Hyderabad - 500063.
                  </p>
                  <p className="footer-text">
                    <a href="tel:121551579266">Phone Number: 040-23494700.</a>
                  </p>
                  <p className="footer-text">
                    <a href="#">Email: sio-ts@nic.in. </a>

                    <br />
                  </p>
                </div>
              </div>
              <div className="col-md-8 col-xl-5">
                <div className="widget widget_nav_menu footer-widget">
                  <h3 className="widget_title">Important Links</h3>
                  <span className="widget_title_border"></span>
                  <div className="menu-all-pages-container grid-style">
                    <ul className="menu">
                      <li>
                        <a href="#">Terms of use </a>
                      </li>
                      <li>
                        <a href="#">Privacy Policy </a>
                      </li>
                      <li>
                        <a href="#">Disclaimer </a>
                      </li>
                      <li>
                        <a href="#">Help </a>
                      </li>
                      <li>
                        <a href="#">Site Map </a>
                      </li>
                    </ul>
                    <ul className="menu">
                      <li>
                        <a href="#">Accessibility </a>
                      </li>
                      <li>
                        <a href="#">Website Policies </a>
                      </li>
                      <li>
                        <a href="#">FAQs </a>
                      </li>
                      <li>
                        <a href="#">Screen Reader </a>
                      </li>
                      <li>
                        <a href="#">Cyber Security Policy </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-xl-3">
                <div className="widget widget_nav_menu footer-widget">
                  <h3 className="widget_title">Social Media Links</h3>
                  <span className="widget_title_border"></span>
                  <div className="menu-all-pages-container grid-style">
                    <ul className="social-icons">
                      <li className="">
                        <a href="#" target="_blank">
                          <img src={facebook} />
                        </a>
                      </li>
                      <li className="">
                        <a href="#" target="_blank">
                          <img src={insta} />
                        </a>
                      </li>
                      <li className="">
                        <a href="#" target="_blank">
                          <img src={twiter} />
                        </a>
                      </li>
                      <li>
                        <a href="#" target="_blank">
                          <img src={whats} />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="copy-right">
          <div className="row add-border align-items-center">
            <div className="col-md-6">
              <p>© 2025. All Rights Reserved, Government of Telangana</p>
            </div>
            <div className="col-md-6 ">
              <p className="f-r">
                Designed &amp; Developed By <img src={footerlogo} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
