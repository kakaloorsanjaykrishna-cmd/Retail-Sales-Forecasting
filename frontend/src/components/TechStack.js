"use client";

import {
  FaReact,
  FaPython,
  FaDatabase,
  FaBootstrap,
  FaServer,
  FaBrain
} from "react-icons/fa";

import { SiNextdotjs, SiFlask, SiMysql, SiScikitlearn } from "react-icons/si";

const technologies = [
  {
    icon: <SiNextdotjs size={45} />,
    name: "Next.js",
    color: "#000000",
  },
  {
    icon: <FaReact size={45} />,
    name: "React.js",
    color: "#61DAFB",
  },
  {
    icon: <FaPython size={45} />,
    name: "Python",
    color: "#3776AB",
  },
  {
    icon: <SiFlask size={45} />,
    name: "Flask",
    color: "#000000",
  },
  {
    icon: <SiMysql size={45} />,
    name: "MySQL",
    color: "#00758F",
  },
  {
    icon: <SiScikitlearn size={45} />,
    name: "Scikit-Learn",
    color: "#F7931E",
  },
  {
    icon: <FaBootstrap size={45} />,
    name: "Bootstrap",
    color: "#7952B3",
  },
  {
    icon: <FaBrain size={45} />,
    name: "Machine Learning",
    color: "#16A34A",
  },
];

export default function TechStack() {

  return (

    <section
      id="technology"
      className="py-5 bg-white"
    >

      <div className="container">

        <div className="text-center mb-5">

          <h2 className="fw-bold">

            Technology Stack

          </h2>

          <p className="text-muted">

            Modern technologies powering the Retail Sales Forecasting platform.

          </p>

        </div>

        <div className="row g-4">

          {technologies.map((tech, index) => (

            <div
              className="col-lg-3 col-md-4 col-sm-6"
              key={index}
            >

              <div className="card border-0 shadow-sm h-100 tech-card">

                <div className="card-body text-center p-4">

                  <div
                    style={{
                      color: tech.color
                    }}
                  >

                    {tech.icon}

                  </div>

                  <h5 className="mt-3">

                    {tech.name}

                  </h5>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}