import { useState } from "react";
import { PiGraduationCapDuotone } from "react-icons/pi";
import { BsDashLg } from "react-icons/bs";
import { SlBadge } from "react-icons/sl";
import Experience from "./Experience";
import Education from "./Education";

const SELECTED_OPTION = {
  EXPEERIENCE: "experience",
  EDUCATION: "education",
};

function About() {
  const [selected, setSelected] = useState(SELECTED_OPTION.EXPEERIENCE);

  return (
    <section
      name="about"
      className="max-w-5xl px-6 md:px-6 py-2 md:py-4 mx-auto  mt-2 md:mt-6 min-h-screen"
      id="about_page"
    >
      <div className="font-Poppins text-center">
        <p className="text-sm  md:text-base lg:text-lg flex text-center items-center  justify-center text-gray-400  dark:text-gray-200">
          <BsDashLg className="text-gray-400 text-2xl dark:text-gray-300" /> Get
          to Know more
        </p>
        <h2 className="page-title">About Me</h2>
        <p className="text-sm xs:text-base md:text-lg lg:text-xl  xm:leading-6  md:leading-10 text-center pt-4 text-gray-600  dark:text-gray-200">
          I’m a passionate mobile and front-end engineer, dedicated to turning
          ideas into elegant, maintainable code. With a deep appreciation for
          design and usability, I aim to deliver digital experiences that feel
          intuitive and efficient. Over the years, I’ve worked across mobile,
          web, and system-level stack layers bridging UI, server logic, and
          infrastructure. I’m always exploring new tools, refining performance,
          and raising the bar on user experience. When I’m not coding, I love
          learning about distributed systems, exploring UI/UX trends, and
          contributing to open-source communities. <br /> #MobileDev 📱✨
          #FrontEndWizard 🖥️
        </p>
      </div>
      <div className="mt-10 flex flex-row mx-auto justify-center">
        <button
          className={
            selected === SELECTED_OPTION.EXPEERIENCE
              ? "btn-select btn-active"
              : "btn-select btn-inActive"
          }
          onClick={() => setSelected(SELECTED_OPTION.EXPEERIENCE)}
        >
          Experience{" "}
          <span className="px-2">
            {" "}
            <SlBadge />{" "}
          </span>
        </button>
        <button
          className={
            selected === SELECTED_OPTION.EDUCATION
              ? "btn-select  btn-active"
              : "btn-select btn-inActive"
          }
          onClick={() => setSelected(SELECTED_OPTION.EDUCATION)}
        >
          Education{" "}
          <span className="px-2">
            <PiGraduationCapDuotone />
          </span>
        </button>
      </div>
      <div>
        {selected === SELECTED_OPTION.EXPEERIENCE ? (
          <Experience />
        ) : (
          <Education />
        )}
      </div>
    </section>
  );
}

export default About;
