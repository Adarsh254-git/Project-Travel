import RecentCard from "./RecentCard";
import Title from "./Title";
import Image1 from "../Images/recent1.png.webp";
import Image2 from "../Images/Recent2.webp";
import Image3 from "../Images/recent3.png.webp";
const RecentTrip = () => {
  return (
    <>
      <div className="trip_section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <Title title="Recent Trips"></Title>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <RecentCard
                date="Oct 12,2025"
                title="Journeys Are Best Measured In New Friends"
                image={Image1}
              ></RecentCard>
            </div>
            <div className="col-lg-4 col-md-6">
              <RecentCard
                date="Oct 12,2025"
                title="Journeys Are Best Measured In New Friends"
                image={Image2}
              ></RecentCard>
            </div>
            <div className="col-lg-4 col-md-6">
              <RecentCard
                date="Oct 12,2025"
                title="Journeys Are Best Measured In New Friends"
                image={Image3}
              ></RecentCard>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default RecentTrip;
