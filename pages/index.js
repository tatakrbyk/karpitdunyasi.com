  import Head from 'next/head';
  import { useState, useEffect } from 'react';
  import Link from 'next/link';
  import Layout from '../components/Layout';

  export default function Home() {
    const [categories, setCategories] = useState([]);
    const [banners, setBanners] = useState([]);
    const [products, setProducts] = useState([]);
    const [offerProduct, setOfferProduct] = useState(null);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    useEffect(() => {
      loadCategories();
      loadBanners();
      loadProducts();
      loadOfferProduct();
    }, []);

    useEffect(() => {
      if (banners.length > 1) {
        const interval = setInterval(() => {
          setCurrentSlideIndex((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
      }
    }, [banners]);

    const loadCategories = async () => {
    try {
    const response = await fetch('/api/categories');
    if (!response.ok) throw new Error(`Categories ${response.status}`);
        const data = await response.json();
        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Kategorileri yüklerken hata oluştu:', error);
        setCategories([]);
      }
    };

    const loadBanners = async () => {
      try {
        const response = await fetch('/api/banners/active');
        if (!response.ok) throw new Error(`Banners ${response.status}`);
        const data = await response.json();
        setBanners(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Bannerları yüklerken hata oluştu:', error);
        setBanners([]);
      }
    };

    const loadProducts = async () => {
      try {
        const response = await fetch('/api/products?select=*,product_images(*)'); // Fetch product images
        if (!response.ok) throw new Error(`Products ${response.status}`);
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Ürünleri yüklerken hata oluştu:', error);
        setProducts([]);
      }
    };

    const loadOfferProduct = async () => {
      try {
        const response = await fetch('/api/products?is_featured=true&select=*,product_images(*)'); // Fetch product images
        if (!response.ok) throw new Error(`Featured products ${response.status}`);
        const data = await response.json();
        setOfferProduct(Array.isArray(data) ? data : [] );
      } catch (error) {
        console.error('Fırsat ürünlerini yüklerken hata oluştu:', error);
        setOfferProduct([]);
      }
    };

    const goToSlide = (index) => {
      setCurrentSlideIndex(index);
    };

    return (
      <Layout>
        <Head>
          <title>Karpit Dünyası - Sanayi Ekipmanları ve Hırdavat Malzemeleri</title>
          <meta name="description" content="Karpit Dünyası olarak sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler sunuyoruz. Kaliteli ürünler, uygun fiyatlar ve hızlı teslimat." />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href="https://www.karpitdunyasi.com/" />
          <meta property="og:url" content="https://www.karpitdunyasi.com/" />
          <meta name="keywords" content="karpit dünyası, sanayi ekipmanları, hırdavat, endüstriyel malzemeler, karpit, döşeme malzemeleri" />
          <meta name="robots" content="index, follow" />
          <meta name="author" content="Karpit Dünyası" />
          
          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://www.karpitdunyasi.com/" />
          <meta property="og:title" content="Karpit Dünyası - Sanayi Ekipmanları ve Hırdavat Malzemeleri" />
          <meta property="og:description" content="Karpit Dünyası olarak sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler sunuyoruz. Kaliteli ürünler, uygun fiyatlar ve hızlı teslimat." />
          <meta property="og:image" content="https://www.karpitdunyasi.com/images/KD_Logo.png" />

          {/* Twitter */}
          <meta property="twitter:card" content="summary_large_image" />
          <meta property="twitter:url" content="https://www.karpitdunyasi.com/" />
          <meta property="twitter:title" content="Karpit Dünyası - Sanayi Ekipmanları ve Hırdavat Malzemeleri" />
          <meta property="twitter:description" content="Karpit Dünyası olarak sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler sunuyoruz. Kaliteli ürünler, uygun fiyatlar ve hızlı teslimat." />
          <meta property="twitter:image" content="https://www.karpitdunyasi.com/images/KD_Logo.png" />

          {/* Canonical URL */}
          <link rel="canonical" href="https://www.karpitdunyasi.com/" />

          <link rel="stylesheet" href="/css/style.css" />
          <link rel="stylesheet" href="/css/home.css" />
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
          
          {/* JSON-LD Schema */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.karpitdunyasi.com/#organization",
                  "name": "Karpit Dünyası",
                  "url": "https://www.karpitdunyasi.com/",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://www.karpitdunyasi.com/images/KD_Logo.png"
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+90-542-824-28-45",
                    "contactType": "customer service",
                    "availableLanguage": "Turkish"
                  },
                  "address": {
                    "@type": "PostalAddress",
                    "addressCountry": "TR"
                  },
                  "sameAs": [
                    "https://www.facebook.com/karpitdunyasi",
                    "https://www.instagram.com/karpitdunyasi/",
                    "https://tr.linkedin.com/company/karpitdunyasi"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.karpitdunyasi.com/#website",
                  "url": "https://www.karpitdunyasi.com/",
                  "name": "Karpit Dünyası",
                  "description": "Sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler",
                  "publisher": {
                    "@id": "https://www.karpitdunyasi.com/#organization"
                  },
                  "potentialAction": [
                    {
                      "@type": "SearchAction",
                      "target": {
                        "@type": "EntryPoint",
                        "urlTemplate": "https://www.karpitdunyasi.com/products?search={search_term_string}"
                      },
                      "query-input": "required name=search_term_string"
                    }
                  ]
                },
                {
                  "@type": "BreadcrumbList",
                  "@id": "https://www.karpitdunyasi.com/#breadcrumb",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "Anasayfa",
                      "item": "https://www.karpitdunyasi.com/"
                    }
                  ]
                }
              ]
            })}
          </script>
        </Head>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1>Sanayi Ekipmanları, Hırdavat ürünleri ve Karpitler İçin Güvenilir Adres</h1>
            <Link href="/products" className="btn-primary">
              Ürünlerimizi İnceleyin
            </Link>
            <a href="https://wa.me/905434866714" target="_blank" rel="noopener noreferrer" className="btn-primary contact-btn">
              <i className="fab fa-whatsapp" style={{ marginRight: '5px' }}></i>İletişime Geç
            </a>
          </div>
        </section>

        {/* Categories Banner Section
        {categories.length > 0 && (
          <section className="categories-section">
            <div className="container">
              <h2 className="section-title">Kategoriler</h2>
              <div className="categories-list">
                {categories.map(category => (
                  <Link key={category.id} href={`/products?category=${category.id}`} className="category-item">
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )} */}

        {/* Main Content */}
        <main>
          <div className="container">
            <div className="main-content-area">
              {/* Sol Kenar Çubuğu Menüsü */}
              <aside className="sidebar-menu">
                <h4><i className="fas fa-list"></i> Kategoriler</h4>
                <ul id="categories-list">
                  <li>
                    <Link href="/products?category=offers">
                      <i className="fas fa-tags"></i> FIRSAT ÜRÜNLERİ
                    </Link>
                  </li>
                  {categories.slice(0, 10).map((category) => (
                    <li key={category.id}>
                      <Link href={`/products?category=${category.id}`}>
                        <i className="fas fa-tag"></i> {category.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/products">
                      <i className="fas fa-angle-double-right"></i> Tüm Kategoriler
                    </Link>
                  </li>
                </ul>
              </aside>

              {/* Orta Ana İçerik Alanı (Slider) */}
              <div className="main-content-center">
                <div className="home-slider-wrapper">
                  <div 
                    className="home-slider-container" 
                    id="homeSlider"
                    style={{
                      transform: `translateX(-${currentSlideIndex * 100}%)`,
                      transition: 'transform 0.5s ease-in-out'
                    }}
                  >
                    {(Array.isArray(banners) ? banners : []).map((banner, index) => (
                      <div key={banner.id} className="home-slider-item">
                        <img 
                          src={banner.image_url} 
                          alt={banner.title} 
                          className="slider-image"
                        />
                        {banner.link_url && (
                          <a href={banner.link_url} className="slider-link">
                            {banner.title}
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                  {banners.length > 1 && (
                    <>
                      <div className="home-slider-controls">
                        <button 
                          className="home-slider-btn prev" 
                          aria-label="Önceki"
                          onClick={() => goToSlide((currentSlideIndex - 1 + banners.length) % banners.length)}
                        >
                          <i className="fas fa-chevron-left"></i>
                        </button>
                        <button 
                          className="home-slider-btn next" 
                          aria-label="Sonraki"
                          onClick={() => goToSlide((currentSlideIndex + 1) % banners.length)}
                        >
                          <i className="fas fa-chevron-right"></i>
                        </button>
                      </div>
                      <div className="home-slider-dots" id="homeSliderDots">
                        {banners.map((_, index) => (
                          <button
                            key={index}
                            className={`slider-dot ${index === currentSlideIndex ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Slide ${index + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Sağ Widget - Haftanın Fırsatları */}
              <aside className="weekly-offers">
                <h4><i className="fas fa-fire"></i> Haftanın Fırsatları</h4>
                <div id="offer-product-container">
                  {offerProduct && offerProduct.length > 0 ? (
                    offerProduct.map((product) => (
                      <Link key={product.id} href={`/urunler/${product.slug}`}>
                        <div className="offer-item">
                          <img
                            src={product.images?.[0]?.url || '/images/placeholder.jpg'}
                            alt={product.name}
                            className="offer-image"
                          />
                          <div className="offer-title">{product.name}</div>
                          <div className="offer-price">
                            {product.old_price && (
                              <span className="old-price">₺{product.old_price}</span>
                            )}
                            <span className="current-price">₺{product.price}</span>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="offer-item">
                      <img
                        src="https://placehold.co/180x120?text=Fırsat+Ürünü"
                        alt="Fırsat Ürünü"
                        className="offer-image"
                      />
                      <div className="offer-title">Özel İndirimli Ürünler</div>
                      <div className="offer-price"></div>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </div>

          {/* Products Section */}
          <section className="products-section">
            <div className="container">
              <h2 className="section-title">Öne Çıkan Ürünler</h2>
              <div className="product-carousel-container">
                <div id="dynamic-products-container" className="products-grid">
                  {products.map((product) => (
                    <Link key={product.id} href={`/urunler/${product.slug}`}>
                      <div className="product-card">
                      <div className="product-image">
                        <img loading="lazy"
                        src={product.images?.[0]?.url || '/images/placeholder.jpg'}
                          alt={product.name} 
                        />
                        {product.discount_percentage && (
                          <div className="discount-badge">
                            %{product.discount_percentage} İndirim
                          </div>
                        )}
                      </div>
                      <div className="product-info">
                        <h3 className="product-title">{product.name}</h3>
                        <div className="product-price">
                        {product.old_price && (
                        <span className="old-price">₺{product.old_price}</span>
                        )}
                        <span className="current-price">₺{product.price}</span>
                        </div>
                        <div className="product-buttons">
                        <a href="https://wa.me/905434866714" target="_blank" rel="noopener noreferrer" className="contact-btn">
                        <i className="fab fa-whatsapp"></i> İletişime Geç
                        </a>
                        </div>
                      </div>
                    </div>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="view-all-link">
                <Link href="/products">
                  Tüm Ürünleri Görüntüle <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </section>
        </main>
      </Layout>
    );
  }
