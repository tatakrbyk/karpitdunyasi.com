import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '../../components/Layout';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (id) {
      loadProduct();
      loadSimilarProducts();
    }
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/products/${id}`);
      if (response.ok) {
        const data = await response.json();
        setProduct(data);
      } else {
        router.push('/404');
      }
    } catch (error) {
      console.error('Ürün yüklenirken hata oluştu:', error);
      router.push('/404');
    } finally {
      setLoading(false);
    }
  };

  const loadSimilarProducts = async () => {
    try {
      const response = await fetch(`/api/products/${id}/similar`);
      const data = await response.json();
      setSimilarProducts(data);
    } catch (error) {
      console.error('Benzer ürünler yüklenirken hata oluştu:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Yükleniyor...</div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <Layout>
      <Head>
        <title>{product.name} - Karpit Dünyası</title>
        <meta name="description" content={product.description || product.name} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`https://www.karpitdunyasi.com/product/${product.id}`} />
        <meta property="og:url" content={`https://www.karpitdunyasi.com/product/${product.id}`} />
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={product.description || product.name} />
        {product.images?.[0] && (
          <meta property="og:image" content={product.images[0].url} />
        )}
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/product.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        {/* Product structured data for SEO */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": product.images?.map(img => img.url) || [],
            "description": product.description || product.name,
            "sku": product.sku || "",
            "brand": {
              "@type": "Brand",
              "name": product.brand || ""
            },
            "offers": {
              "@type": "Offer",
              "url": typeof window !== 'undefined' ? window.location.href : '',
              "priceCurrency": "TRY",
              "price": product.price,
              "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            }
          })}
        </script>
      </Head>

      <main>
        <div className="container">
          {/* Breadcrumb */}
          <div className="product-header-bar" style={{ background: '#333', padding: '10px 0', textAlign: 'center', color: '#fff' }}>
            <h1 style={{ margin: 0 }}>{product.name}</h1>
            <nav className="breadcrumb">
              <Link href="/">Anasayfa</Link>
              <span>/</span>
              <Link href="/products">Ürünler</Link>
              <span>/</span>
              {product.category_name && (
                <>
                  <Link href={`/products?category=${product.primary_category_id}`}>{product.category_name}</Link>
                  <span>/</span>
                </>
              )}
              <span>{product.name}</span>
            </nav>
          </div>

          <div className="product-detail">
            {/* Ürün Görselleri */}
            <div className="product-images">
              <div className="main-image">
                <img 
                  src={product.images?.[selectedImage]?.url || '/images/placeholder.jpg'} 
                  alt={product.name} 
                />
                {product.discount_percentage && (
                  <div className="discount-badge">
                    %{product.discount_percentage} İndirim
                  </div>
                )}
              </div>
              
              {product.images && product.images.length > 1 && (
                <div className="image-thumbnails">
                  {product.images.map((image, index) => (
                    <button
                      key={image.id}
                      className={`thumbnail ${index === selectedImage ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={image.url} alt={`${product.name} - ${index + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Ürün Bilgileri */}
            <div className="product-info">
              <h1 className="product-title">{product.name}</h1>
              
              {product.category_name && (
                <div className="product-category">
                  Kategori: <Link href={`/products?category=${product.primary_category_id}`}>{product.category_name}</Link>
                </div>
              )}

              {product.brand && (
                <div className="product-brand">
                  Marka: {product.brand}
                </div>
              )}

              {product.sku && (
                <div className="product-sku">
                  SKU: {product.sku}
                </div>
              )}

              <div className="product-price">
                {product.old_price && (
                  <span className="old-price">₺{product.old_price}</span>
                )}
                <span className="current-price">₺{product.price}</span>
              </div>

              {product.stock !== undefined && (
                <div className="product-stock">
                  Stok Durumu: 
                  <span className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
                    {product.stock > 0 ? `${product.stock} adet` : 'Stokta yok'}
                  </span>
                </div>
              )}

              {product.description && (
                <div className="product-description">
                  <h3>Ürün Açıklaması</h3>
                  <p>{product.description}</p>
                </div>
              )}

              <div className="product-actions">
                <button className="btn-whatsapp">
                  <i className="fab fa-whatsapp"></i> WhatsApp'tan Sipariş
                </button>
                <button className="btn-instagram">
                  <i className="fab fa-instagram"></i> Instagram'dan Yaz
                </button>
              </div>

              <ul className="product-features-list">
                {product.is_new && <li>Yeni</li>}
                {product.is_featured && <li>Öne Çıkan</li>}
                {product.is_offer && <li>Fırsat</li>}
              </ul>
            </div>
          </div>

          {/* Benzer Ürünler */}
          {similarProducts.length > 0 && (
            <section className="similar-products">
              <h2>Benzer Ürünler</h2>
              <div className="products-grid">
                {similarProducts.map((similarProduct) => (
                  <div key={similarProduct.id} className="product-card">
                    <div className="product-image">
                      <img 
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
                      <h3 className="product-title">
                        <Link href={`/product/${similarProduct.id}`}>{similarProduct.name}</Link>
                      </h3>
                      <div className="product-price">
                        {similarProduct.old_price && (
                          <span className="old-price">₺{similarProduct.old_price}</span>
                        )}
                        <span className="current-price">₺{similarProduct.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </Layout>
  );
}