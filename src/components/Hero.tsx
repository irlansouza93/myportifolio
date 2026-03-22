import { motion } from 'framer-motion';

export default function Hero() {
  const PHOTO_DELAY = 0.95; 
  const NAME_DELAY = 1.35;
  const SOCIAL_DELAY = 1.85;

  return (
    <section id="home" className="hero">
      <div className="hero__inner-container">
        <div className="hero__content-wrapper">
          <motion.div
            className="hero__avatar-container"
            initial={{ opacity: 0, y: 64, scale: 0.75 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.8, 
              delay: PHOTO_DELAY,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            <img
              alt="Irlan Souza - Desenvolvedor FullStack"
              loading="lazy"
              width="864"
              height="1184"
              className="hero__avatar-img"
              style={{
                color: 'transparent',
                backgroundSize: 'cover',
                backgroundPosition: '50% 50%',
                backgroundRepeat: 'no-repeat',
              }}
              src="/imagens/Gemini_Generated_Image_q29kfxq29kfxq29k.png"
            />
          </motion.div>
          <div className="hero__left-content">
            <h1 className="hero__title">
              <div className="hero__title-line">
                <motion.span
                  className="hero__title--main"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: NAME_DELAY }}
                >
                  Irlan
                </motion.span>
                &nbsp;
                <motion.span
                  className="hero__title--main"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: NAME_DELAY + 0.1 }}
                >
                  Souza
                </motion.span>
              </div>
              <div className="hero__title-line">
                <motion.span
                  className="hero__title--sub"
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: NAME_DELAY + 0.2 }}
                >
                  Desenvolvedor
                </motion.span>
              </div>
              <div className="hero__title-line">
                <motion.span
                  className="hero__title--sub hero__title--fullstack"
                  initial={{ opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: NAME_DELAY + 0.3 }}
                >
                  FullStack
                </motion.span>
                <motion.span
                  className="hero__title--dot"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: NAME_DELAY + 0.4 }}
                >
                  .
                </motion.span>
              </div>
            </h1>
            <div className="side-links">
              <motion.span
                className="side-links__bar"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: '6rem', opacity: 1 }}
                transition={{ duration: 0.5, delay: SOCIAL_DELAY }}
              ></motion.span>
              <ul className="side-links__list">
                <motion.li 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: SOCIAL_DELAY + 0.2 }}
                >
                  <a
                    className="side-links__link"
                    href="mailto:irlansouza193@gmail.com"
                    rel="noreferrer"
                    target="_self"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100"
                      height="100"
                      viewBox="0 49.4 512 399.42"
                      className="side-links__icon"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <g fill="none" fillRule="evenodd">
                        <g fillRule="nonzero">
                          <path
                            fill="#4285f4"
                            d="M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"
                          ></path>
                          <path
                            fill="#34a853"
                            d="M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"
                          ></path>
                          <path
                            fill="#fbbc04"
                            d="M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"
                          ></path>
                        </g>
                        <path
                          fill="#ea4335"
                          d="M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"
                        ></path>
                        <path
                          fill="#c5221f"
                          fillRule="nonzero"
                          d="M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"
                        ></path>
                      </g>
                    </svg>
                  </a>
                </motion.li>
                <motion.li 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: SOCIAL_DELAY + 0.3 }}
                >
                  <a
                    className="side-links__link"
                    href="https://www.linkedin.com/in/irlan-souza-b0427b3b8"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100"
                      height="100"
                      viewBox="0 0 256 256"
                      className="side-links__icon"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <g fill="none">
                        <path
                          fill="#069"
                          d="M0 18.338C0 8.216 8.474 0 18.92 0h218.16C247.53 0 256 8.216 256 18.338v219.327C256 247.79 247.53 256 237.08 256H18.92C8.475 256 0 247.791 0 237.668V18.335z"
                        ></path>
                        <path
                          className="linkedin-letters"
                          fill="#fff"
                          d="M77.796 214.238V98.986H39.488v115.252H77.8zM58.65 83.253c13.356 0 21.671-8.85 21.671-19.91-.25-11.312-8.315-19.915-21.417-19.915-13.111 0-21.674 8.603-21.674 19.914 0 11.06 8.312 19.91 21.169 19.91h.248zM99 214.238h38.305v-64.355c0-3.44.25-6.889 1.262-9.346 2.768-6.885 9.071-14.012 19.656-14.012 13.858 0 19.405 10.568 19.405 26.063v61.65h38.304v-66.082c0-35.399-18.896-51.872-44.099-51.872-20.663 0-29.738 11.549-34.78 19.415h.255V98.99H99.002c.5 10.812-.003 115.252-.003 115.252z"
                        ></path>
                      </g>
                    </svg>
                  </a>
                </motion.li>
                <motion.li 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: SOCIAL_DELAY + 0.4 }}
                >
                  <a
                    className="side-links__link"
                    href="https://github.com/irlansouza93"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100"
                      height="100"
                      viewBox="0 0 256 249"
                      className="side-links__icon"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <g fill="#161614">
                        <path d="M127.505 0C57.095 0 0 57.085 0 127.505c0 56.336 36.534 104.13 87.196 120.99 6.372 1.18 8.712-2.766 8.712-6.134 0-3.04-.119-13.085-.173-23.739-35.473 7.713-42.958-15.044-42.958-15.044-5.8-14.738-14.157-18.656-14.157-18.656-11.568-7.914.872-7.752.872-7.752 12.804.9 19.546 13.14 19.546 13.14 11.372 19.493 29.828 13.857 37.104 10.6 1.144-8.242 4.449-13.866 8.095-17.05-28.32-3.225-58.092-14.158-58.092-63.014 0-13.92 4.981-25.295 13.138-34.224-1.324-3.212-5.688-16.18 1.235-33.743 0 0 10.707-3.427 35.073 13.07 10.17-2.826 21.078-4.242 31.914-4.29 10.836.048 21.752 1.464 31.942 4.29 24.337-16.497 35.029-13.07 35.029-13.07 6.94 17.563 2.574 30.531 1.25 33.743 8.175 8.929 13.122 20.303 13.122 34.224 0 48.972-29.828 59.756-58.22 62.912 4.573 3.957 8.648 11.717 8.648 23.612 0 17.06-.148 30.791-.148 34.991 0 3.393 2.295 7.369 8.759 6.117 50.634-16.879 87.122-64.656 87.122-120.973C255.009 57.085 197.922 0 127.505 0"></path>
                        <path d="M47.755 181.634c-.28.633-1.278.823-2.185.389-.925-.416-1.445-1.28-1.145-1.916.275-.652 1.273-.834 2.196-.396.927.415 1.455 1.287 1.134 1.923m6.272 5.596c-.608.564-1.797.302-2.604-.589-.834-.889-.99-2.077-.373-2.65.627-.563 1.78-.3 2.616.59.834.899.996 2.08.36 2.65m4.304 7.159c-.782.543-2.06.034-2.849-1.1-.781-1.133-.781-2.493.017-3.038.792-.545 2.05-.055 2.85 1.07.78 1.153.78 2.513-.019 3.069m7.277 8.292c-.699.77-2.187.564-3.277-.488-1.114-1.028-1.425-2.487-.724-3.258.707-.772 2.204-.555 3.302.488 1.107 1.026 1.445 2.496.7 3.258m9.403 2.8c-.307.998-1.741 1.452-3.185 1.028-1.442-.437-2.386-1.607-2.095-2.616.3-1.005 1.74-1.478 3.195-1.024 1.44.435 2.386 1.596 2.086 2.612m10.703 1.187c.036 1.052-1.189 1.924-2.705 1.943-1.525.033-2.758-.818-2.774-1.852 0-1.062 1.197-1.926 2.721-1.951 1.516-.03 2.758.815 2.758 1.86m10.514-.403c.182 1.026-.872 2.08-2.377 2.36-1.48.27-2.85-.363-3.039-1.38-.184-1.052.89-2.105 2.367-2.378 1.508-.262 2.857.355 3.049 1.398"></path>
                      </g>
                    </svg>
                  </a>
                </motion.li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
