import image from "../Images/author.png.webp";
const Crou = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-xxl-10">
            <div
              id="carouselExampleIndicators"
              class="carousel slide"
              data-bs-ride="carousel"
            >
              <div class="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="0"
                  class="active"
                  aria-current="true"
                  aria-label="Slide 1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="1"
                  aria-label="Slide 2"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="2"
                  aria-label="Slide 3"
                ></button>
              </div>
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <div className="single-testimonial text-center">
                    <div className="author-image">
                      <img src={image} alt="Girl" />
                    </div>
                    <p>
                      "Working in conjunction with humanitarian aid agencies, we
                      have supported programmes to help alleviate human
                      suffering.
                    </p>
                    <div className="author-name">
                      <h3>-Adarsh</h3>
                    </div>
                  </div>
                </div>
                <div class="carousel-item">
                  <div className="single-testimonial text-center">
                    <div className="author-image">
                      <img src={image} alt="Girl" />
                    </div>
                    <p>
                      "Working in conjunction with humanitarian aid agencies, we
                      have supported programmes to help alleviate human
                      suffering.
                    </p>
                    <div className="author-name">
                      <h3>-Adarsh</h3>
                    </div>
                  </div>
                </div>
                <div class="carousel-item">
                  <div className="single-testimonial text-center">
                    <div className="author-image">
                      <img src={image} alt="Girl" />
                    </div>
                    <p>
                      "Working in conjunction with humanitarian aid agencies, we
                      have supported programmes to help alleviate human
                      suffering.
                    </p>
                    <div className="author-name">
                      <h3>-Adarsh</h3>
                    </div>
                  </div>
                </div>
              </div>
              <button
                class="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide="prev"
              >
                <span
                  class="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span class="visually-hidden">Previous</span>
              </button>
              <button
                class="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide="next"
              >
                <span
                  class="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span class="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Crou;
