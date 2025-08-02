import footerimg from "../Images/footer_logo.png.webp";
import img1 from "../Images/f1.png.webp";
import img2 from "../Images/f2.png.webp";
import img3 from "../Images/f3.png.webp";
import img4 from "../Images/f4.png.webp";
import img5 from "../Images/f5.png.webp";
import img6 from "../Images/f6.png.webp";
const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="footer_top">
                <div className="container">
                  <div className="row">
                    <div className="col-xl-4 col-md-6 col-lg-4 ">
                      <div className="footer_widget">
                        <div className="footer_logo">
                          <img src={footerimg} alt="" />
                        </div>
                        <p>
                          5th flora, 700/D kings road, green <br /> lane New
                          York-1782 <br />
                          +10 367 826 2567 <br />
                          contact@carpenter.com
                        </p>
                        <div class="socail_links">
                          <ul>
                            <li>
                              <i className="fa-brands fa-facebook"></i>
                            </li>
                            <li>
                              <i className="fa-brands fa-twitter"></i>
                            </li>
                            <li>
                              <i className="fa-brands fa-square-instagram"></i>
                            </li>
                            <li>
                              <i className="fa-brands fa-pinterest"></i>
                            </li>
                            <li>
                              <i className="fa-brands fa-youtube"></i>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-2 col-md-6 col-lg-2">
                      <div className="footer_widget">
                        <h3 className="footer_title">Company</h3>
                        <ul className="links">
                          <li>Pricing</li>
                          <li>About</li>
                          <li>Gallery</li>
                          <li>Contact</li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-xl-3 col-md-6 col-lg-3">
                      <div className="footer_widget">
                        <h3 className="footer_title">Popular Destination</h3>
                        <ul className="links double_links">
                          <li>Indonesia</li>
                          <li>America</li>
                          <li>India</li>
                          <li>Switzerland</li>
                          <li>Italy</li>
                          <li>Canada</li>
                          <li>France</li>
                          <li>England</li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-xl-3 col-md-6 col-lg-3">
                      <div className="footer_widget">
                        <h3 className="footer_title">Instagram</h3>
                        <div className="instagram_feed">
                          <div className="single_insta">
                            <img src={img1} alt="" />
                          </div>
                          <div className="single_insta">
                            <img src={img2} alt="" />
                          </div>
                          <div className="single_insta">
                            <img src={img3} alt="" />
                          </div>
                          <div className="single_insta">
                            <img src={img4} alt="" />
                          </div>
                          <div className="single_insta">
                            <img src={img5} alt="" />
                          </div>
                          <div className="single_insta">
                            <img src={img6} alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="copy-right_text">
                <div class="container">
                  <div class="footer_border"></div>
                  <div class="row">
                    <div class="col-xl-12">
                      <p class="copy_right text-center">Made by Adarsh</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
export default Footer;
