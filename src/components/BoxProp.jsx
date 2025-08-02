import { Link } from "react-router-dom";
const Box_prop = (props) => {
  return (
    <>
      <div className="card">
        <img src={props.image} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{props.Card_title}</h5>
          <p className="card-text">{props.card_text}</p>
          <div className="rating_days d-flex justify-content-between">
            <span className="d-flex justify-content-center align-items-center">
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <Link className="review">(20 Review)</Link>
            </span>
            <div className="days">
              <i className="fa-solid fa-clock"></i>
              <Link className="review">5 Days</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Box_prop;
