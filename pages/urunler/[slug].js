import { createClient } from '@supabase/supabase-js';
import Head from 'next/head';
import Script from 'next/script'; // Import Script for JSON-LD
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout'; // Layout componentini import et

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function getServerSideProps(context) {
  const { slug } = context.params;

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*, product_images(*)') // Select all product fields and related images
      .eq('slug', slug)
      .single();

    if (error) {
      throw error;
    }

    if (!data) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        product: data,
      },
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return {
      notFound: true,
    };
  }
}

const ProductDetailPage = ({ product }) => {
  const [similarProducts, setSimilarProducts] = useState([]);

  useEffect(() => {
    if (product && product.id) {
      loadSimilarProducts(product.id);
    }
  }, [product]);

  const loadSimilarProducts = async (productId) => {
    try {
      const response = await fetch(`/api/products/${productId}/similar?limit=4`);
      if (!response.ok) throw new Error(`Similar products ${response.status}`);
      const data = await response.json();
      setSimilarProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Benzer ürünleri yüklerken hata oluştu:', error);
      setSimilarProducts([]);
    }
  };

  // NOTE: If images are not loading, ensure 'public/images/placeholder.jpg' exists.
  // Also, verify Supabase database connection and product data.

  // Helper to get image URLs, prioritizing gallery_urls then product_images
  const getProductImages = (productData) => {
    if (!productData) return [];
    if (productData.gallery_urls && Array.isArray(productData.gallery_urls) && productData.gallery_urls.length > 0) {
      return productData.gallery_urls.map(url => ({ url, alt: productData.name }));
    }
    if (productData.images && Array.isArray(productData.images) && productData.images.length > 0) {
      return productData.images;
    }
    return [];
  };

  const currentProductImages = getProductImages(product);
  const [mainImage, setMainImage] = useState(currentProductImages.length > 0 ? currentProductImages[0].url : '');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  if (!product) {
    return <p>404 - Product not found</p>;
  }

  const handleThumbnailClick = (imageUrl) => {
    setMainImage(imageUrl);
  };

  const openLightbox = (imageUrl) => {
    setLightboxImage(imageUrl);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setLightboxImage('');
  };

  // Dummy rating for now
  const rating = 4.5;
  const totalReviews = 120;
  const inStock = true; // Assuming product is in stock for now

  // SEO variables from product data
  const metaTitle = product.meta_title || `${product.name} - Karpit Dünyası`;
  const metaDescription = product.meta_description || product.short_description || product.description?.substring(0, 160) || `Karpit Dünyası'ndan ${product.name} ürününü keşfedin.`;
  const canonicalUrl = product.canonical_url || `https://karpitdunyasi.com/urunler/${product.slug}`;
  const isIndexable = product.is_indexable !== false; // Default to true
  const isInSitemap = product.is_in_sitemap !== false; // Default to true

  // Prepare product data for Schema.org JSON-LD
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": currentProductImages.length > 0 ? currentProductImages[0].url : 'https://karpitdunyasi.com/images/placeholder.jpg', // Use absolute URL
    "description": product.short_description || product.description,
    "sku": product.sku,
    "brand": {
      "@type": "Brand",
      "name": product.brand || "Karpit Dünyası" // Fallback brand name
    },
    "offers": {
      "@type": "Offer",
      "url": canonicalUrl,
      "priceCurrency": "TRY",
      "price": product.price,
      "itemCondition": `https://schema.org/${product.condition === 'used' ? 'UsedCondition' : 'NewCondition'}`,
      "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "Karpit Dünyası"
      }
    },
    // Optional fields if available
    ...(product.gtin && { "gtin": product.gtin }),
    ...(product.mpn && { "mpn": product.mpn }),
    ...(product.google_product_category && { "category": product.google_product_category }),
    // AggregateRating (if you have review data)
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": rating, // Using dummy rating for now
      "reviewCount": totalReviews // Using dummy review count for now
    }
  };

  return (
    <Layout>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        {isIndexable && <meta name="robots" content="index, follow" />}
        {!isIndexable && <meta name="robots" content="noindex, nofollow" />}
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="product" />
        <meta property="og:image" content={currentProductImages.length > 0 ? currentProductImages[0].url : 'https://karpitdunyasi.com/images/placeholder.jpg'} />
        <meta property="og:site_name" content="Karpit Dünyası" />
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={currentProductImages.length > 0 ? currentProductImages[0].url : 'https://karpitdunyasi.com/images/placeholder.jpg'} />

        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/home.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        
        {/* JSON-LD Structured Data */}
        <Script
          id="product-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      </Head>

      <div className="product-detail-main">
        <div className="container">
          <div className="product-detail">
            {/* Left Column: Product Images */}
            <div className="product-images">
              <div className="product-gallery">
                <div className="thumbnails">
                  {currentProductImages.length > 0 ? (
                    currentProductImages.map((image, index) => (
                      <div
                        key={index}
                        className={`thumbnail ${mainImage === image.url ? 'active' : ''}`}
                        onClick={() => handleThumbnailClick(image.url)}
                      >
                        <img src={image.url} alt={`${product.name} thumbnail ${index + 1}`} />
                      </div>
                    ))
                  ) : (
                    <div className="thumbnail">
                      <img src="/images/placeholder.jpg" alt="Placeholder Thumbnail" />
                    </div>
                  )}
                </div>
                <div className="main-image">
                  <img 
                    src={mainImage || currentProductImages?.[0]?.url || '/images/placeholder.jpg'} 
                    alt={product.name} 
                    onClick={() => openLightbox(mainImage || currentProductImages?.[0]?.url || '/images/placeholder.jpg')}
                  />
                  {/* Discount Badge - if applicable */}
                  {/* <span className="discount-badge">-%10</span> */}
                </div>
              </div>
            </div>

            {/* Right Column: Product Info */}
            <div className="product-info">
              <div className="product-header">
                <h1 className="product-title">{product.name}</h1>
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star ${i < Math.floor(rating) ? 'filled' : ''}`}></i>
                    ))}
                    {rating % 1 !== 0 && <i className="fas fa-star-half-alt filled"></i>}
                  </div>
                  <span className="rating-text">({totalReviews} Değerlendirme)</span>
                </div>
                {inStock && (
                  <div className="stock-status">
                    <i className="fas fa-check-circle" style={{ color: 'green', marginRight: '5px' }}></i>
                    <span>Stokta Var</span>
                  </div>
                )}
              </div>

              <div className="product-price">
                <span className="current-price">{product.price} TL</span>
                {/* <span className="old-price">1200 TL</span> */}
                {/* <span className="discount-info">-%10</span> */}
              </div>

              {/* Quantity Selector (Optional, if needed) */}
              {/* <div className="quantity-section">
                <span className="quantity-label">Adet:</span>
                <div className="quantity-selector">
                  <button className="quantity-btn">-</button>
                  <input type="text" className="quantity-input" value="1" readOnly />
                  <button className="quantity-btn">+</button>
                </div>
              </div> */}

              <div className="product-actions">
                <a 
                  href={`https://wa.me/905434866714?text=Ürün hakkında bilgi almak istiyorum: ${product.name}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-whatsapp"
                  onClick={() => {
                    if (typeof gtag !== "undefined") {
                      gtag('event', 'conversion', {
                        'send_to': 'AW-17524091889/WzTJCNHcgJIbEPHXkaRB'
                      });
                    }
                  }}
                >
                  WhatsApp ile İletişim
                </a>

                <a href={`https://wa.me/905434866714?text=Ürün hakkında bilgi almak istiyorum: ${product.name}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <i className="fab fa-whatsapp"></i> WhatsApp ile Sor
                </a>
                {/* <button className="btn-instagram">
                  <i className="fab fa-instagram"></i> Instagram DM
                </button> */}
              </div>

              {/* Product Tabs (Description, Features, Reviews etc.) */}
              <div className="product-tabs">
                <div className="tab-buttons">
                  <button className="tab-button active">Açıklama</button>
                  {/* <button className="tab-button">Özellikler</button> */}
                  {/* <button className="tab-button">Yorumlar</button> */}
                </div>
                <div className="tab-content active">
                  <h3>Ürün Açıklaması</h3>
                  <p>{product.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
            <img src={lightboxImage} alt="Product Image" />
          </div>
        </div>
      )}

      {/* Similar Products Section */}
      {similarProducts.length > 0 && (
        <section className="similar-products-section">
          <div className="container">
            <h2 className="section-title">Benzer Ürünler</h2>
            <div className="products-grid">
              {similarProducts.map((similarProduct) => (
                <Link key={similarProduct.id} href={`/urunler/${similarProduct.slug}`}>
                  <div className="product-card">
                    <div className="product-image">
                      <img loading="lazy"
                        src={similarProduct.images?.[0]?.url || '/images/placeholder.jpg'}
                        alt={similarProduct.name}
                      />
                      {similarProduct.discount_percentage && (
                        <div className="discount-badge">
                          %{similarProduct.discount_percentage} İndirim
                        </div>
                      )}
                    </div>
                    <div className="product-info">
                      <h3 className="product-title">{similarProduct.name}</h3>
                      <div className="product-price">
                        {similarProduct.old_price && (
                          <span className="old-price">₺{similarProduct.old_price}</span>
                        )}
                        <span className="current-price">₺{similarProduct.price}</span>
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
        </section>
      )}
    </Layout>
  );
};

export default ProductDetailPage;
