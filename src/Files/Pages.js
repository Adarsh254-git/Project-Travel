import Description from "../components/Description";
import HeroSection from "../components/HeroSection";

const Pages = () => {
  return (
    <>
      <div class="container">
        <div class="row">
          <div class="col-12">
            <HeroSection
              cname="hero-section-pages"
              heading="Pages"
              paragraph="Pixel perfect design with awesome contents"
            ></HeroSection>{" "}
          </div>
        </div>
      </div>

      <Description></Description>
    </>
  );
};
export default Pages;
