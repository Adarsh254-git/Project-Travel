import GetInTouch from "../components/GetInTouch";
import HeroSection from "../components/HeroSection";
const Contact = () => {
  return (
    <>
      <div class="container">
        <div class="row">
          <div class="col-12">
            <HeroSection
              cname="hero-section-contact"
              heading="Contact"
              paragraph="Pixel perfect design with awesome contents"
            ></HeroSection>
          </div>
        </div>
      </div>

      <GetInTouch></GetInTouch>
    </>
  );
};
export default Contact;
