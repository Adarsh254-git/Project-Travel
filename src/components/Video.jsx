import myvideo from "../Images/travel.mp4";
import Title from "../components/Title";
const Video = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <Title title="Enjoy Video"></Title>
        </div>
        <div className="row">
          <div className="col-12">
            <div class="video-section">
              <video width="100%" className="vid" controls>
                <source src={myvideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* <h2 class="vid-text">Enjoy Video</h2> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Video;
