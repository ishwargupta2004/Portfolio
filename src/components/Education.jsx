import React from "react";
import edu from "./data/education.json";

const Education = () => {
  return (
    <>
      <div className="container-fluid edu" id="education">
        <h1 className="w-50 text-center"> Education </h1>

        {edu.map((dat) => (
          <div key={dat.id} className="rounded-3 mx-auto my-5 education"
          data-aos="zoom-in"
        data-aos-duration="1000" >

            <div className="start ">
              <img
                src={`/assets/${dat.imageSrc}`}
                alt=""
                className="img-fluid "
              />
            </div>

            <div className="end">
              <h2> {dat.class} </h2>

              <h4>
                <span style={{ color: "yellow" }}>{dat.organisation} </span>{" "}
                {" , "}
                <span style={{ color: "yellow" }}>{dat.location}</span>
                <br />
                <span style={{ color: "yellow" }}>{dat.Branch} </span>
                <span style={{ color: "yellow" }}>{dat.percentage} </span>
                <h5>
                  {" "}
                  <span style={{ color: "yellowgreen" }}>
                    {" "}
                    {dat.Year}{" "}
                  </span>{" "}
                </h5>
              </h4>
            </div>
          </div>
        ))}

        {/* container */}
      </div>
    </>
  );
};

export default Education;
