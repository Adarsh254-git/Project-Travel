import Video from "../components/Video";
import TravelVariation from "../components/TravelVariation";
import RecentTrip from "../components/RecentTrip";
import Story from "../components/Story";
import Crou from "../components/Crou";
import HeroSection from "../components/HeroSection";

const About = () => {
  return (
    <>
      <div class="container">
        <div class="row">
          <div class="col-12">
            <HeroSection
              cname="hero-section-about"
              heading="About us"
              paragraph="Pixel perfect design with awesome contents"
            ></HeroSection>
          </div>
        </div>
      </div>

      <Story></Story>
      <Video></Video>
      <TravelVariation></TravelVariation>
      <Crou></Crou>
      <RecentTrip></RecentTrip>
    </>
  );
};
export default About;
