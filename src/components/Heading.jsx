const Heading = (props) => {
  return (
    <>
      <div className="heading_all">
        <h3 className="bg-heading">{props.title}</h3>
        <p className="bg-cap">{props.text}</p>
      </div>
    </>
  );
};
export default Heading;
