import React from 'react';
import '../assets/styles/Contacto.css';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

function Contacto() {
  return (
    <section id="contacto">
      <h2>Contacto</h2>
      <ul className="contact-list">
        
        <li>
          <FaLinkedin className="contact-icon" />
          <span>LinkedIn:</span>
          <a href="https://www.linkedin.com/in/hernan-rodrigues-neves-03093834a/" target="_blank" rel="noopener noreferrer">
            Perfil de LinkedIn
          </a>
        </li>
        <li>
          <FaGithub className="contact-icon" />
          <span>GitHub:</span>
          <a href="https://github.com/hernanrnneves" target="_blank" rel="noopener noreferrer">
            Perfil de GitHub
          </a>
        </li>
        <li>
          <FaEnvelope className="contact-icon" />
          <span>Email:</span>
          <span className="plain-email">hernan7.hrn@gmail.com</span>
        </li>
      </ul>
    </section>
  );
}
export default Contacto;