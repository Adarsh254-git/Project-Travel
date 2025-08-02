const WhereToGo = () => {
  return (
    <>
      <div className="where-togo-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-3">
              <div className="form-area">
                <h3>Where you want to go?</h3>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="search_wrap">
                <form className="search_form" action="#">
                  <div className="input_field">
                    <input type="text" placeholder="Where to go?" />
                  </div>
                  <div className="input_field">
                    <input type="date" placeholder="Date" />
                  </div>
                  <div className="input_field">
                    <input type="text" placeholder="Travel Type" />
                  </div>
                  <div class="search_btn">
                    <button class="boxed-btn4 " type="submit">
                      Search
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default WhereToGo;
