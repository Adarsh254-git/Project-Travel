import Multiple from "../components/Multiple";
import OnlyImage from "../components/OnlyImage";
import RecentTrip from "../components/RecentTrip";
import Title from "../components/Title";
import img1 from "../Images/1.png.webp";
import img2 from "../Images/brazil.png.webp";
import img3 from "../Images/3.png.webp";
import img4 from "../Images/nepal.png.webp";
import img5 from "../Images/maldives.png.webp";
import img6 from "../Images/indo.png.webp";
import WhereToGo from "../components/WhereToGo";
import TravelVariation from "../components/TravelVariation";
import Video from "../components/Video";
import NewsLetter from "../components/NewsLetter";
import Crou from "../components/Crou";
import HeroSection from "../components/HeroSection";
const Home = () => {
  return (
    <>
      <div className="slider">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <div
                id="carouselExampleFade"
                className="carousel slide carousel-fade"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <HeroSection
                      cname="image-text-1"
                      heading="Indonesia"
                      paragraph="Pixel perfect design with awesome contents"
                    ></HeroSection>
                  </div>
                  <div className="carousel-item">
                    <HeroSection
                      cname="image-text-2"
                      heading="Australia"
                      paragraph="Pixel perfect design with awesome contents"
                    ></HeroSection>
                  </div>
                  <div className="carousel-item">
                    <HeroSection
                      cname="image-text-3"
                      heading="Switzerland"
                      paragraph="Pixel perfect design with awesome contents"
                    ></HeroSection>
                  </div>
                </div>
                <button
                  class="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExampleFade"
                  data-bs-slide="prev"
                >
                  <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExampleFade"
                  data-bs-slide="next"
                >
                  <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WhereToGo></WhereToGo>
      <div className="popu_desti">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-6">
              <Title
                title="Popular Destination"
                text="Suffered alteration in some form, by injected humour or good day randomised booth anim 8-bit hella wolf moon beard words."
              ></Title>
            </div>
          </div>
          <div className="row p-2">
            <div className="col-lg-4 col-md-6">
              <OnlyImage
                place="Italy"
                times="07 Places"
                image={img1}
              ></OnlyImage>
            </div>
            <div className="col-lg-4 col-md-6">
              <OnlyImage
                place="Brazil"
                image={img2}
                times="03 Places"
              ></OnlyImage>
            </div>
            <div className="col-lg-4 col-md-6">
              <OnlyImage
                place="America"
                image={img3}
                times="10 Places"
              ></OnlyImage>
            </div>
          </div>
          <div className="row p-2">
            <div className="col-lg-4 col-md-6">
              <OnlyImage
                place="Nepal"
                image={img4}
                times="02 Places"
              ></OnlyImage>
            </div>
            <div className="col-lg-4 col-md-6">
              <OnlyImage
                place="Maldives"
                image={img5}
                times="02 Places"
              ></OnlyImage>
            </div>
            <div className="col-lg-4 col-md-6">
              <OnlyImage
                place="Indonesia"
                image={img6}
                times="05 Places"
              ></OnlyImage>
            </div>
          </div>
        </div>
      </div>
      <NewsLetter></NewsLetter>
      <Multiple></Multiple>
      <TravelVariation></TravelVariation>

      <Video></Video>
      <Crou></Crou>
      <RecentTrip></RecentTrip>
    </>
  );
};
export default Home;
