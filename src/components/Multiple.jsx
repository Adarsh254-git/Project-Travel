import Image1 from "../Images/third.png .webp";
import Image2 from "../Images/2.png.webp";
import Image3 from "../Images/one.png.webp";
import Image4 from "../Images/4.png.webp";
import Image5 from "../Images/5.png.webp";
import Image6 from "../Images/6.png.webp";
import BoxProp from "./BoxProp";
import Title from "./Title";
const Multiple = () => {
  return (
    <>
      <div className="multiple_caption">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-6">
              <div class="section_title text-center mb_70">
                <Title
                  title="Popular Places"
                  text="Suffered alteration in some form, by injected humour or good
                  day randomised booth anim 8-bit hella wolf moon beard words"
                ></Title>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="multiple-cards">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <BoxProp
                image={Image4}
                Card_title="Miami Beach"
                card_text="United State of America"
              ></BoxProp>
            </div>
            <div className="col-lg-4 col-md-6">
              <BoxProp
                image={Image5}
                Card_title="California"
                card_text="United State of America"
              ></BoxProp>
            </div>
            <div className="col-lg-4 col-md-6">
              <BoxProp
                image={Image6}
                Card_title="Saintmartine Iceland"
                card_text="United State of America"
              ></BoxProp>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <BoxProp
                image={Image1}
                Card_title="California"
                card_text="United State of America"
              ></BoxProp>
            </div>
            <div className="col-lg-4 col-md-6">
              <BoxProp
                image={Image2}
                Card_title="Korola Megna"
                card_text="United State of America"
              ></BoxProp>
            </div>
            <div className="col-lg-4 col-md-6">
              <BoxProp
                image={Image3}
                Card_title="London"
                card_text="United State of America"
              ></BoxProp>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Multiple;
