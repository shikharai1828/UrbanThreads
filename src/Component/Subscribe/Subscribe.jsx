import React from "react";
import "../Subscribe/Subscribe.css";

function Subscribe() {
  return (
    <div className="subscribe-section py-5 bg-light text-center">
      <div className="container">
        <h3 className="mb-3 fw-bold">
          Subscribe to get updates on exciting offers & deals
        </h3>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="input-group">
              <input
                type="email"
                name="user_email"
                className="form-control"
                placeholder="Enter your Email"
              />
              <button className="btn btn-primary d-flex justify-content-center">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Subscribe;
