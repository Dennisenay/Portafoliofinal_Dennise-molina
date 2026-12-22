import mail from '../../assets/mail.svg'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="container" id="contact">
      <div className="footer">
        <h2 className="footer__title">Contáctame</h2>
        <div className="footer__icons">
          <a href="#" className="fab fa-facebook" aria-label="Facebook"></a>
          <a href="#" className="fab fa-x-twitter" aria-label="X"></a>
          <a href="#" className="fab fa-github" aria-label="GitHub"></a>
          <a href="#" className="fab fa-whatsapp" aria-label="WhatsApp"></a>
          <a href="#" className="fab fa-linkedin" aria-label="LinkedIn"></a>
        </div>
        <p><a href="mailto:dennise.molina@epn.edu.ec">dennise.molina@epn.edu.ec</a></p>
        <p className="footer__copy">Derechos reservados &copy; Dennise Molina</p>
      </div>
      <figure className="footer__img">
        <img src={mail} className="footer__picture" alt="contactme" />
      </figure>
    </footer>
  )
}

export default Footer
