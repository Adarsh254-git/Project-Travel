import image1 from "../Images/single_blog_1.png.webp";
import image2 from "../Images/single_blog_2.png.webp";
import image3 from "../Images/single_blog_3.png.webp";
import image4 from "../Images/single_blog_5.png.webp";
import { Link } from "react-router-dom";
const BlogSingle = () => {
  return (
    <>
      <div className="blog-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mb-5 mb-lg-0">
              <div className="blog-body">
                <div className="blog-img">
                  <img src={image1} alt="" />
                  <div className="link">
                    <Link className="blog-img-link">
                      <h3>15</h3>
                      <p>Jan</p>
                    </Link>
                  </div>
                </div>
                <div className="blog-caption">
                  <Link>
                    <h2>Google inks pact for new 35-storey office</h2>
                  </Link>
                  <p>
                    That dominion stars lights dominion divide years for fourth
                    have don't stars is that he earth it first without heaven in
                    place seed it second morning saying.
                  </p>
                  <ul className="blog-info-link">
                    <li>
                      <Link>
                        <i className="fa fa-user"></i>Travel,Lifestyle
                      </Link>
                    </li>
                    <li>
                      <Link>
                        <i className="fa fa-comments"></i>03 Comments
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="blog-body">
                <div className="blog-img">
                  <img src={image2} alt="" />
                  <div className="link">
                    <Link className="blog-img-link">
                      <h3>15</h3>
                      <p>Jan</p>
                    </Link>
                  </div>
                </div>
                <div className="blog-caption">
                  <Link>
                    <h2>Google inks pact for new 35-storey office</h2>
                  </Link>
                  <p>
                    That dominion stars lights dominion divide years for fourth
                    have don't stars is that he earth it first without heaven in
                    place seed it second morning saying.
                  </p>
                  <ul className="blog-info-link">
                    <li>
                      <Link>
                        <i className="fa fa-user"></i>Travel,Lifestyle
                      </Link>
                    </li>
                    <li>
                      <Link>
                        <i className="fa fa-comments"></i>03 Comments
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="blog-body">
                <div className="blog-img">
                  <img src={image3} alt="" />
                  <div className="link">
                    <Link className="blog-img-link">
                      <h3>15</h3>
                      <p>Jan</p>
                    </Link>
                  </div>
                </div>
                <div className="blog-caption">
                  <Link>
                    <h2>Google inks pact for new 35-storey office</h2>
                  </Link>
                  <p>
                    That dominion stars lights dominion divide years for fourth
                    have don't stars is that he earth it first without heaven in
                    place seed it second morning saying.
                  </p>
                  <ul className="blog-info-link">
                    <li>
                      <Link>
                        <i className="fa fa-user"></i>Travel,Lifestyle
                      </Link>
                    </li>
                    <li>
                      <Link>
                        <i className="fa fa-comments"></i>03 Comments
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="blog-body">
                <div className="blog-img">
                  <img src={image4} alt="" />
                  <div className="link">
                    <Link className="blog-img-link">
                      <h3>15</h3>
                      <p>Jan</p>
                    </Link>
                  </div>
                </div>
                <div className="blog-caption">
                  <Link>
                    <h2>Google inks pact for new 35-storey office</h2>
                  </Link>
                  <p>
                    That dominion stars lights dominion divide years for fourth
                    have don't stars is that he earth it first without heaven in
                    place seed it second morning saying.
                  </p>
                  <ul className="blog-info-link">
                    <li>
                      <Link>
                        <i className="fa fa-user"></i>Travel,Lifestyle
                      </Link>
                    </li>
                    <li>
                      <Link>
                        <i className="fa fa-comments"></i>03 Comments
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <nav aria-label="Page navigation example">
              <ul className="pagination justify-content-center">
                <li className="page-item">
                  <Link className="page-link" href="#" aria-label="Previous">
                    <span aria-hidden="true">&laquo;</span>
                  </Link>
                </li>
                <li className="page-item">
                  <Link className="page-link" href="#">
                    1
                  </Link>
                </li>
                <li className="page-item">
                  <Link className="page-link" href="#">
                    2
                  </Link>
                </li>
                <li className="page-item">
                  <Link className="page-link" href="#">
                    3
                  </Link>
                </li>
                <li className="page-item">
                  <Link className="page-link" href="#" aria-label="Next">
                    <span aria-hidden="true">&raquo;</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};
export default BlogSingle;
