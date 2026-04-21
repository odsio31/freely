import '../styles/home-footer.css';

export default function HomeFooter() {
  return (
    <footer className="home-footer">
      <div className="home-footer-shell">
        <div className="home-footer-brand">
          <img
            src="/images/freely-removebg-preview (1) (1).png"
            className="home-footer-logo"
            alt="Freely"
          />
          <p>
            Freely is an Algerian freelance platform connecting skilled professionals
            with clients who need high-quality digital services. We focus on trusted
            collaboration, transparent workflows, and professional project delivery.
          </p>
          <div className="home-footer-socials">
            <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook" /></a>
            <a href="#" aria-label="X"><i className="fa-brands fa-x-twitter" /></a>
            <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
            <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin" /></a>
          </div>
        </div>

        <div className="home-footer-links">
          <h3>Company</h3>
          <a href="/about">About Us</a>
          <a href="/careers">Careers</a>
          <a href="/press">Press</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="home-footer-links">
          <h3>Resources</h3>
          <a href="/help">Help and Support</a>
          <a href="/faq">FAQ</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
        </div>

        <div className="home-footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Get product updates, feature releases, and platform news.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
          <div className="home-footer-contact">
            <span>Oran, Algeria</span>
            <a href="mailto:email@example.com">email@example.com</a>
            <span>+213 123 456 789</span>
          </div>
        </div>
      </div>

      <div className="home-footer-bottom">
        <p>Freely © 2026 - All Rights Reserved</p>
      </div>
    </footer>
  );
}
