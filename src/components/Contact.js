import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <p>Feel free to connect with me</p>

      <div className="contact-icons">
        <a href="keertikushwaha16@gmail.com">
          <MdEmail />
        </a>

        <a href="https://github.com/KeertiKK01" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="https://www.linkedin.com/in/keerti-kushwaha-522428277/" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
      </div>
    </section>
  );
}

export default Contact;

