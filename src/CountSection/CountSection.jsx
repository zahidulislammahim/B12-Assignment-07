import React from "react";
import bg2 from "../assets/bg1.png";
import bg1 from "../assets/bg2.png";
const CountSection = ({resolvedCount, progressCount}) => {
  // console.log(selectCount.length, resolvedCount.length)
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto my-12 text-center text-white text-2xl">
      <div className="progressBg py-10 md:py-20 relative overflow-hidden mx-4 md:mx-0">
        <img
          alt=""
          className="absolute left-0 top-0  object-contain w-[50%]"
          src={bg2}
        ></img>
        <img
          alt=""
          className="absolute right-0 top-0 object-contain w-[50%]"
          src={bg1}
        ></img>
        <h4>In-Progress</h4>
        <h2 className="font-semibold text-3xl">{progressCount}</h2>
      </div>
      <div className="resolvedBg py-10 md:py-20 relative overflow-hidden  mx-4 md:mx-0">
        <img
          alt=""
          className="absolute left-0 top-0 object-contain w-[50%]"
          src={bg2}
        ></img>
        <img
          alt=""
          className="absolute right-0 top-0 object-contain w-[50%]"
          src={bg1}
        ></img>
        <h4>Resolved</h4>
        <h2 className="font-semibold text-3xl">{resolvedCount}</h2>
      </div>
    </div>
  );
};

export default CountSection;
