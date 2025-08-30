# Karpit Dünyası - Next.js E-Ticaret Sitesi

Bu proje, Karpit Dünyası için geliştirilmiş modern bir e-ticaret web sitesidir. Node.js tabanlı backend'den Next.js'e dönüştürülmüştür.

## 🚀 Özellikler

- **Modern React/Next.js** - Server-side rendering ve statik site generation
- **PostgreSQL Veritabanı** - Güçlü ve ölçeklenebilir veritabanı
- **Responsive Tasarım** - Mobil uyumlu modern arayüz
- **SEO Optimizasyonu** - Meta tags, JSON-LD schema, sitemap
- **Admin Paneli** - Ürün ve kategori yönetimi
- **Banner Yönetimi** - Dinamik banner sistemi
- **Ürün Filtreleme** - Kategori, fiyat ve marka filtreleri
- **Arama Sistemi** - Gelişmiş ürün arama
- **Vercel Deployment** - Kolay deployment ve hosting

## 📋 Gereksinimler

- Node.js 18+ 
- PostgreSQL 12+
- npm veya yarn

## 🛠️ Kurulum

1. **Projeyi klonlayın:**
```bash
git clone <repository-url>
cd karpit-dunyasi
```

2. **Bağımlılıkları yükleyin:**
```bash
npm install
```

3. **Environment değişkenlerini ayarlayın:**
```bash
cp env.local .env.local
```

`.env.local` dosyasını düzenleyin:
```env
# Database Configuration
DB_USER=your_db_user
DB_HOST=your_db_host
DB_NAME=your_db_name
DB_PASSWORD=your_db_password
DB_PORT=5432

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here

# Site Configuration
SITE_URL=https://www.karpitdunyasi.com
```

4. **Veritabanını kurun:**
PostgreSQL veritabanınızı oluşturun ve gerekli tabloları import edin.

5. **Geliştirme sunucusunu başlatın:**
```bash
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

## 🏗️ Proje Yapısı

```
├── components/          # React bileşenleri
│   ├── Header.js       # Site header
│   ├── Footer.js       # Site footer
│   └── Layout.js       # Ana layout
├── lib/                # Yardımcı kütüphaneler
│   ├── db.js          # PostgreSQL bağlantısı
│   └── auth.js        # JWT doğrulama
├── pages/              # Next.js sayfaları
│   ├── api/           # API endpoint'leri
│   ├── index.js       # Ana sayfa
│   ├── products.js    # Ürünler sayfası
│   └── product/       # Ürün detay sayfaları
├── public/             # Statik dosyalar
│   ├── css/           # CSS dosyaları
│   ├── js/            # JavaScript dosyaları
│   ├── images/        # Görseller
│   └── uploads/       # Yüklenen dosyalar
└── package.json        # Proje bağımlılıkları
```

## 🚀 Vercel Deployment

1. **Vercel CLI'yi yükleyin:**
```bash
npm i -g vercel
```

2. **Projeyi deploy edin:**
```bash
vercel
```

3. **Environment değişkenlerini Vercel'de ayarlayın:**
- Vercel Dashboard > Project Settings > Environment Variables
- Tüm environment değişkenlerini ekleyin

## 📱 API Endpoint'leri

### Ürünler
- `GET /api/products` - Tüm ürünleri listele
- `GET /api/products/:id` - Tek ürün getir
- `GET /api/products/:id/similar` - Benzer ürünler

### Kategoriler
- `GET /api/categories` - Tüm kategorileri listele

### Bannerlar
- `GET /api/banners/active` - Aktif bannerları getir

### Admin
- `POST /api/admin/login` - Admin girişi

## 🎨 Özelleştirme

### CSS Stilleri
CSS dosyaları `public/css/` klasöründe bulunur:
- `style.css` - Ana stiller
- `home.css` - Ana sayfa stilleri
- `products.css` - Ürünler sayfası stilleri
- `product.css` - Ürün detay sayfası stilleri

### Bileşenler
React bileşenleri `components/` klasöründe bulunur ve kolayca özelleştirilebilir.

## 🔧 Geliştirme

### Yeni Sayfa Ekleme
1. `pages/` klasöründe yeni dosya oluşturun
2. Layout bileşenini import edin
3. Gerekli API endpoint'lerini ekleyin

### Yeni API Endpoint Ekleme
1. `pages/api/` klasöründe yeni dosya oluşturun
2. PostgreSQL bağlantısını kullanın
3. Uygun HTTP metodlarını implement edin

## 📄 Lisans

Bu proje özel kullanım için geliştirilmiştir.

## 🤝 Destek

Teknik destek için: karpitdunyasi@gmail.com
