import img1 from "../Images/recent1.png.webp";
import img2 from "../Images/Recent2.webp";
import img3 from "../Images/recent3.png.webp";
import OnlyImage from "./OnlyImage";
const Story = () => {
  return (
    <>
      <div className="story-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="story-heading">
                <h3>Our Story</h3>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="story-info">
                <p>
                  Consulting represents success at realizing the company is
                  going in the wrong direction. The only time the company fails
                  is when it is not possible to do a turnaround anymore. We help
                  companies pivot into more profitable directions where they can
                  expand and grow. It is inevitable that companies will end up
                  making a few mistakes; we help them correct these mistakes.
                </p>
                <p>
                  Consulting represents success at realizing the company is
                  going in the wrong direction. The only time the company fails
                  is when it is not possible to do a turnaround anymore. We help
                  companies pivot into more profitable directions where they can
                  expand and grow. It is inevitable that companies will end up
                  making a few mistakes; we help them correct these mistakes.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="story-thumb">
          <div className="container">
            <div className="row">
              <div className="col-4">
                <div className="story-image">
                  <img src={img1} alt="" />
                </div>
              </div>
              <div className="col-4">
                <div className="story-image">
                  <img src={img2} alt="" />
                </div>
              </div>
              <div className="col-4">
                <div className="story-image">
                  <img src={img3} alt="" />
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-4"></div>
              <div className="col-lg-4 col-md-4"></div>
              <div className="col-lg-4 col-md-4"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Story;
