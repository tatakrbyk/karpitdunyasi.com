import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req, res) {
  try {
    const { data: products, error } = await supabase
      .from('products')
      .select('slug, updated_at, is_in_sitemap');

    if (error) {
      throw error;
    }

    const productUrls = products
      .filter(product => product.is_in_sitemap !== false) // Only include if not explicitly excluded
      .map(product => {
        const lastmod = product.updated_at ? new Date(product.updated_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
        return `
          <url>
            <loc>https://karpitdunyasi.com/urunler/${product.slug}</loc>
            <lastmod>${lastmod}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>0.7</priority>
          </url>
        `;
      })
      .join('');

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${productUrls}
      </urlset>`;

    res.setHeader('Content-Type', 'text/xml');
    res.status(200).send(sitemap);
  } catch (error) {
    console.error('Error generating product sitemap:', error);
    res.status(500).send('Error generating sitemap');
  }
}
