import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks } from '../constants';
import { hasee, bwmap, worldmap } from '../assets';

const Hero = () => {
  return (
    <>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-screen">
        <img
          src={bwmap}
          alt="world map"
          className="w-full h-full sm:block hidden object-cover"
        />
      </div>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-screen">
        <img
          src={worldmap}
          alt="world map"
          className="w-full h-full sm:hidden block object-cover"
        />
      </div>
      <section
        className="relative flex sm:flex-row flex-col w-full h-screen mx-auto 
        sm:bg-hero bg-hero-mobile overflow-hidden">
        <div
          className={`absolute inset-0 sm:top-[250px] top-[150px] 
          lg:top-[150px] xl:top-[250px] ${styles.paddingX} 
          max-w-7xl mx-auto flex flex-row items-start
          justify-between gap-3`}>
          <div className="flex flex-col justify-center items-center mt-5 ml-3">
            <div className="w-5 h-5 rounded-full bg-[#0a0a0a] sm:hidden" />
            <div className="w-1 sm:h-80 h-40 bw-gradient sm:hidden" />
          </div>

          <div>
            <h1
              className={`${styles.heroHeadText} text-eerieBlack font-poppins uppercase`}>
              Hi, I'm{' '}
              <span
                className="sm:text-battleGray sm:text-[90px] 
                text-eerieBlack text-[50px] font-mova
                font-extrabold uppercase">
                Haseef Ahmed
              </span>
            </h1>
            <p className={`${styles.heroSubText} mt-2 text-eerieBlack`}>
              BSc (Hons) in Information Technology <br className="sm:block hidden" />
              Specialising in Cyber Security.
            </p>

            <div className="flex gap-5 mt-5">
              <a
                href="https://www.linkedin.com/in/haseef-ahmed-7a8458209/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="#333333"
                >
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.11 1 2.5 1s2.48 1.12 2.48 2.5zM.5 24h4V7H.5v17zM8 7h3.7v2.2h.1c.5-.9 1.7-2.2 3.6-2.2 3.8 0 4.5 2.5 4.5 5.8V24h-4v-8.3c0-2 0-4.7-2.8-4.7-2.8 0-3.2 2.2-3.2 4.5V24H8V7z" />
                </svg>
              </a>

              <a
                href="https://github.com/mn-haseef/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="#333333"
                >
                  <path d="M12 .5C5.73.5.5 5.73.5 12.02c0 5.1 3.3 9.42 7.87 10.96.58.1.78-.25.78-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.32-1.26-1.67-1.26-1.67-1.03-.7.08-.68.08-.68 1.13.08 1.73 1.15 1.73 1.15 1.01 1.72 2.65 1.22 3.3.94.1-.73.4-1.22.72-1.5-2.55-.3-5.23-1.28-5.23-5.72 0-1.26.45-2.3 1.18-3.1-.12-.3-.51-1.52.11-3.17 0 0 .96-.3 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.2-1.48 3.15-1.18 3.15-1.18.62 1.65.23 2.87.11 3.17.74.8 1.18 1.84 1.18 3.1 0 4.45-2.69 5.42-5.25 5.71.41.36.77 1.09.77 2.2 0 1.59-.01 2.87-.01 3.27 0 .31.2.67.79.56A10.5 10.5 0 0 0 23.5 12c0-6.29-5.23-11.5-11.5-11.5z" />
                </svg>
              </a>
              
            </div>


          </div>


          <div
            className="w-screen flex flex-col items-start 
            justify-center sm:-ml-[3rem] xxs:mt-4"></div>

          <div></div>
        </div>

        <div
          className="absolute xs:bottom-10 bottom-32 w-full 
          flex justify-center items-center">
          <a href="#about">
            <div
              className="w-[35px] h-[64px] rounded-3xl border-4 
            border-french border-dim flex
            justify-center items-start p-2">
              <motion.div
                animate={{
                  y: [0, 24, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
                className="w-3 h-3 rounded-full bg-taupe mb-1"
              />
            </div>
          </a>
        </div>

        {/* Your image comes here. Feel free to remove image if you don't plan to have one.*/}
        <div>
          <img
            className="absolute bottom-0 ml-[50vw] 
            lg:ml-[75vw] md:ml-[60vw] xmd:ml-[60vw] 2xl:ml-[83vw]
            sm:h-[90vh] md:h-[70vh] xl:h-[80vh]"
            src={hasee}
            alt="Haseef Ahmed"
          />
        </div>
      </section>
    </>
  );
};

export default Hero;
