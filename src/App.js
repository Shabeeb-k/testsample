import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import webIcon from './assets/website-content 1.png';
import seoIcon from './assets/Group 2.png';
import arvrIcon from './assets/Group 1.png';
import mobileIcon from './assets/Group 15.png';
import mobileImage from './assets/742795d59d3d2965ebbba04257ac6b2acec1a659.jpg';
import vectorIcon from './assets/seo-tag 1.png';
import websiteMockup from './assets/website-mockup-png-10 1.png';
import vrImage from './assets/d65fd3be5dfd30bcb9ec10b05c46cd8d34cdecd4.png';
import hyperGrid from './assets/HyperGrid.png';
import leotrippi from './assets/leotrippi.png';
import beneoshop from './assets/beneoshop.png';
import caspio from './assets/caspio.png';
import socialIcon1 from './assets/Vector (1).png';
import socialIcon2 from './assets/Vector (2).png';
import socialIcon3 from './assets/Vector (3).png';
import twitterIcon from './assets/twitter 1.png';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand" href="#">LOGO</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <a className="nav-link" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-black" href="#">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-black" href="#">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-black" href="#">Blog</a>
              </li>
              <li className="nav-item">
                <button className="btn btn-get-started">Contact us</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="hero-content-wrapper">
                <h1 className="hero-title">
                  Experienced <span className="highlight">mobile and web</span><br />
                  applications and website<br />
                  builders measuring.
                </h1>
                <p className="hero-description">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web<br />
                  applications and website builders measuring dozens of completed projects.<br />
                  We build and develop mobile applications for several top platforms,<br />
                  including Android & IOS.
                </p>
                <div className="hero-buttons">
                  <button className="btn btn-hero-primary">Contact us</button>
                  <button className="btn btn-hero-secondary">View more</button>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image">
                <svg width="400" height="400" viewBox="0 0 400 400">
                  <circle cx="200" cy="200" r="150" fill="#E0F2FE" opacity="0.5"/>
                  <rect x="150" y="150" width="100" height="150" fill="#0EA5E9" rx="8"/>
                  <circle cx="200" cy="120" r="40" fill="#FCD34D"/>
                  <path d="M 180 250 L 200 280 L 220 250" stroke="#334155" strokeWidth="3" fill="none"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="row g-4 justify-content-start">
            <div className="col-auto">
              <div className="feature-card feature-card-1">
                <img src={webIcon} alt="Web Application" className="feature-icon purple" />
                <div>
                  <h3 className="feature-title">Web Application</h3>
                  <p className="feature-description">
                    Lorem ipsum is simply
                  </p>
                </div>
              </div>
            </div>
            <div className="col-auto">
              <div className="feature-card feature-card-2">
                <img src={seoIcon} alt="SEO" className="feature-icon yellow" />
                <div>
                  <h3 className="feature-title">SEO</h3>
                  <p className="feature-description">
                    Lorem ipsum is simply
                  </p>
                </div>
              </div>
            </div>
            <div className="col-auto">
              <div className="feature-card feature-card-3">
                <img src={arvrIcon} alt="AR/VR Solutions" className="feature-icon blue" />
                <div>
                  <h3 className="feature-title">AR/VR Solutions</h3>
                  <p className="feature-description">
                    Lorem ipsum is simply
                  </p>
                </div>
              </div>
            </div>
            <div className="col-auto">
              <div className="feature-card feature-card-4">
                <img src={mobileIcon} alt="Mobile Applications" className="feature-icon red" />
                <div>
                  <h3 className="feature-title">Mobile Applications</h3>
                  <p className="feature-description">
                    Lorem ipsum is simply
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Text */}
      <section className="divider-section">
        <div className="container">
          <div className="divider-group">
            <h2 className="section-title">Lorem Ipsum is simply dummy text of the printing.</h2>
            <p className="text-muted">Lorem Ipsum is simply dummy text of the printing and typesetting industry.<br />Lorem ipsum has been the industry's</p>
          </div>
        </div>
      </section>

      {/* Content Section 1 */}
      <section className="content-section">
        <div className="container">
          <div className="row align-items-center position-relative">
            <div className="curved-line-wrapper">
              <svg viewBox="0 0 400 400" className="curved-line">
                <path d="M 50 50 Q 100 200 50 350" stroke="#C7C7C7" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
              </svg>
            </div>
            <div className="col-lg-6">
              <div className="content-left-wrapper">
                <div className="section-badge">
                  <img src={vectorIcon} alt="icon" className="badge-icon" />
                  <div className="badge-text">
                    <div className="badge-title">Lorem Ipsum is simply dummy text</div>
                    <div className="badge-subtitle">Lorem Ipsum is simply dummy text</div>
                  </div>
                </div>
                <div className="content-title-group">
                  <h2 className="section-title">
                    <span className="highlight">Lorem Ipsum</span> is simply dummy<br />
                    text of the printing.
                  </h2>
                </div>
                <p className="section-description">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="content-image">
                <img src={mobileImage} alt="Mobile Application" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section 2 */}
      <section className="content-section">
        <div className="container">
          <div className="content-section-2-wrapper">
            <div className="row align-items-center">
              <div className="col-lg-6 order-lg-2">
                <div className="content-right-wrapper">
                  <div className="section-badge">
                    <img src={vectorIcon} alt="icon" className="badge-icon" />
                    <div className="badge-text">
                      <div className="badge-title">Lorem Ipsum is simply dummy text</div>
                      <div className="badge-subtitle">Lorem Ipsum is simply dummy text</div>
                    </div>
                  </div>
                  <h2 className="section-title">
                    <span className="highlight">Lorem Ipsum</span> is simply dummy<br />
                    text of the printing.
                  </h2>
                  <p className="section-description">
                    KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
                  </p>
                </div>
              </div>
            <div className="col-lg-6 order-lg-1">
              <div className="content-image content-image-2">
                <img src={websiteMockup} alt="Website Mockup" />
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
      <section className="content-section content-section-3">
        <div className="container">
          <div className="content-section-3-wrapper">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="content-left-wrapper">
                  <div className="content-group-28">
                    <div className="section-badge">
                      <img src={vectorIcon} alt="icon" className="badge-icon" />
                      <div className="badge-text">
                        <div className="badge-title">Lorem Ipsum is simply dummy text</div>
                        <div className="badge-subtitle">Lorem Ipsum is simply dummy text</div>
                      </div>
                    </div>
                    <h2 className="section-title">
                      <span className="highlight">Lorem Ipsum</span> is simply dummy<br />
                      text of the printing.
                    </h2>
                    <p className="section-description">
                      KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="content-image content-image-3">
                  <img src={vrImage} alt="Technology" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="cta-card gray">
                <h3 className="cta-title">Lorem Ipsum is simply<br />dummy text.</h3>
                <p className="cta-description">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
                </p>
                <button className="btn btn-cta blue">View More</button>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="cta-card blue">
                <h3 className="cta-title">Lorem Ipsum is simply<br />dummy text.</h3>
                <p className="cta-description">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
                </p>
                <button className="btn btn-cta white">View More</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="partners-section">
        <div className="container">
          <h3 className="partners-title">You are in a good company.</h3>
          <div className="row align-items-center justify-content-center g-4">
            <div className="col-6 col-md-3 text-center">
              <div className="partner-logo">
                <img src={hyperGrid} alt="HyperGrid" />
              </div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="partner-logo">
                <img src={caspio} alt="Caspio" />
              </div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="partner-logo">
                <img src={beneoshop} alt="Beneoshop" />
              </div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="partner-logo">
                <img src={leotrippi} alt="Leotrippi" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <h3 className="newsletter-title">Lorem Ipsum is simply dummy<br />text of the printing.</h3>
          <form className="newsletter-form">
            <input type="email" className="newsletter-input" placeholder="Enter your email" />
            <button type="submit" className="btn btn-subscribe">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-3 footer-section">
              <h4 className="footer-logo">LOGO</h4>
              <p className="footer-text">Lorem ipsum is simply dummy text of the printing and typesetting industry.</p>
              <p className="footer-email">@Lorem</p>
            </div>
            <div className="col-md-3 footer-section">
              <h4 className="footer-title">About us</h4>
              <ul className="footer-links">
                <li><a href="#">Lorem</a></li>
                <li><a href="#">Portfolio</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact us</a></li>
              </ul>
            </div>
            <div className="col-md-3 footer-section">
              <h4 className="footer-title">Contact us</h4>
              <p className="footer-text">Lorem ipsum is simply dummy text of the printing and typesetting industry.</p>
              <p className="footer-phone">+908 89097 890</p>
            </div>
            <div className="col-md-3 footer-section">
              <div className="social-icons">
                <a href="#" className="social-icon">
                  <img src={socialIcon1} alt="Facebook" />
                </a>
                <a href="#" className="social-icon">
                  <img src={socialIcon2} alt="Instagram" />
                </a>
                <a href="#" className="social-icon">
                  <img src={twitterIcon} alt="Twitter" />
                </a>
                <a href="#" className="social-icon">
                  <img src={socialIcon3} alt="LinkedIn" />
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>Copyright © 2021 Lorem All rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
