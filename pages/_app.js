// pages/_app.js
import { useEffect } from 'react';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      // GTM için
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'page_view',
        page: url,
      });

      // GA4 için
      if (typeof window.gtag !== 'undefined') {
        window.gtag('config', 'G-7VDLLFMMDG', {
          page_path: url,
        });

        // Google Ads için (sayfa görüntüleme dönüşümü)
        window.gtag('event', 'page_view', {
          send_to: 'AW-17524091889/WzTJCNHcgJIbEPHXkaRB',
          page_path: url,
        });
      }
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return <Component {...pageProps} />;
}

export default MyApp;
