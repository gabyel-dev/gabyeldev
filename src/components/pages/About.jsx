import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faPaintBrush,
  faMobileScreenButton,
} from "@fortawesome/free-solid-svg-icons";
import Skew from "../skewBG";
import {
  faNodeJs,
  faJs,
  faReact,
  faNode,
} from "@fortawesome/free-brands-svg-icons";

const code = <FontAwesomeIcon icon={faCode} />;
const js = <FontAwesomeIcon icon={faMobileScreenButton} />;
const server = <FontAwesomeIcon icon={faPaintBrush} />;

const react = <FontAwesomeIcon icon={faReact} />;
const nodeJS = <FontAwesomeIcon icon={faNode} />;
const py = <FontAwesomeIcon icon={faJs} />;

export default function About() {
  return (
    <div className="__about__ w-full h-fit py-10 pt-40 md:pt-10 overflow-x-hidden">
      <h1 className="mont text-center text-[var(--blue)] font-black text-[28px] pb-10">
        What I can do
      </h1>
      <div className="flex flex-col items-center justify-center gap-4 md:flex md:flex-row md:flex-wrap lg:flex-nowrap md:gap-[3vw] lg:justify-between pb-6">
        <div className="py-[20px] px-[30px] rounded-lg shadow-black/7 shadow-lg flex flex-col justify-evenly items-center text-center h-76 w-77 md:w-[35vw] md:min-w-60 md:max-w-77 bg-[var(--bg)] hover:-translate-y-4 duration-400">
          <div className="linear-gradient rounded-full p-[30px] text-[30px] w-[100px] h-[100px] text-[var(--bg)] flex items-center justify-center ">
            {code}
          </div>
          <h1 className="mont text-[var(--blue)] text-xl">Web Development</h1>
          <p className="karla text-[0.9em]">
            Custom website development using the latest technologies and
            frameworks to create fast and responsive.
          </p>
        </div>

        <div className="py-[20px] px-[30px] rounded-lg shadow-black/7 shadow-lg flex flex-col justify-evenly items-center text-center w-77 md:w-[35vw] md:min-w-60 md:max-w-77 h-76 bg-[var(--bg)] hover:-translate-y-4 duration-400">
          <div className="linear-gradient rounded-full p-[30px] text-[30px] w-[100px] h-[100px] text-[var(--bg)] flex items-center justify-center ">
            {js}
          </div>
          <h1 className="mont text-[var(--blue)] text-xl">Responsive Design</h1>
          <p className="karla text-[0.9em]">
            Mobile-first approach to ensure your website looks and functions
            perfectly on all devices and screen sizes.
          </p>
        </div>

        <div className="py-[20px] px-[30px] rounded-lg shadow-black/7 shadow-lg flex flex-col justify-evenly items-center text-center w-77 md:w-[35vw] md:min-w-60 md:max-w-77 h-76 bg-[var(--bg)] hover:-translate-y-4 duration-400">
          <div className="linear-gradient rounded-full p-[30px] text-[30px] w-[100px] h-[100px] text-[var(--bg)] flex items-center justify-center ">
            {server}
          </div>
          <h1 className="mont text-[var(--blue)] text-xl">UI/UX Design</h1>
          <p className="karla text-[0.9em]">
            User-centered design that focuses on creating intuitive interfaces
            and seamless user experiences.
          </p>
        </div>
      </div>

      <div className="pt-20 flex flex-col justify-center items-center">
        <Skew />
        <h1 className="mont text-center text-[var(--blue)] font-black text-[28px] pb-7">
          About me
        </h1>
        <img
          src="/profile_picture.webp"
          alt="Profile"
          className="__profile__ rounded-full border-6 border-[var(--bg)] w-60 h-60 md:w-70 md:h-70"
        />
      </div>

      {/* techstack */}
      <div className="__skills__ flex flex-col pt-220 md:pt-120">
        <h1 className="mont text-center text-[var(--blue)] font-black text-[28px] pb-10 md:pb-20">
          My Skillsets
        </h1>

        <div className="flex justify-between md:justify-between lg:gap-[10vw]">
          <div className="text-6xl md:text-8xl text-[var(--black)] ">
            {react}
          </div>

          <div className="text-6xl md:text-8xl text-[var(--black)] ">
            {nodeJS}
          </div>

          <svg
            viewBox="0 0 128 128"
            className="md:w-[6rem] md:h-[6rem] w-[3rem] h-[3rem]"
          >
            <path d="M126.67 98.44c-4.56 1.16-7.38.05-9.91-3.75-5.68-8.51-11.95-16.63-18-24.9-.78-1.07-1.59-2.12-2.6-3.45C89 76 81.85 85.2 75.14 94.77c-2.4 3.42-4.92 4.91-9.4 3.7l26.92-36.13L67.6 29.71c4.31-.84 7.29-.41 9.93 3.45 5.83 8.52 12.26 16.63 18.67 25.21 6.45-8.55 12.8-16.67 18.8-25.11 2.41-3.42 5-4.72 9.33-3.46-3.28 4.35-6.49 8.63-9.72 12.88-4.36 5.73-8.64 11.53-13.16 17.14-1.61 2-1.35 3.3.09 5.19C109.9 76 118.16 87.1 126.67 98.44zM1.33 61.74c.72-3.61 1.2-7.29 2.2-10.83 6-21.43 30.6-30.34 47.5-17.06C60.93 41.64 63.39 52.62 62.9 65H7.1c-.84 22.21 15.15 35.62 35.53 28.78 7.15-2.4 11.36-8 13.47-15 1.07-3.51 2.84-4.06 6.14-3.06-1.69 8.76-5.52 16.08-13.52 20.66-12 6.86-29.13 4.64-38.14-4.89C5.26 85.89 3 78.92 2 71.39c-.15-1.2-.46-2.38-.7-3.57q.03-3.04.03-6.08zm5.87-1.49h50.43c-.33-16.06-10.33-27.47-24-27.57-15-.12-25.78 11.02-26.43 27.57z"></path>
          </svg>

          <div className="">
            <img
              src="/sql.webp"
              alt="postgreSQL Logo"
              className="md:w-[8rem] md:h-[8rem] w-[5rem] h-[5rem]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
