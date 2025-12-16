import React from "react";
import project from "./data/projects.json";

const Projects = () => {
  return (
    <>
      <div className="container-fluid projects" id="projects">
        <h1 className="w-50 mt-4 text-center">Projects</h1>

        <div className="row justify-content-center align-content-center">
          {project.map((data) => (
            <>
              <div
                key={data.id} className="my-4 col-sm-6 col-md-4 col-lg-3 mx-4">
                <div  className="card bg-dark text-light"
                        data-aos="flip-right"  data-aos-duration="1000">

                  <div className="img d-flex justify-content-center align-content-center p-3">
                    <img  src={data.imageSrc}  className="card-img-top img-fluid"  alt="..."/>
                  </div>

                  <div className="card-body text-center">
                    <h5 className="card-title">{data.title}</h5>
                    <p className="card-text">{data.description}</p>
                    <a href={data.demo} className="btn btn-primary mx-3">
                      Demo
                    </a>
                    <a href={data.source} className="btn btn-warning">
                      Code
                    </a>
                  </div>

                </div>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;