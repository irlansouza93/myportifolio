export default function Contact() {
  return (
    <section id="contact" className="contact">
        <div className="contact__inner-container">
          <div className="contact__title-box">
            <h2 className="contact__title">
              Vamos trabalhar juntos?<br />entre em contato.
            </h2>
          </div>
          <div className="contact__card">
            <form className="contact__form">
              <div className="contact__field">
                <input placeholder="Nome" className="contact__input" name="name" />
              </div>
              <div className="contact__field">
                <input
                  type="email"
                  placeholder="E-mail"
                  className="contact__input"
                  name="email"
                />
              </div>
              <div className="contact__field">
                <textarea
                  placeholder="Mensagem"
                  maxLength={500}
                  className="contact__textarea"
                  name="message"
                ></textarea>
                <div className="contact__footer">
                  <span></span
                  ><span className="contact__counter">0/500</span>
                </div>
              </div>
              <button className="btn contact__button">
                Enviar mensagem<svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  height="18"
                  width="18"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>
  );
}
