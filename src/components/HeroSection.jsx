const HeroSection = (props) => {
  return (
    <section className={props.cname}>
      <div className="hero-content">
        <h1 className="hero-section-heading">{props.heading}</h1>
        <p className="hero-section-paragraph">{props.paragraph}</p>
      </div>
    </section>
  );
};

export default HeroSection;
