const OnlyImage = (props) => {
  return (
    <>
      <div className="card">
        <div className="thumb">
          <img src={props.image} className="card-img-top" alt="..." />
        </div>
        <div className="content">
          <p className=" para d-flex align-items-center">
            {props.place}
            <span className="visit-times">{props.times}</span>
          </p>
        </div>
      </div>
    </>
  );
};
export default OnlyImage;
