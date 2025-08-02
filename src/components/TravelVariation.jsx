import img7 from "../Images/hotel.svg";
import img8 from "../Images/train.svg";
import img9 from "../Images/earth.svg";
const TravelVariation = () => {
  return (
    <>
      <div className="travel_variation_area">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="travel-variation-image">
                <div className="image-section">
                  <img src={img7} alt="" />
                </div>
                <div className="text-section text-center p-4">
                  <h3>Travel Guide</h3>
                  <p>
                    A wonderful serenity has taken to the possession of my
                    entire soul.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="travel-variation-image">
                <div className="image-section">
                  <img src={img8} alt="" />
                </div>
                <div className="text-section text-center p-4">
                  <h3>Comfortable Journey</h3>
                  <p>
                    A wonderful serenity has taken to the possession of my
                    entire soul.
                  </p>
                </div>
              </div>
            </div>
            <div class="col-lg-4 col-md-6">
              <div className="travel-variation-image">
                <div className="image-section">
                  <img src={img9} alt="" />
                </div>
                <div className="text-section text-center p-4">
                  <h3>Luxuries Hotel</h3>
                  <p>
                    A wonderful serenity has taken to the possession of my
                    entire soul.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default TravelVariation;
