const Title = (props) => {
  return (
    <>
      <div className="title_all">
        <h3 className="bg-title">{props.title}</h3>
        <p className="bg-text">{props.text}</p>
      </div>
    </>
  );
};
export default Title;
