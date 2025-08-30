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
      const response = await fetch(`${process.env.SITE_URL}/api/products/${id}`);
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
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={product.description || product.name} />
        {product.images?.[0] && (
          <meta property="og:image" content={product.images[0].url} />
        )}
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/product.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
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
            {/* İçerik buraya */}
          </div>

          {/* Benzer Ürünler */}
          {similarProducts.length > 0 && (
            <section className="similar-products">
              <h2>Benzer Ürünler</h2>
              <div className="products-grid">
                {/* Benzer ürün kartları */}
              </div>
            </section>
          )}
        </div>
      </main>
    </Layout>
  );
}
