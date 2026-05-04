import React from 'react';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">Laurel Almacén Natural</h3>
          <p className="footer-text">Productos orgánicos y naturales para una vida saludable.</p>
        </div>
        <div className="footer-section">
          <h4 className="footer-subtitle">Redes Sociales</h4>
          <div className="footer-social">
            <a href="https://www.instagram.com/laurelalmacenatural/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <FaInstagram className="footer-icon" /> Instagram
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <FaFacebook className="footer-icon" /> Facebook
            </a>
            <a href="https://wa.me/5491112345678" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <FaWhatsapp className="footer-icon" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-section">
          <h4 className="footer-subtitle">Contacto</h4>
          <p className="footer-text">📍 Dirección: Tomás Thomas 490, M5570 San Martín, Mendoza</p>
          <p className="footer-text">📧 Email: info@laurel.com.ar</p>
          <p className="footer-text">📞 Teléfono: 261 215-1385</p>
        </div>
      </div>
      <div className="footer-copyright">
        <p>© 2026 Laurel Almacén Natural. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;