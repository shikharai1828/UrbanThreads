import React from "react";
import Image1 from "../Collection_One/Image1.png";
import Image2 from "../Collection_One/Image2.png";
import Image3 from "../Collection_One/Image3.png";
import "../Collection_One/Collection1.css";

const collections = [
  { img: Image1, name: "Streetwear Collection" },
  { img: Image2, name: "Striped Tshirts" },
  { img: Image3, name: "Round Neck Tshirts" },
];

const Collection1 = () => {
  return (
    <>
      <div className="container my-5">
        <div className="row g-4">
          {collections.map((item, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div
                className="position-relative overflow-hidden shadow-sm"
                style={{ height: "370px" }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-100 h-100 object-fit-cover"
                />
                <div className="collection-name-overlay">{item.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Collection1;
