import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="w">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand serif">
              <svg width="26" height="26" viewBox="0 0 30 30" aria-hidden="true">
                <circle cx="11" cy="15" r="9" fill="var(--mid)" />
                <circle cx="19" cy="15" r="9" fill="var(--tint)" fillOpacity="0.9" />
              </svg>
              Blood Link
            </div>
            <p>Connecting blood donors and families in Rahim Yar Khan, Sadikabad and Khanpur.</p>
          </div>
          <div className="footer-cols">
            <div>
              <h3>Quick links</h3>
              <Link to="/">Home</Link>
              <Link to="/#donors">Available donors</Link>
              <Link to="/become-donor">Become a donor</Link>
              <Link to="/contact">Contact us</Link>
            </div>
            <div>
              <h3>Support</h3>
              <Link to="/emergency">Emergency request</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/privacy">Privacy policy</Link>
              <Link to="/terms">Terms of service</Link>
            </div>
          </div>
        </div>
        <div className="copyright">
          &copy; {new Date().getFullYear()} Blood Link. All rights reserved.
          <Link to="/admin/login" className="admin-link">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
