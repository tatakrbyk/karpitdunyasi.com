import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="main-header">
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <span><i className="fas fa-phone"></i> +90 542 824 28 45</span>
              <span><i className="fas fa-phone"></i> +90 543 486 67 14</span>
              <span><i className="fas fa-envelope"></i> karpitdunyasi@gmail.com</span>
            </div>
            <div className="social-links">
              <a href="https://www.facebook.com/karpitdunyasi" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/karpitdunyasi/" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://tr.linkedin.com/company/karpitdunyasi" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://wa.me/905434866714" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="container main-nav-container">
        <div className="logo">
          <Link href="/">
            <img src="/images/KD_Logo.png" alt="Karpit Dünyası Logo" />
          </Link>
        </div>
        <nav className={`main-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul>
            <li><Link href="/">ANA SAYFA</Link></li>
            <li><Link href="/about">KURUMSAL</Link></li>
            <li><Link href="/products">ÜRÜNLERİMİZ</Link></li>
            <li><Link href="/contact">İLETİŞİM</Link></li>
          </ul>
        </nav>
        <div className="search-and-lang">
          <div className="search-box">
            <input type="text" placeholder="Ara..." />
            <button><i className="fas fa-search"></i></button>
          </div>
          <div className="language-selector">
            <select>
              <option value="tr">TR</option>
              <option value="en">EN</option>
            </select>
          </div>
          <button 
            className="mobile-menu-toggle" 
            aria-label="Menü"
            onClick={toggleMobileMenu}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
