const RecentCard = (props) => {
  return (
    <>
      <div className="card">
        <img src={props.image} className="card-img-top" alt="..." />
        <div className="card-body">
          <span className="card-date">{props.date}</span>
          <h5 className="card-title">{props.title}</h5>
        </div>
      </div>
    </>
  );
};
export default RecentCard;
