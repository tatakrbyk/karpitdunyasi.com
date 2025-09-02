import Link from 'next/link';

export default function Footer() {
  return (
    <>
      <footer className="main-footer">
        <div className="container">
          <div className="footer-widgets">
            <div className="footer-widget about-us">
              <h4>Hakkımızda</h4>
              <p>
                Karpit Dünyası, 2025 yılından bu yana sanayi ve endüstri sektöründe hizmet veren, 
                kaliteli ve güvenilir bir malzeme firmasıdır. Kurulduğumuz günden bu yana, 
                müşteri memnuniyetini ve kaliteli hizmet anlayışını temel ilke edinerek sektördeki 
                yerini sağlamlaştırmıştır. Geniş ürün yelpazemizle hızlı ve güvenilir şekilde 
                müşterilerimizin ihtiyaç duyduğu tüm sanayi ekipmanları ve hırdavat çözümlerini 
                tek çatı altında sunmaktadır.
              </p>
            </div>
            <div className="footer-widget quick-links">
              <h4>Hızlı Menü</h4>
              <ul>
                <li><Link href="/">Anasayfa</Link></li>
                <li><Link href="/about">Kurumsal</Link></li>
                <li><Link href="/products">Ürünlerimiz</Link></li>
                <li><Link href="/contact">İletişim</Link></li>
              </ul>
            </div>
            <div className="footer-widget contracts">
              <h4>Sözleşmeler</h4>
              <ul>
                <li><Link href="/gizlilik-politasi/iptal-ve-iade-kosullari">İptal ve İade Koşulları</Link></li>
              </ul>
            </div>
            <div className="footer-widget contact-info">
              <h4>İletişim Bilgileri</h4>
              <p><i className="fas fa-phone"></i> +90 542 824 28 45</p>
              <p><i className="fas fa-phone"></i> +90 543 486 67 14</p>
              <p><i className="fas fa-envelope"></i> karpitdunyasi@gmail.com</p>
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
                <a href="https://wa.me/905434866714" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 karpitdunyasi.com | Tüm Hakları Saklıdır.</p>
          </div>
        </div>
      </footer>
      <a 
        href="https://wa.me/905434866714" 
        className="whatsapp-fixed-button" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="WhatsApp Destek"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}
