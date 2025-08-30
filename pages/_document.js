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
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
