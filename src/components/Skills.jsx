import React from "react";
import skills from "./data/skills.json";

const Skills = () => {
  return (
    <>
      <div className="container-fluid skills" id="skills">
        <h1 className="w-50 mt-4 text-center">SKILLS</h1>

        <div className="items" >

          {skills.map((data) => (
            <>
              <div className="item"  key={data.id} 
                  data-aos="flip-left"  data-aos-duration="1000">
                    
                <img src={`/assets/${data.imageSrc}`} alt="" className="img-fluid" />
                <h3>{data.title}</h3>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default Skills;