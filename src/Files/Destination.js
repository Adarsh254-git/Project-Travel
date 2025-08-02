import NewsLetter from "../components/NewsLetter";
import RecentTrip from "../components/RecentTrip";
import WhereToGo from "../components/WhereToGo";
import BoxProp from "../components/BoxProp";
import Image1 from "../Images/third.png .webp";
import Image2 from "../Images/2.png.webp";
import Image3 from "../Images/one.png.webp";
import Image4 from "../Images/4.png.webp";
import Image5 from "../Images/5.png.webp";
import Image6 from "../Images/6.png.webp";
import HeroSection from "../components/HeroSection";

const Destination = () => {
  return (
    <>
      <div class="container">
        <div class="row">
          <div class="col-12">
            <HeroSection
              cname="hero-section-destination"
              heading="Places"
              paragraph="Pixel perfect design with awesome contents"
            ></HeroSection>
          </div>
        </div>
      </div>

      <WhereToGo></WhereToGo>
      <div className="popular-places">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <aside class="sidebar" aria-label="Filters sidebar">
                <div class="header">
                  <h2 class="title">Filters</h2>
                  <button class="clear-btn" aria-label="clear all filters">
                    Clear all
                  </button>
                </div>

                <div class="section" aria-label="country selection">
                  <label class="label" for="country-search">
                    Select Country
                  </label>
                  <input
                    id="country-search"
                    class="input"
                    placeholder="Search country..."
                    aria-label="Search country"
                  />
                  <div class="list" role="listbox" aria-label="country list">
                    <div class="list-item" role="option">
                      United States
                    </div>
                    <div class="list-item" role="option">
                      Canada
                    </div>
                    <div
                      class="list-item selected"
                      role="option"
                      aria-selected="true"
                    >
                      Japan <span aria-label="selected">✓</span>
                    </div>
                    <div class="list-item" role="option">
                      France
                    </div>
                    <div class="list-item" role="option">
                      Australia
                    </div>
                  </div>
                </div>

                <div class="section" aria-label="travel types selection">
                  <label class="label">Travel Type</label>
                  <div class="travel-types">
                    <button class="type-btn selected" aria-pressed="true">
                      Relaxation
                    </button>
                    <button class="type-btn">Adventure</button>
                    <button class="type-btn">Cultural</button>
                    <button class="type-btn">Wildlife</button>
                    <button class="type-btn">Romantic</button>
                    <button class="type-btn">Family</button>
                  </div>
                </div>

                <div class="section" aria-label="quick filters">
                  <label class="label">Quick Filters</label>
                  <div class="quick-filters">
                    <label class="checkbox-wrapper">
                      <input
                        type="checkbox"
                        class="checkbox"
                        checked
                        aria-label="Popular Adventures"
                      />
                      <span class="quick-label">Popular Adventures</span>
                    </label>
                    <label class="checkbox-wrapper">
                      <input
                        type="checkbox"
                        class="checkbox"
                        aria-label="Relax & Unwind"
                      />
                      <span class="quick-label">Relax &amp; Unwind</span>
                    </label>
                  </div>
                </div>

                <div class="actions">
                  <button class="apply-btn">Apply</button>
                </div>
              </aside>
            </div>
            <div className="col-lg-8">
              <div class="row">
                <div class="col-lg-6 col-md-6">
                  <BoxProp
                    Card_title="London"
                    card_text="United States Of America"
                    image={Image1}
                  ></BoxProp>
                </div>
                <div class="col-lg-6 col-md-6">
                  <BoxProp
                    Card_title="Korola Megna"
                    card_text="United States Of America"
                    image={Image2}
                  ></BoxProp>
                </div>
                <div class="col-lg-6 col-md-6">
                  <BoxProp
                    Card_title="California"
                    card_text="United States Of America"
                    image={Image3}
                  ></BoxProp>
                </div>
                <div class="col-lg-6 col-md-6">
                  <BoxProp
                    Card_title="Miami Beach"
                    card_text="United States Of America"
                    image={Image4}
                  ></BoxProp>
                </div>
                <div class="col-lg-6 col-md-6">
                  <BoxProp
                    Card_title="California"
                    card_text="United States Of America"
                    image={Image5}
                  ></BoxProp>
                </div>
                <div class="col-lg-6 col-md-6">
                  <BoxProp
                    Card_title="Saintmartine Iceland"
                    card_text="United States Of America"
                    image={Image6}
                  ></BoxProp>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <NewsLetter></NewsLetter>
      <RecentTrip></RecentTrip>
      {/* <Footer></Footer> */}
    </>
  );
};
export default Destination;
