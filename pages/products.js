import Head from 'next/head';
import Script from 'next/script'; // Import Script for JSON-LD
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';


export default function Products() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'created_at',
    sortOrder: 'DESC'
  });

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (router.isReady) {
      const query = router.query;
      setFilters({
        category: query.category || '',
        brand: query.brand || '',
        minPrice: query.minPrice || '',
        maxPrice: query.maxPrice || '',
        sortBy: query.sortBy || 'created_at',
        sortOrder: query.sortOrder || 'DESC'
      });
    }
  }, [router.isReady, router.query]);

  useEffect(() => {
    if (router.isReady) {
      loadProducts();
    }
  }, [router.isReady, filters]);

  const loadCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Kategorileri yüklerken hata oluştu:', error);
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });

      // Ensure product_images are fetched for SEO purposes
      params.append('select', '*, product_images(*)');

      const response = await fetch(`/api/products?${params.toString()}`);
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Ürünleri yüklerken hata oluştu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // URL'i güncelle
    const query = { ...newFilters };
    Object.keys(query).forEach(key => {
      if (!query[key]) delete query[key];
    });
    router.push({
      pathname: '/products',
      query
    }, undefined, { shallow: true });
  };

  return (
    <Layout>
      <Head>
        <title>Ürünler - Karpit Dünyası</title>
        <meta name="description" content="Karpit Dünyası ürün kataloğu. Sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler." />
        <link rel="canonical" href="https://karpitdunyasi.com/products" /> {/* Static canonical for now */}
        <meta property="og:title" content="Ürünler - Karpit Dünyası" />
        <meta property="og:description" content="Karpit Dünyası ürün kataloğu. Sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler." />
        <meta property="og:url" content="https://karpitdunyasi.com/products" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://karpitdunyasi.com/images/KD_Logo.png" /> {/* Generic image for product listing */}
        <meta property="og:site_name" content="Karpit Dünyası" />
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ürünler - Karpit Dünyası" />
        <meta name="twitter:description" content="Karpit Dünyası ürün kataloğu. Sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler." />
        <meta name="twitter:image" content="https://karpitdunyasi.com/images/KD_Logo.png" />

        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/home.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />

        {/* JSON-LD Structured Data for ItemList */}
        {products.length > 0 && (
          <Script
            id="product-list-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "CollectionPage", // Or WebPage, or ItemList
                "name": "Ürünler - Karpit Dünyası",
                "description": "Karpit Dünyası ürün kataloğu. Sanayi ekipmanları, hırdavat malzemeleri ve endüstriyel çözümler.",
                "url": "https://karpitdunyasi.com/products",
                "mainEntity": {
                  "@type": "ItemList",
                  "itemListElement": products.map((product, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "url": `https://karpitdunyasi.com/urunler/${product.slug}`,
                    "item": {
                      "@type": "Product",
                      "name": product.name,
                      "image": product.images?.[0]?.url || 'https://karpitdunyasi.com/images/placeholder.jpg',
                      "url": `https://karpitdunyasi.com/urunler/${product.slug}`,
                      "brand": product.brand || undefined, // Add brand
                      "gtin": product.gtin || undefined, // Add GTIN
                      "mpn": product.mpn || undefined, // Add MPN
                      "itemCondition": product.condition ? `https://schema.org/${product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}Condition` : undefined, // Add condition
                      "category": product.google_product_category || undefined, // Add Google Product Category
                      "offers": {
                        "@type": "Offer",
                        "priceCurrency": "TRY",
                        "price": product.price,
                        "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
                      }
                    }
                  }))
                }
              })
            }}
          />
        )}
      </Head>

      <main>
        <div className="container">
          <div className="products-page">
            <div className="products-main">
              {/* Filtreler */}
              <aside className="products-sidebar">
                <div className="sidebar-widget">
                  <h3>Kategoriler</h3>
                  <select 
                    value={filters.category} 
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                  >
                    <option value="">Tüm Kategoriler</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Marka Filtresi - Assuming brands are available or can be fetched */}
                {/* For now, I'll add a placeholder. If brands need to be fetched, I'll add another useEffect. */}
                <div className="sidebar-widget">
                  <h3>Markalar</h3>
                  <select 
                    value={filters.brand} 
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                  >
                    <option value="">Tüm Markalar</option>
                    {/* Replace with actual brands from API if available */}
                    <option value="BrandA">Marka A</option>
                    <option value="BrandB">Marka B</option>
                    <option value="BrandC">Marka C</option>
                  </select>
                </div>

                <div className="sidebar-widget">
                  <h3>Fiyat Aralığı</h3>
                  <div className="price-filter">
                    <div className="price-inputs">
                      <input
                        type="number"
                        value={filters.minPrice}
                        onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                        placeholder="Min"
                      />
                      <span>-</span>
                      <input
                        type="number"
                        value={filters.maxPrice}
                        onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>

                <div className="sidebar-widget">
                  <h3>Sıralama</h3>
                  <select 
                    value={`${filters.sortBy}-${filters.sortOrder}`}
                    onChange={(e) => {
                      const [sortBy, sortOrder] = e.target.value.split('-');
                      handleFilterChange('sortBy', sortBy);
                      handleFilterChange('sortOrder', sortOrder);
                    }}
                  >
                    <option value="created_at-DESC">En Yeni</option>
                    <option value="price-ASC">Fiyat (Düşükten Yükseğe)</option>
                    <option value="price-DESC">Fiyat (Yüksekten Düşüğe)</option>
                    <option value="name-ASC">İsim (A-Z)</option>
                    <option value="name-DESC">İsim (Z-A)</option>
                  </select>
                </div>
              </aside>

              {/* Ürün Listesi */}
              <div className="products-grid-wrapper">
                <div className="products-header">
                  <h1>Ürünler</h1>
                  <p>{products.length} ürün bulundu</p>
                </div>

                {loading ? (
                  <div className="loading">Yükleniyor...</div>
                ) : (
                  <div className="products-grid">
                    {(Array.isArray(products) ? products : []).map((product) => (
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
                            {product.brand && <p className="product-brand">{product.brand}</p>} {/* Display brand */}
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
                )}

                {!loading && products.length === 0 && (
                  <div className="no-products">
                    <p>Bu kriterlere uygun ürün bulunamadı.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
