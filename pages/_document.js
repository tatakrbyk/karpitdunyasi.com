import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    return (
      <Html lang="tr">
        <Head>
          <!-- Google Tag Manager -->
          <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-MW2JQCL2');</script>
          <!-- End Google Tag Manager -->

          {/* Theme color for mobile address bar */}
          <meta name="theme-color" content="#ffffff" />
          {/* Default SEO tags */}
          <meta name="author" content="Karpit Dünyası" />
          <meta name="google-site-verification" content="5Iuld6y-rH6TrtBSvlqu416FmP7pT_PoMYqlogfuA24" />
          
          {/* Global Stylesheets */}
          <link rel="stylesheet" href="/css/style.css" />
          <link rel="stylesheet" href="/css/home.css" />
          <link rel="stylesheet" href="/css/products.css" />
          <link rel="stylesheet" href="/css/product.css" />
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" integrity="sha512-KfkfwYDsLkIlwQp6LFnl8zNdLGxu9YAA1QvwINks4PhcElQSvqcyVLLD9aMhXd13uQjoXtEKNosOWaZqXgel0g==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
          
          
          {/* Preload critical fonts or CSS if any */}
          {/* <link rel="preload" href="/fonts/roboto.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /> */}
        </Head>
        <body>
          <!-- Google Tag Manager (noscript) -->
          <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MW2JQCL2"
          height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
          <!-- End Google Tag Manager (noscript) -->
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
