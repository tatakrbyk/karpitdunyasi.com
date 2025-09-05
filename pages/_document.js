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
          {/* Google Tag Manager Script */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){
                  w[l]=w[l]||[];
                  w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
                  var f=d.getElementsByTagName(s)[0],
                      j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
                  j.async=true;
                  j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                  f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-MW2JQCL2');
              `,
            }}
          />
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-7VDLLFMMDG"></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-7VDLLFMMDG');
              `,
            }}
          />
          {/* Google tag (gtag.js) */}
          <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17524091889"></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'AW-17524091889');
              `,
            }}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                function gtag_report_conversion(url) {
                  var callback = function () {
                    if (typeof(url) != 'undefined') {
                      window.location = url;
                    }
                  };
                  gtag('event', 'conversion', {
                      'send_to': 'AW-17524091889/WzTJCNHcgJIbEPHXkaRB',
                      'value': 1.0,
                      'currency': 'TRY',
                      'transaction_id': '',
                      'event_callback': callback
                  });
                  return false;
                }
              `,
            }}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Karpit Dünyası",
                url: "https://www.karpitdunyasi.com",
                logo: "https://www.karpitdunyasi.com/images/KD_Logo.png"
              }),
            }}
          />
          {/* Theme color for mobile address bar */}
          <meta name="theme-color" content="#ffffff" />
          <link rel="icon" href="https://www.karpitdunyasi.com/images/KD_Logo.png" type="image/png" />

          {/* Default SEO tags */}
          <meta name="author" content="Karpit Dünyası" />
          <meta property="og:image" content="/images/KD_Logo.png" />
          <meta property="og:image:alt" content="Karpit Dünyası Logo" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:image" content="/images/KD_Logo.png" />
          <meta name="google-site-verification" content="5Iuld6y-rH6TrtBSvlqu416FmP7pT_PoMYqlogfuA24" />
          
                    
          <meta property="og:title" content="Karpit Dünyası - Hırdavat, İş Güvenliği Ekipmanları, Makineler ve Sanayi Ekipmanları" />
          <meta property="og:description" content="Karpit Dünyası olarak kaliteli karpit kazanları, hırdavat malzemeleri, iş güvenliği ekipmanları ve sanayi makineleri sunuyoruz. Uygun fiyat ve hızlı teslimat." />
          <meta property="og:image" content="https://www.karpitdunyasi.com/KD_Logo.png" />
          <meta property="og:url" content="https://www.karpitdunyasi.com/urunler" />
          <meta property="og:type" content="website" />


          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Karpit Dünyası - Hırdavat, İş Güvenliği Ekipmanları, Makineler ve Sanayi Ekipmanları" />
          <meta name="twitter:description" content="Karpit Dünyası olarak kaliteli karpit kazanları, hırdavat malzemeleri, iş güvenliği ekipmanları ve sanayi makineleri sunuyoruz. Uygun fiyat ve hızlı teslimat." />
          <meta name="twitter:image" content="https://www.karpitdunyasi.com/KD_Logo.png" />
          
          {/* Global Stylesheets */}
          <link rel="stylesheet" href="/css/style.css" />
          <link rel="stylesheet" href="/css/home.css" />
          <link rel="stylesheet" href="/css/products.css" />
          <link rel="stylesheet" href="/css/product.css" />
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" integrity="sha512-KfkfwYDsLkIlwQp6LFnl8zNdLGxu9YAA1QvwINks4PhcElQSvqcyVLLD9aMhXd13uQjoXtEKNosOWaZqXgel0g==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
          
          
          {/* Preload critical fonts or CSS if any */}
          {/* <link rel="preload" href="/fonts/roboto.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /> */}
          <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "url": "https://karpitdunyasi.com",
              "logo": "https://karpitdunyasi.com/images/KD_Logo.png"
            }
          `}
          </script>
        </Head>
        <body>
          
          <noscript><iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-MW2JQCL2"
            height="0" width="0" style={{display:'none', visibility:'hidden'}}
            title="Google Tag Manager iframe"
          ></iframe></noscript>
          
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
